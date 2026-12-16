// ModelMancer Pro. Copyright (c) 2026 ModelMancer. All rights reserved. See LICENSE.
import { hashId, isoWeek } from "./teamsync.js";
import { costOf } from "./mancer.js";
import { NEVER_STEERED_KINDS, NEVER_STEERED_TEXT } from "./floors.js";
import { CATEGORIES } from "./teampolicy";
const PERIODS = ["week", "month"];
const MODES = ["steer", "warn"];
const MAX_BUDGETS = 100;
const MAX_BUDGET_USD = 1e7;
const DEFAULT_WARN_PCT = 75;
const DEFAULT_STEER_PCT = 90;
const MAX_SCOPES = 40;
const utcMonth = (t) => new Date(t).toISOString().slice(0, 7);
const periodKey = (period, t) => period === "week" ? isoWeek(t) : utcMonth(t);
function periodStart(period, t) {
  const d = new Date(t);
  if (period === "month") return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
  const day = (d.getUTCDay() + 6) % 7;
  return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() - day);
}
function cleanScope(v) {
  if (typeof v !== "string" || v.length > 100) return null;
  const s = v.trim();
  if (s === "team") return "team";
  const m = s.match(/^(client|project|repo):(.+)$/i);
  if (!m) return null;
  const kind = m[1].toLowerCase();
  const label = m[2].trim().replace(/\s+/g, " ").toLowerCase();
  if (kind === "repo") return /^[0-9a-f]{12}$/.test(label) ? `repo:${label}` : null;
  if (!label || label.length > 80 || /[\u0000-\u001f\u007f]/.test(label)) return null;
  return `${kind}:${label}`;
}
function describeScope(scope, names = {}) {
  if (scope === "team") return "the whole team";
  const [kind, ...rest] = scope.split(":");
  const label = rest.join(":");
  if (kind === "repo") return Object.hasOwn(names, scope) ? `this repository (${names[scope]})` : `repository ${label.slice(0, 6)}`;
  return `${kind} ${label}`;
}
const repoNames = (scopes, repo) => {
  const code = scopes.find((s) => s.startsWith("repo:"));
  return code && repo ? { [code]: repo } : {};
};
function stateOf(b, spent) {
  const pct = b.usd > 0 ? spent / b.usd * 100 : 0;
  const state = b.mode === "steer" && pct >= b.steerPct ? "steer" : pct >= b.warnPct ? "warn" : "ok";
  return { pct: Math.round(pct), state };
}
function cleanStatuses(v) {
  if (!Array.isArray(v)) return [];
  const out = [];
  for (const x of v.slice(0, MAX_BUDGETS)) {
    const scope = cleanScope(x?.scope);
    if (!scope || !PERIODS.includes(x?.period) || !MODES.includes(x?.mode)) continue;
    if (!["ok", "warn", "steer"].includes(x?.state) || typeof x?.pct !== "number" || !Number.isFinite(x.pct)) continue;
    const state = x.state === "steer" && x.mode !== "steer" ? "warn" : x.state;
    out.push({ scope, period: x.period, pct: Math.max(0, Math.min(1e4, Math.round(x.pct))), state, mode: x.mode });
  }
  return out;
}
async function scopesOf(repo, org, declared) {
  const d = declared[repo];
  const out = ["team", `repo:${await hashId(repo, org)}`];
  if (d) {
    const client = cleanScope(`client:${d.client}`);
    const project = cleanScope(`project:${d.project}`);
    if (client) out.push(client);
    if (project) out.push(project);
  }
  return out;
}
async function usageRows(receipts, org, declared, now) {
  const sums = /* @__PURE__ */ new Map();
  const scopes = /* @__PURE__ */ new Map();
  for (const period of PERIODS) {
    const from = periodStart(period, now);
    const key = periodKey(period, now);
    for (const r of receipts) {
      if (r.endedAt < from || r.endedAt > now || !Number.isFinite(r.usage?.usd)) continue;
      let s = scopes.get(r.repo);
      if (!s) scopes.set(r.repo, s = await scopesOf(r.repo, org, declared));
      for (const scope of s) {
        const k = `${period}|${scope}`;
        const row = sums.get(k) ?? { period, key, scope, usd: 0 };
        row.usd += Math.max(0, costOf(r));
        sums.set(k, row);
      }
    }
  }
  return [...sums.values()].map((r) => ({ ...r, usd: Math.round(r.usd * 1e4) / 1e4 })).slice(0, MAX_SCOPES * 2);
}
function applying(statuses, scopes) {
  return statuses.filter((s) => scopes.includes(s.scope)).sort((a, b) => b.pct - a.pct);
}
const NEVER_STEERED = NEVER_STEERED_KINDS;
const STEERED_HELPERS = ["read", "build", "terminal"];
function steerAdvice(a, repo, steering) {
  if (!steering || steering.state !== "steer") return a;
  const floor = -1;
  const kinds = CATEGORIES.filter((c) => !NEVER_STEERED.includes(c));
  const starts = { ...a.starts };
  for (const [k, v] of Object.entries(a.starts)) {
    const [r, c] = k.split("|");
    if (r === repo && c && kinds.includes(c)) starts[k] = Math.max(floor, Math.min(v, 2) - 1);
  }
  for (const c of kinds) {
    const k = `${repo}|${c}`;
    if (k in starts) continue;
    if (Object.keys(starts).length >= 5e3) break;
    starts[k] = floor;
  }
  const helpers = { ...a.helpers };
  for (const job of STEERED_HELPERS)
    for (const c of kinds) {
      const k = `${job}|${c}`;
      if (!(k in helpers) && Object.keys(helpers).length >= 300) continue;
      helpers[k] = Math.max(floor, Math.min(helpers[k] ?? 0, 2) - 1);
    }
  const stretch = { ...a.stretch ?? {} };
  for (const c of kinds) stretch[c] = false;
  const line = `team budget (${describeScope(steering.scope)}, this ${steering.period}): ${steering.pct}% used by ModelMancer's estimate, so picks lean one step cheaper; ${NEVER_STEERED_TEXT} and team rules unchanged`;
  return { ...a, starts, helpers, stretch, explain: [...a.explain.slice(0, 39), line.slice(0, 200)] };
}
const emptyAdvice = () => ({ version: 1, starts: {}, helpers: {}, escalation: {}, split: {}, predict: {}, risky: {}, cats: {}, explain: [], cheaper: true });
function budgetNotice(s, names = {}) {
  const what = `Your team's budget for ${describeScope(s.scope, names)} this ${s.period} is ${s.pct}% used, by ModelMancer's own cost estimate`;
  if (s.state === "warn") return `ModelMancer Pro: ${what}. A heads-up only: nothing changes yet, and this is not a limit on your Claude plan or bill.`;
  if (s.state === "steer") return `ModelMancer Pro: ${what}. ModelMancer now leans one step cheaper where its quality floors allow; ${NEVER_STEERED_TEXT} and your team's rules are unchanged. It never stops a request.`;
  return null;
}
function budgetLines(statuses, scopes, repo = "") {
  const here = applying(statuses, scopes);
  if (!here.length) return [];
  const names = repoNames(scopes, repo);
  return [
    "Team budgets for this repository (ModelMancer's cost estimate, not your Claude bill):",
    ...here.map((s) => `  ${describeScope(s.scope, names)}, this ${s.period}: ${s.pct}% used${s.state === "steer" ? `, picks lean cheaper except for ${NEVER_STEERED_TEXT}` : s.state === "warn" ? ", warning" : ""}${s.mode === "warn" ? " (warn only)" : ""}`)
  ];
}
const BUDGET_STORE_KEY = "pro-team-budget";
const BUDGET_REFRESH_MS = 36e5;
function storedBudget(v, org) {
  const x = v;
  if (!x || typeof x !== "object" || x.org !== org || typeof x.fetchedAt !== "number") return null;
  const told = {};
  for (const [k, s] of Object.entries(x.told ?? {}).slice(-200)) if (typeof k === "string" && k.length <= 200 && (s === "warn" || s === "steer")) told[k] = s;
  return { org, fetchedAt: x.fetchedAt, statuses: cleanStatuses(x.statuses), told };
}
async function syncBudgets($, i) {
  const last = storedBudget(await $.store.get(BUDGET_STORE_KEY).catch(() => void 0), i.org);
  const current = (s) => periodKey(s.period, last.fetchedAt) === periodKey(s.period, i.now);
  const kept = last && { ...last, statuses: last.statuses.filter(current) };
  const rolled = !!last && !!kept && kept.statuses.length < last.statuses.length;
  if (kept && !i.force && !rolled && i.now - kept.fetchedAt < BUDGET_REFRESH_MS) return kept;
  const usage = await usageRows(await i.receipts(), i.org, i.declared, i.now);
  const scopes = [.../* @__PURE__ */ new Set([...await scopesOf(i.repo, i.org, i.declared), ...usage.map((u) => u.scope)])].slice(0, MAX_SCOPES);
  const body = JSON.stringify({ token: i.token, device: i.device, usage, scopes });
  const res = await $.http.fetch(`${i.server}/v1/team/budget`, { method: "POST", headers: { "content-type": "application/json" }, body, timeoutMs: 5e3 }).catch(() => null);
  if (!res?.ok) return kept;
  let answer = null;
  try {
    answer = typeof res.text === "string" ? JSON.parse(res.text) : await res.json();
  } catch {
    return kept;
  }
  const next = { org: i.org, fetchedAt: i.now, statuses: cleanStatuses(answer?.budgets), told: kept?.told ?? {} };
  await $.store.set(BUDGET_STORE_KEY, next).catch(() => {
  });
  return next;
}
function noticesDue(b, scopes, now, repo = "") {
  const names = repoNames(scopes, repo);
  const told = { ...b.told };
  const notices = [];
  for (const s of applying(b.statuses, scopes)) {
    if (s.state === "ok") continue;
    const k = `${s.scope}|${s.period}|${periodKey(s.period, now)}`;
    if (told[k] === s.state || told[k] === "steer") continue;
    const n = budgetNotice(s, names);
    if (n) notices.push(n);
    told[k] = s.state;
  }
  return { notices: notices.slice(0, 2), told };
}
const steeringFor = (b, scopes) => applying(b?.statuses ?? [], scopes).find((s) => s.state === "steer") ?? null;
async function budgetCheck($, i) {
  const scopes = await scopesOf(i.repo, i.org, i.declared);
  const budget = await syncBudgets($, i);
  if (!budget) return { budget, scopes, notices: [] };
  const due = noticesDue(budget, scopes, i.now, i.repo);
  if (!due.notices.length) return { budget, scopes, notices: [] };
  const next = { ...budget, told: due.told };
  await $.store.set(BUDGET_STORE_KEY, next).catch(() => {
  });
  return { budget: next, scopes, notices: due.notices };
}
export {
  BUDGET_REFRESH_MS,
  BUDGET_STORE_KEY,
  DEFAULT_STEER_PCT,
  DEFAULT_WARN_PCT,
  MAX_BUDGETS,
  MAX_BUDGET_USD,
  MAX_SCOPES,
  MODES,
  NEVER_STEERED,
  PERIODS,
  applying,
  budgetCheck,
  budgetLines,
  budgetNotice,
  cleanScope,
  cleanStatuses,
  describeScope,
  emptyAdvice,
  noticesDue,
  periodKey,
  periodStart,
  repoNames,
  scopesOf,
  stateOf,
  steerAdvice,
  steeringFor,
  storedBudget,
  syncBudgets,
  usageRows,
  utcMonth
};
