//! Durable v1 ledger. A malformed session must never silently become free.

use serde::{Deserialize, Serialize};
use serde_json::Value;
use std::collections::{BTreeMap, HashMap, VecDeque};

use super::{DEFAULT_CAP, MAX_CAP, VERSION, amount, catalog::Catalog, nonempty, round_usd};

const TURN_LIMIT: usize = 500;

fn is_zero(n: &u64) -> bool {
    *n == 0
}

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
    #[serde(default, skip_serializing_if = "is_zero")]
    calls: u64,
    #[serde(default)]
    partial: bool,
    last_model_id: Option<String>,
    #[serde(default)]
    updated_at: u64,
}

#[derive(Serialize, PartialEq, Debug)]
#[serde(rename_all = "camelCase")]
pub(super) struct TopSession {
    pub session_id: String,
    pub spent_usd: f64,
    pub calls: u64,
}

impl SessionCost {
    fn own(&self) -> f64 {
        self.server_usd.max(self.local_usd).max(self.turn_usd)
    }

    fn total(&self) -> f64 {
        // Each source estimates the same spend, so summing would count it twice.
        round_usd((self.own() + self.agent_usd).min(f64::MAX))
    }
}

// A CLI session may also have run in a terminal or in the other client.
// Preserve this ledger's old charge, then count only growth after attachment.
// The authoritative snapshot supplies a fresh baseline at every resume.
struct ResumeBase {
    session: String,
    paid: f64,
    counters: Value,
    latest: Value,
}

impl ResumeBase {
    fn growth(&mut self, next: &Value) -> Value {
        let mut delta = Value::default();
        for key in [
            "promptTokens",
            "outputTokens",
            "cacheReadTokens",
            "cacheWriteTokens",
        ] {
            if let Some(n) = amount(&next[key]) {
                self.latest[key] = n.max(amount(&self.latest[key]).unwrap_or(0.)).into();
                if let Some(base) = amount(&self.counters[key]) {
                    delta[key] = (n - base).max(0.).into();
                }
            }
        }
        if let Some(total) = amount(&next["cost"]["usd"]) {
            self.latest["cost"]["usd"] = total
                .max(amount(&self.latest["cost"]["usd"]).unwrap_or(0.))
                .into();
            if let Some(base) = amount(&self.counters["cost"]["usd"]) {
                delta["cost"]["usd"] = (total - base).max(0.).into();
            } else if amount(&self.counters["promptTokens"]) == Some(0.) {
                delta["cost"]["usd"] = total.into();
            }
        }
        delta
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
    // Child high-water marks are re-seeded from the native snapshot.
    #[serde(skip)]
    agents: HashMap<(String, String), f64>,
    #[serde(skip)]
    resume: Option<ResumeBase>,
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
            resume: None,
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

    pub fn top_sessions(&self, limit: usize) -> Vec<TopSession> {
        let mut rows: Vec<TopSession> = self
            .sessions
            .iter()
            .filter_map(|(session_id, cost)| {
                let spent_usd = cost.total();
                (spent_usd > 0.0 || cost.calls > 0).then(|| TopSession {
                    session_id: session_id.clone(),
                    spent_usd,
                    calls: cost.calls,
                })
            })
            .collect();
        rows.sort_by(|a, b| {
            b.spent_usd
                .total_cmp(&a.spent_usd)
                .then_with(|| a.session_id.cmp(&b.session_id))
        });
        rows.truncate(limit);
        rows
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
        let resume = self.resume.take().map(|base| ResumeBase {
            counters: base.latest.clone(),
            paid: 0.,
            ..base
        });
        *self = Self {
            cap_usd: self.cap_usd,
            cap_source: std::mem::take(&mut self.cap_source),
            last_model_id: self.last_model_id.take(),
            agents: if resume.is_some() {
                std::mem::take(&mut self.agents)
            } else {
                HashMap::new()
            },
            resume,
            updated_at: now,
            ..Self::default()
        };
    }

    pub fn begin_resume(&mut self, catalog: &Catalog, data: &Value) {
        let Some(session) = id(&data["sessionId"]) else {
            return;
        };
        let paid = self.sessions.get(&session).map_or(0., SessionCost::own);
        let counters = data["cumulative"].clone();
        self.resume = Some(ResumeBase {
            session: session.clone(),
            paid,
            latest: counters.clone(),
            counters,
        });
        for child in data["agents"].as_array().into_iter().flatten() {
            self.agent_delta(catalog, &session, nonempty(&data["modelId"]), child);
        }
    }

    fn agent_delta(
        &mut self,
        catalog: &Catalog,
        session: &str,
        parent_model: Option<&str>,
        item: &Value,
    ) -> f64 {
        let Some(item_id) = id(&item["itemId"]) else {
            return 0.;
        };
        let mut added = 0.0;
        let mut count = |key: String, model: Option<&str>, counters: &Value| {
            let price = match model.filter(|m| catalog.has(m)) {
                Some(own) => catalog.price_for(Some(own)),
                None => catalog.agent_price(parent_model),
            };
            let Some(cost) = price.and_then(|p| p.cost(counters)) else {
                return;
            };
            let known = self.agents.entry((session.to_owned(), key)).or_default();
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
        added
    }

    /// Count one child item. Returns false when nothing new was spent.
    pub fn record_agent(&mut self, catalog: &Catalog, data: &Value, now: u64) -> bool {
        let session = id(&data["sessionId"]).unwrap_or_else(|| "unknown".into());
        let model = nonempty(&data["modelId"]);
        let added = self.agent_delta(catalog, &session, model, &data["item"]);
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
        let resume = self.resume.as_mut().filter(|base| base.session == session);
        let paid = resume.as_ref().map_or(0., |base| base.paid);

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
            record.turn_usd = (record.turn_usd.max(paid) + cost).min(f64::MAX);
        } else {
            let growth = resume.map(|base| base.growth(&data["cumulative"]));
            let cumulative = growth.as_ref().unwrap_or(&data["cumulative"]);
            record.partial |= growth.is_some() && cumulative["promptTokens"].is_null();
            // Out-of-order telemetry must not rewind the cumulative total.
            if let Some(server) = amount(&cumulative["cost"]["usd"]) {
                record.server_usd = record.server_usd.max((paid + server).min(f64::MAX));
            }
            if let Some(local) =
                price.and_then(|p| p.cost(cumulative).or_else(|| p.cost(&data["usage"])))
            {
                record.local_usd = record.local_usd.max((paid + local).min(f64::MAX));
            }
            record.partial |= data["cumulative"]["cost"]["partial"] == true;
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
        record.calls = record.calls.saturating_add(1);
        record.updated_at = now;
        self.sessions.insert(session, record);
        true
    }
}
