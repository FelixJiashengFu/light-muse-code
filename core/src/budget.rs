//! Spend guard. All decisions, totals and durable state live here. The host
//! supplies the clock and reads/replaces files, never authorizing a call.

mod catalog;
mod ledger;

use catalog::{Catalog, Prices};
use ledger::Ledger;
use serde_json::{Value, json};

const DEFAULT_CAP: f64 = 10.0;
const MAX_CAP: f64 = 100_000.0;
const NEAR_RATIO: f64 = 0.2;
const VERSION: u32 = 1;
const EPSILON: f64 = 1e-9;

// The Muse CLI encodes prices and some counters as numeric strings.
fn number(value: &Value) -> Option<f64> {
    let n = match value {
        Value::String(s) => s.trim().parse().ok()?,
        _ => value.as_f64()?,
    };
    n.is_finite().then_some(n)
}

fn amount(value: &Value) -> Option<f64> {
    number(value).filter(|&n| n >= 0.0)
}

fn nonempty(value: &Value) -> Option<&str> {
    value.as_str().filter(|s| !s.is_empty())
}

fn round_usd(value: f64) -> f64 {
    let scaled = value * 1_000_000.0;
    if !scaled.is_finite() {
        return value;
    }
    // JS Math.round rounds negative ties toward +infinity.
    let rounded = if scaled.fract() == -0.5 {
        scaled.ceil()
    } else {
        scaled.round()
    };
    rounded / 1_000_000.0
}

fn fixed_usd(value: f64, digits: usize) -> String {
    // JS toFixed rounds exact ties away from zero, Rust's formatter rounds
    // ties to even. A binary float can be a decimal midpoint only when
    // multiplying it by 2^digits leaves a fractional part of exactly 0.5.
    let midpoint = (value.abs() * (1 << digits) as f64).fract() == 0.5;
    let display = if midpoint {
        let scale = 10_u32.pow(digits as u32) as f64;
        (value * scale).round() / scale
    } else {
        value
    };
    format!("${display:.digits$}")
}

fn format_usd(value: f64) -> String {
    fixed_usd(
        value,
        if value.abs() < 0.01 && value != 0.0 {
            4
        } else {
            2
        },
    )
}

#[derive(Default)]
pub struct Budget {
    catalog: Catalog,
    ledger: Ledger,
    near_ratio: f64,
    reserve: Option<f64>,
    calls: u64,
}

impl Budget {
    fn init(&mut self, args: &Value, now: u64) -> bool {
        self.near_ratio = number(&args["nearRatio"])
            .filter(|&ratio| ratio > 0.0 && ratio < 1.0)
            .unwrap_or(NEAR_RATIO);
        let mut corrupt = false;
        if let Some(raw) = args["raw"].as_str() {
            if let Some(ledger) = Ledger::restore(raw) {
                self.ledger = ledger;
                self.restore_lock_reserve();
            } else {
                corrupt = true;
            }
        } else if let Some(cap) = args["capUsd"].as_f64().filter(|&n| n > 0.0 && n <= MAX_CAP) {
            self.ledger.cap_usd = cap;
        }
        if corrupt || args["unreadable"] == true {
            self.ledger
                .lock("ledger-corrupt", self.reason("ledger-corrupt"), None, now);
        }
        if let Some(cap) = number(&args["forceCapUsd"]).filter(|&n| n > 0.0 && n <= MAX_CAP) {
            self.ledger.set_cap(cap, "config");
        }
        corrupt
    }

    fn catalog_reserve(&self) -> Option<f64> {
        self.catalog
            .reserve(self.ledger.last_model_id.as_deref(), None)
    }

    fn restore_lock_reserve(&mut self) {
        // Older v1 writers omitted this field. Rebuild after a successful
        // catalog load, leaving it unknown (never zero) until then.
        if self.ledger.locked && self.ledger.locked_code.as_deref() != Some("ledger-corrupt") {
            self.reserve = self
                .ledger
                .reserved_usd_at_lock
                .or_else(|| self.catalog_reserve());
            self.ledger.reserved_usd_at_lock = self.reserve;
        }
    }

    fn reason(&self, code: &str) -> String {
        match code {
            "cap-reached" => format!(
                "已达到花费上限（{}），已强制停止。",
                format_usd(self.ledger.cap_usd)
            ),
            "safety-margin" => format!(
                "剩余额度不足以覆盖下一次调用的最坏成本（预留 {}），为避免超支已停止。",
                fixed_usd(self.reserve.unwrap_or_default(), 4)
            ),
            "catalog-missing" => {
                "无法读取 Muse 模型价格目录，为避免超支已暂停（fail-closed）。".into()
            }
            "ledger-corrupt" => "花费账本损坏或无法读取，已锁定。请检查后手动重置。".into(),
            "manual" => "花费已手动锁定。请提高上限或重置花费记录后继续。".into(),
            _ => format!("花费护栏已锁定（{code}）。请提高上限或重置花费记录后继续。"),
        }
    }

    fn snapshot(&self) -> Value {
        let ledger = &self.ledger;
        let cap = round_usd(ledger.cap_usd);
        let spent = ledger.spend();
        let remaining = round_usd(cap - spent).max(0.0);
        let reserve = round_usd(
            ledger
                .reserved_usd_at_lock
                .or(self.reserve)
                .unwrap_or_default(),
        );
        let status = if ledger.locked {
            "locked"
        } else if remaining < cap * self.near_ratio {
            "near"
        } else {
            "ok"
        };
        json!({
            "version": VERSION, "capUsd":cap, "capSource":ledger.cap_source,
            "nearRatio":self.near_ratio, "spentUsd":spent, "remainingUsd":remaining,
            "reservedUsd":reserve, "availableUsd":round_usd(remaining-reserve).max(0.0),
            "locked":ledger.locked, "lockedCode":ledger.locked_code, "lockedReason":ledger.locked_reason,
            "lockedAt":ledger.locked_at, "spentUsdAtLock":ledger.spent_usd_at_lock, "status":status,
            "agentUsd":ledger.agent_spend(), "calls":self.calls, "sessions":ledger.session_count(),
            "sessionCount":ledger.session_count(), "topSessions":ledger.top_sessions(8), "partial":ledger.partial(),
            "catalogOk":self.catalog.max_prices.is_some(), "catalogPath":self.catalog.catalog_path,
            "lastModelId":ledger.last_model_id, "updatedAt":ledger.updated_at, "models":self.catalog.choices,
        })
    }

    // The controller latches rejections separately. A missing catalog is
    // temporary and must not permanently lock the ledger.
    fn evaluate(&mut self, reserve: Option<f64>) -> Value {
        self.reserve = reserve;
        let ledger = &self.ledger;
        let spent = ledger.spend();
        let code = if ledger.locked {
            Some(ledger.locked_code.as_deref().unwrap_or("manual"))
        } else if reserve.is_none() {
            Some("catalog-missing")
        } else if spent >= ledger.cap_usd - EPSILON {
            Some("cap-reached")
        } else if spent + reserve.unwrap_or_default() > ledger.cap_usd + EPSILON {
            Some("safety-margin")
        } else {
            None
        };
        let message = match code {
            Some(code) if ledger.locked => ledger
                .locked_reason
                .clone()
                .unwrap_or_else(|| self.reason(code)),
            Some(code) => self.reason(code),
            None => String::new(),
        };
        json!({
            "allowed":code.is_none(), "reasonCode":code, "reasonMessage":message,
            "reserveUsd":reserve, "snapshot":self.snapshot()
        })
    }

    pub fn dispatch(&mut self, op: &str, args: Value) -> Result<Value, String> {
        let now = args["now"].as_u64().unwrap_or_default();
        Ok(match op {
            "constants" => {
                json!({"DEFAULT_CAP_USD":DEFAULT_CAP,"NEAR_RATIO":NEAR_RATIO,"SPEND_STATE_VERSION":VERSION})
            }
            "roundUsd" => json!(number(&args).map(round_usd)),
            "formatUsd" => json!(args.as_f64().map(format_usd).unwrap_or_else(|| "$?".into())),
            "worstCaseCallUsd" => json!(Prices::parse(&args["prices"]).map(|p| p.worst(
                amount(&args["row"]["contextLimit"]),
                amount(&args["row"]["outputLimit"])
            ))),
            "costFromCounters" => {
                json!(Prices::parse(&args["price"]).and_then(|p| p.cost(&args["counters"])))
            }
            "buildCatalog" => json!(Catalog::parse(&args)),
            "reloadCatalog" => {
                self.catalog = Catalog::parse(&args);
                self.restore_lock_reserve();
                Value::Null
            }
            "init" => json!(self.init(&args, now)),
            "capUsd" => json!(round_usd(self.ledger.cap_usd)),
            "spentUsd" => json!(self.ledger.spend()),
            "locked" => json!(self.ledger.locked),
            "catalogOk" => json!(self.catalog.max_prices.is_some()),
            "snapshot" => self.snapshot(),
            "reserveFor" => json!(
                self.catalog
                    .reserve(nonempty(&args), self.ledger.last_model_id.as_deref())
            ),
            "setReserve" => {
                self.reserve = amount(&args);
                self.snapshot()
            }
            "evaluate" => self.evaluate(amount(&args)),
            "checkReserve" => {
                let standing = self.reserve;
                let verdict = self.evaluate(amount(&args));
                self.reserve = standing;
                verdict
            }
            "beginResume" => {
                self.ledger.begin_resume(&self.catalog, &args);
                Value::Null
            }
            "recordUsage" | "recordTurnUsage" => {
                let changed = self.ledger.record(
                    &self.catalog,
                    &args["report"],
                    op == "recordTurnUsage",
                    now,
                );
                if changed {
                    self.calls += 1;
                }
                json!(changed)
            }
            "recordAgentUsage" => {
                json!(
                    self.ledger
                        .record_agent(&self.catalog, &args["report"], now)
                )
            }
            "lock" => {
                let changed = !self.ledger.locked;
                if changed {
                    let code = nonempty(&args["code"]).unwrap_or("manual");
                    self.reserve = self.reserve.or_else(|| self.catalog_reserve());
                    self.ledger.lock(code, self.reason(code), self.reserve, now);
                }
                json!(changed)
            }
            "setCap" => {
                let cap = args["capUsd"]
                    .as_f64()
                    .filter(|&n| n > 0.0 && n <= MAX_CAP)
                    .ok_or("花费上限必须是 0 到 100000 之间的数字")?;
                self.ledger.set_cap(cap, "panel");
                self.ledger.updated_at = now;
                Value::Null
            }
            "reset" => {
                self.ledger.reset(now);
                self.calls = 0;
                Value::Null
            }
            "payload" => {
                let mut payload = json!(self.ledger);
                payload["catalogPath"] = json!(self.catalog.catalog_path);
                payload
            }
            "persistFailure" => {
                self.ledger.lock(
                    "ledger-corrupt",
                    "花费账本无法写入，已停止。请检查权限后手动重置。".into(),
                    self.reserve,
                    now,
                );
                Value::Null
            }
            _ => return Err(format!("Unknown budget operation: {op}")),
        })
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn resumed_totals_count_only_new_spending_and_preserve_the_prior_floor() {
        let mut budget = Budget::default();
        let mut run = |op: &str, args| budget.dispatch(op, args).unwrap();
        run(
            "reloadCatalog",
            json!({"rows":[{"model_id":"m","cost":{"input":"1","output":"0"}}]}),
        );
        let usage =
            |tokens, usd| json!({"promptTokens":tokens,"outputTokens":0,"cost":{"usd":usd}});
        let report =
            |n, c| json!({"report":{"sessionId":"s","modelId":"m","cumulative":usage(n,c)}});
        let agent = |n| json!({"kind":"subagent","itemId":"agent","usage":{"inputTokens":n}});
        run("recordUsage", report(1_000_000, 2.0));
        let before = run("payload", Value::Null);
        run(
            "beginResume",
            json!({"sessionId":"s","modelId":"m","cumulative":usage(9_000_000,20.0),"agents":[agent(500_000)]}),
        );
        assert_eq!(run("payload", Value::Null), before);
        run("recordUsage", report(9_000_000, 20.0));
        assert_eq!(run("spentUsd", Value::Null), 2.0);
        run("recordUsage", report(9_300_000, 20.5));
        assert_eq!(run("spentUsd", Value::Null), 2.5);
        run(
            "recordTurnUsage",
            json!({"report":{"sessionId":"s","turnId":"next","modelId":"m","usage":{"inputTokens":700000}}}),
        );
        assert_eq!(run("spentUsd", Value::Null), 2.7);
        for n in [500_000, 600_000, 600_000] {
            run(
                "recordAgentUsage",
                json!({"report":{"sessionId":"s","modelId":"m","item":agent(n)}}),
            );
        }
        assert_eq!(run("spentUsd", Value::Null), 2.8);
        run(
            "beginResume",
            json!({"sessionId":"s","modelId":"m","cumulative":usage(9_300_000,20.5)}),
        );
        run("recordUsage", report(9_500_000, 20.6));
        assert_eq!(run("spentUsd", Value::Null), 3.0);
        assert_eq!(run("snapshot", Value::Null)["sessions"], 1);
    }

    #[test]
    fn resume_price_check_leaves_live_reserve_untouched() {
        let mut budget = Budget::default();
        budget.evaluate(Some(0.4));
        let snapshot = budget.snapshot();
        let check = budget.dispatch("checkReserve", json!(20)).unwrap();
        assert_eq!(check["allowed"], false);
        assert_eq!(budget.snapshot(), snapshot);
    }

    #[test]
    fn exact_boundary_and_unrecoverable_storage_error() {
        let mut budget = Budget::default();
        budget.init(&json!({"capUsd": 10}), 0);
        assert_eq!(budget.evaluate(Some(10.0))["allowed"], true);
        assert_eq!(
            budget.evaluate(Some(10.000001))["reasonCode"],
            "safety-margin"
        );
        budget.dispatch("persistFailure", json!({"now":1})).unwrap();
        budget
            .dispatch("setCap", json!({"capUsd":100,"now":2}))
            .unwrap();
        assert_eq!(budget.evaluate(Some(1.0))["reasonCode"], "ledger-corrupt");
        budget.dispatch("reset", json!({"now":3})).unwrap();
        assert_eq!(budget.evaluate(None)["reasonCode"], "catalog-missing");
        assert_eq!(budget.evaluate(Some(1.0))["allowed"], true);
    }

    #[test]
    fn child_agents_add_to_the_session_total_once() {
        let mut budget = Budget::default();
        let mut run = |op: &str, args| budget.dispatch(op, args).unwrap();
        run(
            "reloadCatalog",
            json!({"rows":[
                {"model_id":"m","background_agent_model":"b","cost":{"input":"1","output":"0"}},
                {"model_id":"b","cost":{"input":"2","output":"0"}},
                {"model_id":"dear","cost":{"input":"9","output":"0"}}
            ]}),
        );
        let item = |item| json!({"report":{"sessionId":"s","modelId":"m","item":item}});
        run(
            "recordUsage",
            json!({"report":{"sessionId":"s","modelId":"m","cumulative":{"promptTokens":1000000}}}),
        );
        let agent =
            |tokens| item(json!({"itemId":"a","kind":"subagent","usage":{"inputTokens":tokens}}));
        assert_eq!(run("recordAgentUsage", agent(500_000)), true);
        assert_eq!(run("spentUsd", Value::Null), 2.0);
        // A repeated or stale revision is free, growth counts the difference.
        assert_eq!(run("recordAgentUsage", agent(500_000)), false);
        assert_eq!(run("recordAgentUsage", agent(100_000)), false);
        assert_eq!(run("recordAgentUsage", agent(1_000_000)), true);
        assert_eq!(run("spentUsd", Value::Null), 3.0);
        // Nested children are already inside their ancestor's total.
        for owner in ["parentSubagentId", "workflowRunId"] {
            let mut nested =
                json!({"itemId":owner,"kind":"subagent","usage":{"inputTokens":9000000}});
            nested[owner] = json!("x");
            assert_eq!(run("recordAgentUsage", item(nested)), false);
        }
        // Workflow children carry their own model and a counted-once total.
        let workflow = item(json!({"itemId":"w","kind":"workflow","children":[
            {"childId":"1","attempt":1,"modelId":"dear","totalTokens":1000000,
                "usage":{"inputTokens":1,"outputTokens":0}},
            {"childId":"1","attempt":2,"usage":{"inputTokens":1000000,"outputTokens":0}},
            {"childId":"2","attempt":1}
        ]}));
        assert_eq!(run("recordAgentUsage", workflow.clone()), true);
        assert_eq!(run("recordAgentUsage", workflow), false);
        assert_eq!(run("spentUsd", Value::Null), 14.0);
        assert_eq!(run("snapshot", Value::Null)["agentUsd"], 13.0);
        let raw = run("payload", Value::Null).to_string();
        let restored = Ledger::restore(&raw).unwrap();
        assert_eq!(restored.spend(), 14.0);
        assert!(Ledger::restore(&raw.replace("\"agentUsd\":13.0", "\"agentUsd\":-1.0")).is_none());
    }

    #[test]
    fn duplicate_turn_survives_a_v1_roundtrip() {
        let report =
            json!({"report":{"sessionId":"a","turnId":"b","usage":{"inputTokens":1000000}}});
        let rows = json!({"rows":[{"model_id":"m","cost":{"input":"2","output":"0"}}]});
        let mut first = Budget::default();
        first.dispatch("reloadCatalog", rows.clone()).unwrap();
        first.dispatch("recordTurnUsage", report.clone()).unwrap();
        let raw = first.dispatch("payload", Value::Null).unwrap().to_string();
        let mut next = Budget::default();
        assert!(!next.init(&json!({"raw":raw}), 1));
        next.dispatch("reloadCatalog", rows).unwrap();
        assert_eq!(next.dispatch("recordTurnUsage", report).unwrap(), false);
        assert_eq!(next.ledger.spend(), 2.0);
    }

    #[test]
    fn top_sessions_reports_highest_spenders_and_counts_in_order() {
        let mut budget = Budget::default();
        let mut run = |op: &str, args| budget.dispatch(op, args).unwrap();
        run(
            "reloadCatalog",
            json!({"rows":[{"model_id":"m","cost":{"input":"1","output":"0"}}]}),
        );
        for (sid, tokens) in [
            ("s-b", 2_000_000),
            ("s-a", 2_000_000),
            ("s-top", 5_000_000),
            ("s-low", 500_000),
        ] {
            run(
                "recordUsage",
                json!({"report":{"sessionId":sid,"modelId":"m","cumulative":{"promptTokens":tokens}}}),
            );
        }
        run(
            "recordTurnUsage",
            json!({"report":{"sessionId":"s-top","turnId":"t2","modelId":"m","usage":{"inputTokens":6_000_000}}}),
        );
        let snap = run("snapshot", Value::Null);
        assert_eq!(snap["sessionCount"], 4);
        assert_eq!(snap["sessions"], 4);
        let top = snap["topSessions"].as_array().unwrap();
        assert_eq!(top.len(), 4);
        assert_eq!(top[0]["sessionId"], "s-top");
        assert_eq!(top[0]["spentUsd"], 6.0);
        assert_eq!(top[0]["calls"], 2);
        assert_eq!(top[1]["sessionId"], "s-a");
        assert_eq!(top[1]["spentUsd"], 2.0);
        assert_eq!(top[2]["sessionId"], "s-b");
        assert_eq!(top[2]["spentUsd"], 2.0);
        assert_eq!(top[3]["sessionId"], "s-low");
        assert_eq!(top[3]["spentUsd"], 0.5);
    }
}
