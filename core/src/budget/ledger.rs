//! Durable v1 ledger. A malformed session must never silently become free.

use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::collections::{BTreeMap, HashMap, VecDeque};

use super::{DEFAULT_CAP, MAX_CAP, VERSION, amount, catalog::Catalog, nonempty, round_usd};

const TURN_LIMIT: usize = 500;

#[derive(Default, Deserialize, Serialize, PartialEq, Clone)]
#[serde(rename_all = "camelCase")]
struct SessionCost {
    server_usd: f64,
    local_usd: f64,
    #[serde(default)]
    turn_usd: f64,
    // Subagents, workflow children and reminders. The three totals above only
    // cover the session's own calls.
    #[serde(default)]
    agent_usd: f64,
    #[serde(default)]
    partial: bool,
    last_model_id: Option<String>,
    #[serde(default)]
    updated_at: u64,
}

impl SessionCost {
    fn total(&self) -> f64 {
        // Each source estimates the same spend, so summing would count it twice.
        let own = self.server_usd.max(self.local_usd).max(self.turn_usd);
        round_usd((own + self.agent_usd).min(f64::MAX))
    }
}

#[derive(Deserialize, Serialize)]
#[serde(rename_all = "camelCase")]
pub(super) struct Ledger {
    version: u32,
    pub cap_usd: f64,
    #[serde(default)]
    pub cap_source: String,
    #[serde(default)]
    pub locked: bool,
    pub locked_code: Option<String>,
    pub locked_reason: Option<String>,
    pub locked_at: Option<u64>,
    pub spent_usd_at_lock: Option<f64>,
    #[serde(skip_serializing_if = "Option::is_none")]
    pub reserved_usd_at_lock: Option<f64>,
    pub last_model_id: Option<String>,
    #[serde(default)]
    pub updated_at: u64,
    sessions: BTreeMap<String, SessionCost>,
    // Older v1 writers only tracked replays in memory. Keep at most 500
    // successful pairs across restarts, without concatenating ambiguous IDs.
    #[serde(default, skip_serializing_if = "VecDeque::is_empty")]
    turn_ids: VecDeque<(String, String)>,
    // The cost already counted for each child. Items repeat with growing
    // totals. A session never outlives the process, so this is not saved.
    #[serde(skip)]
    agents: HashMap<(String, String), f64>,
}

impl Default for Ledger {
    fn default() -> Self {
        Self {
            version: VERSION,
            cap_usd: DEFAULT_CAP,
            cap_source: "default".into(),
            locked: false,
            locked_code: None,
            locked_reason: None,
            locked_at: None,
            spent_usd_at_lock: None,
            reserved_usd_at_lock: None,
            last_model_id: None,
            updated_at: 0,
            sessions: BTreeMap::new(),
            turn_ids: VecDeque::new(),
            agents: HashMap::new(),
        }
    }
}

fn id(value: &Value) -> Option<String> {
    match value {
        Value::Number(n) => Some(n.to_string()),
        _ => nonempty(value).map(str::to_owned),
    }
}

impl Ledger {
    pub fn restore(raw: &str) -> Option<Self> {
        let mut ledger: Self = serde_json::from_str(raw).ok()?;
        if ledger.version != VERSION
            || ledger.cap_usd <= 0.0
            || ledger.cap_usd > MAX_CAP
            || ledger.reserved_usd_at_lock.is_some_and(|n| n < 0.0)
            || ledger.sessions.values().any(|s| {
                [s.server_usd, s.local_usd, s.turn_usd, s.agent_usd]
                    .iter()
                    .any(|&n| n < 0.0)
            })
        {
            return None;
        }
        if ledger.cap_source.is_empty() {
            ledger.cap_source = "ledger".into();
        }
        if ledger.locked && ledger.locked_code.is_none() {
            ledger.locked_code = Some("manual".into());
        }
        let excess = ledger.turn_ids.len().saturating_sub(TURN_LIMIT);
        ledger.turn_ids.drain(..excess);
        Some(ledger)
    }

    pub fn spend(&self) -> f64 {
        // An empty f64 sum is -0.0 in Rust. JSON clients require a positive zero.
        round_usd(
            self.sessions
                .values()
                .fold(0.0, |n, session| n + session.total())
                .min(f64::MAX),
        )
    }

    pub fn session_count(&self) -> usize {
        self.sessions.len()
    }

    pub fn agent_spend(&self) -> f64 {
        round_usd(
            self.sessions
                .values()
                .fold(0.0, |n, session| n + session.agent_usd)
                .min(f64::MAX),
        )
    }

    pub fn partial(&self) -> bool {
        self.sessions.values().any(|s| s.partial)
    }

    pub fn lock(&mut self, code: &str, reason: String, reserve: Option<f64>, now: u64) {
        self.locked = true;
        self.locked_code = Some(code.to_owned());
        self.locked_reason = Some(reason);
        self.locked_at = Some(now);
        self.spent_usd_at_lock = Some(self.spend());
        self.reserved_usd_at_lock = reserve;
        self.updated_at = now;
    }

    pub fn set_cap(&mut self, cap: f64, source: &str) {
        self.cap_usd = cap;
        self.cap_source = source.into();
        let spent = self.spend();
        if self.locked
            && self.locked_code.as_deref() != Some("ledger-corrupt")
            && spent < cap - super::EPSILON
            && self
                .reserved_usd_at_lock
                .is_some_and(|reserve| spent + reserve <= cap + super::EPSILON)
        {
            self.locked = false;
            self.locked_code = None;
            self.locked_reason = None;
            self.locked_at = None;
            self.spent_usd_at_lock = None;
            self.reserved_usd_at_lock = None;
        }
    }

    pub fn reset(&mut self, now: u64) {
        *self = Self {
            cap_usd: self.cap_usd,
            cap_source: std::mem::take(&mut self.cap_source),
            last_model_id: self.last_model_id.take(),
            updated_at: now,
            ..Self::default()
        };
    }

    /// Count one child item. Returns false when nothing new was spent.
    pub fn record_agent(&mut self, catalog: &Catalog, data: &Value, now: u64) -> bool {
        let session = id(&data["sessionId"]).unwrap_or_else(|| "unknown".into());
        let model = nonempty(&data["modelId"]);
        let item = &data["item"];
        let Some(item_id) = id(&item["itemId"]) else {
            return false;
        };
        let mut added = 0.0;
        let mut count = |key: String, model: Option<&str>, counters: &Value| {
            let price = match model.filter(|m| catalog.has(m)) {
                Some(own) => catalog.price_for(Some(own)),
                None => catalog.agent_price(nonempty(&data["modelId"])),
            };
            let Some(cost) = price.and_then(|p| p.cost(counters)) else {
                return;
            };
            let known = self.agents.entry((session.clone(), key)).or_default();
            if cost > *known {
                added += cost - *known;
                *known = cost;
            }
        };
        if item["kind"] == "workflow" {
            for child in item["children"].as_array().into_iter().flatten() {
                let mut counters = child["usage"].clone();
                if !counters.is_object() {
                    continue;
                }
                // The recorded total settles whether cached tokens are part of
                // the input count.
                if let (Some(total), Some(output)) = (
                    amount(&child["totalTokens"]),
                    amount(&counters["outputTokens"]),
                ) {
                    counters["promptTokens"] = (total - output).max(0.0).into();
                }
                let key = format!("{item_id} {} {}", child["childId"], child["attempt"]);
                count(key, nonempty(&child["modelId"]), &counters);
            }
        } else if item["parentSubagentId"].is_null() && item["workflowRunId"].is_null() {
            // A subagent's usage already includes its descendants, and a
            // workflow lists its own children.
            count(item_id, None, &item["usage"]);
        }
        if added <= 0.0 {
            return false;
        }
        let record = self.sessions.entry(session).or_default();
        record.agent_usd = (record.agent_usd + added).min(f64::MAX);
        record.updated_at = now;
        if let Some(model) = model {
            record.last_model_id.get_or_insert_with(|| model.to_owned());
        }
        self.updated_at = now;
        true
    }

    pub fn record(&mut self, catalog: &Catalog, data: &Value, turn: bool, now: u64) -> bool {
        let session = id(&data["sessionId"]).unwrap_or_else(|| "unknown".into());
        let model = nonempty(&data["modelId"]);
        let price = catalog.price_for(model);
        let prior = self.sessions.get(&session);
        let mut record = prior.cloned().unwrap_or_default();

        if turn {
            let Some(cost) = price.and_then(|p| p.cost(&data["usage"])) else {
                return false;
            };
            if let Some(turn_id) = id(&data["turnId"]) {
                let key = (session.clone(), turn_id);
                if self.turn_ids.contains(&key) {
                    return false;
                }
                self.turn_ids.push_back(key);
                if self.turn_ids.len() > TURN_LIMIT {
                    self.turn_ids.pop_front();
                }
            }
            record.turn_usd = (record.turn_usd + cost).min(f64::MAX);
        } else {
            let cumulative = &data["cumulative"];
            // Out-of-order telemetry must not rewind the cumulative total.
            if let Some(server) = amount(&cumulative["cost"]["usd"]) {
                record.server_usd = record.server_usd.max(server);
            }
            if let Some(local) =
                price.and_then(|p| p.cost(cumulative).or_else(|| p.cost(&data["usage"])))
            {
                record.local_usd = record.local_usd.max(local);
            }
            record.partial |= cumulative["cost"]["partial"] == true;
        }

        if let Some(model) = model {
            record.last_model_id = Some(model.to_owned());
        }
        if !turn && prior == Some(&record) {
            return false;
        }
        if model.is_some() {
            self.last_model_id.clone_from(&record.last_model_id);
        }
        self.updated_at = now;
        record.updated_at = now;
        self.sessions.insert(session, record);
        true
    }
}
