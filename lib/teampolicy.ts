// ModelMancer Pro. Copyright (c) 2026 ModelMancer. All rights reserved. See LICENSE.
import { MODEL } from "./globalbench.js";
import { NEVER_CHEAPER_TEXT, NO_DOWNSHIFT } from "./floors.js";
import { hashId } from "./teamsync.js";
import { priceFactors } from "../team/analytics.js";
const TIERS = ["haiku", "sonnet", "opus", "fable"];
const EFFORTS = ["low", "medium", "high", "xhigh", "max"];
const RISKS = ["risky", "critical"];
const CATEGORIES = ["coding", "small-edit", "debugging", "review", "security", "architecture", "reasoning", "research", "writing", "read", "orchestration", "terminal", "long-context"];
const MAKERS = ["anthropic", "openai", "google", "xai", "mistral", "deepseek", "qwen"];
const MAKER_PREFIX = { anthropic: "claude-", openai: "gpt-", google: "gemini-", xai: "grok-", mistral: "mistral-", deepseek: "deepseek-", qwen: "qwen" };
const SAFETY_KINDS = NO_DOWNSHIFT;
const MAX_RULES = 50;
const MAX_PATTERN = 200;
const MAX_STARS = 8;
const MAX_BRACES = 4;
const MAX_ALTERNATIVES = 64;
const RULE_KEYS = /* @__PURE__ */ new Set(["path", "repo", "model", "effort", "review", "risk"]);
const emptyPolicy = () => ({ version: 1, rules: [], effortFloor: {} });
const isRecord = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const oneOf = (v, list) => typeof v === "string" && list.includes(v);
const makersModel = (maker, id) => typeof id === "string" && MODEL.test(id) && id.startsWith(MAKER_PREFIX[maker]);
const makerOf = (id) => MAKERS.find((m) => makersModel(m, id)) ?? null;
function cleanPattern(v) {
  if (typeof v !== "string") return null;
  let p = v.trim();
  if (p.startsWith("/")) p = p.slice(1);
  if (p.endsWith("/")) p += "**";
  if (!p || p.length > MAX_PATTERN || !/^[A-Za-z0-9._\-/*{},]+$/.test(p) || p.includes("..")) return null;
  const segments = p.split("/");
  if (segments.some((s) => s === "" || s === "." || s === ".." || s.includes("**") && s !== "**")) return null;
  if ((p.match(/\*/g) ?? []).length > MAX_STARS) return null;
  const open = (p.match(/\{/g) ?? []).length;
  if (open !== (p.match(/\}/g) ?? []).length || open > MAX_BRACES || /\{[^}]*\{/.test(p) || p.replace(/\{[^{}]*\}/g, "").includes(",")) return null;
  const alts = expandBraces(p);
  if (!alts || alts.length > MAX_ALTERNATIVES) return null;
  return p;
}
function expandBraces(p) {
  const i = p.indexOf("{");
  if (i < 0) return p.includes("}") ? null : [p];
  const j = p.indexOf("}", i);
  if (j < 0) return null;
  const inner = p.slice(i + 1, j);
  if (inner.includes("{")) return null;
  const rest = expandBraces(p.slice(j + 1));
  if (!rest) return null;
  const out = [];
  for (const alt of inner.split(",")) for (const r of rest) out.push(p.slice(0, i) + alt + r);
  return out;
}
function cleanPolicy(raw) {
  if (!isRecord(raw)) return { ok: false, error: "rules must be an object" };
  for (const k of Object.keys(raw)) if (!["version", "rules", "effortFloor", "modelFor", "modelsOn"].includes(k)) return { ok: false, error: `unknown field "${k.slice(0, 40)}"` };
  if (raw.version !== void 0 && raw.version !== 1) return { ok: false, error: "version must be 1" };
  const list = raw.rules ?? [];
  if (!Array.isArray(list)) return { ok: false, error: "rules must be a list" };
  if (list.length > MAX_RULES) return { ok: false, error: `at most ${MAX_RULES} rules` };
  const rules = [];
  const seen = /* @__PURE__ */ new Set();
  for (const [i, r] of list.entries()) {
    const at = `rule ${i + 1}`;
    if (!isRecord(r)) return { ok: false, error: `${at}: must be an object` };
    for (const k of Object.keys(r)) if (!RULE_KEYS.has(k)) return { ok: false, error: `${at}: unknown field "${k.slice(0, 40)}"` };
    const path = cleanPattern(r.path);
    if (!path) return { ok: false, error: `${at}: the folder must be a repository-relative path or glob such as payments/ or src/billing/**` };
    const rule = { path };
    if (r.repo !== void 0) {
      if (typeof r.repo !== "string" || !/^[0-9a-f]{12}$/.test(r.repo)) return { ok: false, error: `${at}: repository must be a repository code from the dashboard` };
      rule.repo = r.repo;
    }
    if (r.model !== void 0) {
      if (!oneOf(r.model, TIERS)) return { ok: false, error: `${at}: model must be one of ${TIERS.join(", ")}` };
      rule.model = r.model;
    }
    if (r.effort !== void 0) {
      if (!oneOf(r.effort, EFFORTS)) return { ok: false, error: `${at}: effort must be one of ${EFFORTS.join(", ")}` };
      rule.effort = r.effort;
    }
    if (r.review !== void 0) {
      if (r.review !== "always") return { ok: false, error: `${at}: review can only be "always"` };
      rule.review = "always";
    }
    if (r.risk !== void 0) {
      if (!oneOf(r.risk, RISKS)) return { ok: false, error: `${at}: risk must be risky or critical (rules only add care)` };
      rule.risk = r.risk;
    }
    if (!rule.model && !rule.effort && !rule.review && !rule.risk) return { ok: false, error: `${at}: says nothing to do; set a model, an effort, review or risk` };
    const key = JSON.stringify(rule);
    if (!seen.has(key)) rules.push(rule);
    seen.add(key);
  }
  const effortFloor = {};
  if (raw.effortFloor !== void 0) {
    if (!isRecord(raw.effortFloor)) return { ok: false, error: "effortFloor must be an object" };
    for (const [c, e] of Object.entries(raw.effortFloor)) {
      if (!oneOf(c, CATEGORIES)) return { ok: false, error: `effortFloor: unknown kind of work "${c.slice(0, 40)}"` };
      if (!oneOf(e, EFFORTS)) return { ok: false, error: `effortFloor.${c}: effort must be one of ${EFFORTS.join(", ")}` };
      effortFloor[c] = e;
    }
  }
  const modelFor = {};
  if (raw.modelFor !== void 0) {
    if (!isRecord(raw.modelFor)) return { ok: false, error: "modelFor must be an object" };
    for (const [c, byMaker] of Object.entries(raw.modelFor)) {
      if (!oneOf(c, CATEGORIES)) return { ok: false, error: `modelFor: unknown kind of work "${c.slice(0, 40)}"` };
      if (SAFETY_KINDS.includes(c)) return { ok: false, error: `modelFor.${c}: ${c} work keeps ModelMancer's own choice (a safety floor); the team's model cannot be set for it` };
      if (!isRecord(byMaker)) return { ok: false, error: `modelFor.${c} must name a model per model maker` };
      const picks = {};
      for (const [m, id] of Object.entries(byMaker)) {
        if (!oneOf(m, MAKERS)) return { ok: false, error: `modelFor.${c}: unknown model maker "${m.slice(0, 40)}"` };
        if (!makersModel(m, id)) return { ok: false, error: `modelFor.${c}.${m}: must be an exact ${m} model id, such as ${MAKER_PREFIX[m]}\u2026` };
        picks[m] = id;
      }
      if (Object.keys(picks).length) modelFor[c] = picks;
    }
  }
  if (raw.modelsOn !== void 0 && typeof raw.modelsOn !== "boolean") return { ok: false, error: "modelsOn must be true or false" };
  return { ok: true, policy: { version: 1, rules, effortFloor, ...Object.keys(modelFor).length ? { modelFor } : {}, ...raw.modelsOn === true ? { modelsOn: true } : {} } };
}
function floorsOnly(p) {
  return { version: 1, rules: p.rules, effortFloor: p.effortFloor };
}
function teamModelFor(p, category, maker = "anthropic") {
  if (!p?.modelsOn || SAFETY_KINDS.includes(category)) return null;
  const id = p.modelFor?.[category]?.[maker];
  return makersModel(maker, id) ? id : null;
}
const higher = (list, a, b) => a === void 0 ? b : b === void 0 ? a : list.indexOf(a) >= list.indexOf(b) ? a : b;
function tokenize(alt) {
  const toks = [];
  const parts = alt.split("/");
  parts.forEach((seg, i) => {
    const last = i === parts.length - 1;
    if (seg === "**") {
      toks.push(last ? { k: "any" } : { k: "dirs" });
      return;
    }
    for (const ch of seg) toks.push(ch === "*" ? { k: "star" } : { k: "lit", c: ch });
    if (!last) toks.push({ k: "lit", c: "/" });
  });
  return toks;
}
function matchTokens(toks, path) {
  const n = path.length;
  const slash = new Int32Array(n + 1);
  slash[n] = n;
  for (let j = n - 1; j >= 0; j--) slash[j] = path[j] === "/" ? j : slash[j + 1];
  let next = new Uint8Array(n + 1);
  next[n] = 1;
  for (let i = toks.length - 1; i >= 0; i--) {
    const t = toks[i];
    const cur = new Uint8Array(n + 1);
    for (let j = n; j >= 0; j--) {
      if (t.k === "lit") cur[j] = j < n && path[j] === t.c && next[j + 1] ? 1 : 0;
      else if (t.k === "star") cur[j] = next[j] || j < n && path[j] !== "/" && cur[j + 1] ? 1 : 0;
      else if (t.k === "any") cur[j] = next[j] || j < n && cur[j + 1] ? 1 : 0;
      else cur[j] = next[j] || j < n && path[j] !== "/" && slash[j] < n && cur[slash[j] + 1] ? 1 : 0;
    }
    next = cur;
  }
  return next[0] === 1;
}
const compiled = /* @__PURE__ */ new Map();
function globMatch(pattern, path) {
  let alts = compiled.get(pattern);
  if (!alts) {
    alts = cleanPattern(pattern) === pattern ? (expandBraces(pattern) ?? []).map(tokenize) : [];
    if (compiled.size >= 1e3) compiled.clear();
    compiled.set(pattern, alts);
  }
  const p = path.replace(/\\/g, "/").replace(/^\.?\//, "");
  return p.length <= 1e3 && alts.some((t) => matchTokens(t, p));
}
function floorsFor(policy, repo, paths) {
  const f = { because: [] };
  for (const r of rulesFor(policy, repo)) {
    if (!paths.some((p) => globMatch(r.path, p))) continue;
    f.model = higher(TIERS, f.model, r.model);
    f.effort = higher(EFFORTS, f.effort, r.effort);
    f.risk = higher(RISKS, f.risk, r.risk);
    if (r.review) f.review = true;
    if (!f.because.includes(r.path)) f.because.push(r.path);
  }
  return f;
}
function rulesFor(policy, repo) {
  return policy.rules.filter((r) => !r.repo || r.repo === repo);
}
function mergeEffortFloor(repo, team) {
  const out = {};
  for (const [c, e] of Object.entries(repo ?? {})) if (oneOf(e, EFFORTS)) out[c] = e;
  for (const [c, e] of Object.entries(team)) out[c] = higher(EFFORTS, out[c], e);
  return out;
}
function engineRules(policy, repo) {
  const rules = rulesFor(policy, repo).map((r) => {
    const out = { path: r.path };
    if (r.model) out.model = r.model;
    if (r.effort) out.effort = r.effort;
    if (r.review) out.review = r.review;
    if (r.risk) out.risk = r.risk;
    return out;
  });
  const effortFloor = {};
  for (const c of CATEGORIES) {
    const e = policy.effortFloor[c];
    if (e) effortFloor[c] = e;
  }
  const modelFor = {};
  for (const c of CATEGORIES) {
    const picks = {};
    for (const m of MAKERS) {
      const id = teamModelFor(policy, c, m);
      if (id) picks[m] = id;
    }
    if (Object.keys(picks).length) modelFor[c] = picks;
  }
  return { version: 1, rules, effortFloor, ...Object.keys(modelFor).length ? { modelFor } : {} };
}
function describeModels(p) {
  return Object.entries(p.modelFor ?? {}).flatMap(([c, byMaker]) => Object.values(byMaker ?? {}).map((id) => `${c} work: ${id}${p.modelsOn ? "" : " (turned off)"}`));
}
function describeRule(r) {
  const wants = [r.model && r.effort ? `at least ${cap(r.model)} ${r.effort}` : r.model ? `at least ${cap(r.model)}` : r.effort ? `at least ${r.effort} effort` : "", r.risk ? `treated as ${r.risk}` : "", r.review ? "review before commit" : ""].filter(Boolean);
  return `${r.path}${r.repo ? ` (repository ${r.repo.slice(0, 6)})` : ""}: ${wants.join(", ")}`;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const RULES_STORE_KEY = "pro-team-rules";
const RULES_REFRESH_MS = 6 * 36e5;
function cleanAsks(v) {
  if (!isRecord(v) || Array.isArray(v)) return null;
  const keys = Object.keys(v);
  if (keys.length !== 1 || keys[0] !== "sharing" || typeof v.sharing !== "boolean") return null;
  return { sharing: v.sharing };
}
function storedRules(v, org) {
  if (!isRecord(v) || v.org !== org || typeof v.fetchedAt !== "number" || typeof v.version !== "number") return null;
  const c = cleanPolicy(v.policy);
  const asks = cleanAsks(v.asks);
  const factors = priceFactors(v.factors);
  return c.ok ? { policy: c.policy, version: v.version, fetchedAt: v.fetchedAt, org, ...asks ? { asks } : {}, ...Object.keys(factors).length ? { factors } : {} } : null;
}
async function fetchTeamRules($, i) {
  const kept = storedRules(await $.store.get(RULES_STORE_KEY).catch(() => void 0), i.org);
  if (kept && i.now - kept.fetchedAt < RULES_REFRESH_MS) return kept;
  const res = await $.http.fetch(`${i.server}/v1/team/rules`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ token: i.token, device: i.device, accepts: ["modelFor"] }) }).catch(() => null);
  if (!res?.ok) return kept;
  const body = await res.json().catch(() => null);
  const c = cleanPolicy(body?.rules ?? null);
  if (!c.ok || typeof body?.version !== "number") return kept;
  const asks = cleanAsks(body?.asks);
  const factors = priceFactors(body?.factors);
  const next = { policy: c.policy, version: body.version, fetchedAt: i.now, org: i.org, ...asks ? { asks } : {}, ...Object.keys(factors).length ? { factors } : {} };
  await $.store.set(RULES_STORE_KEY, next).catch(() => {
  });
  return next;
}
async function applyTeamAsks($, asks) {
  try {
    await $.mancer.setTeamAsks({ sharing: asks?.sharing === true });
    return true;
  } catch {
    return false;
  }
}
async function applyTeamRules($, policy, repo) {
  const rules = policy ? engineRules(policy, repo) : null;
  let r;
  try {
    r = await $.mancer.setTeamRules({ rules });
  } catch {
    return "unsupported";
  }
  if (r?.accepted === true) return "enforced";
  if (!rules?.modelFor) return "refused";
  const { modelFor: _, ...floors } = rules;
  try {
    r = await $.mancer.setTeamRules({ rules: floors });
  } catch {
    return "refused";
  }
  return r?.accepted === true ? "floors-only" : "refused";
}
async function syncTeamRules($, i) {
  const code = await hashId(i.repo, i.org);
  const rules = await fetchTeamRules($, i);
  const applied = await applyTeamRules($, rules?.policy ?? null, code);
  await applyTeamAsks($, rules?.asks);
  return { rules, enforced: applied === "enforced" || applied === "floors-only", refused: applied === "refused", modelsSkipped: applied === "floors-only", code };
}
const FREE_NEEDED = "0.5.4";
const UPDATE_FREE = `Update ModelMancer to ${FREE_NEEDED} or later: /plugin update modelmancer@modelmancer, then /reload-plugins.`;
function teamText(i) {
  const lines = [
    `Your code on the team dashboard: ${i.member.slice(0, 6)}`,
    i.offline ? "Shown individually: not available with an offline license. Your team admins see this code with your seat and how much of your weekly Claude limit you use, to pick the right plans; your cost and how your tasks went count only in your team's totals." : i.person ? "Shown individually: on. Your team admins see your own cost, outcomes and seat use under this code. /pro team individual off turns it off; you leave the per-person view at your next check-in, or 14 days after your last one." : "Shown individually: off (the default). Your team admins see this code with your seat and how much of your weekly Claude limit you use, to pick the right plans; your cost and how your tasks went count only in your team's totals. Only you can turn this on: /pro team individual on."
  ];
  if (i.seat) lines.push(i.seat);
  if (i.rules?.asks?.sharing) lines.push("Your team admins ask members to share ModelMancer's anonymous weekly counts. ModelMancer asks you once, naming their request; you decide (/mancer share shows exactly what).");
  const here = i.rules ? rulesFor(i.rules.policy, i.code) : [];
  const floors = Object.entries(i.rules?.policy.effortFloor ?? {});
  const models = i.rules?.policy.modelsOn ? describeModels(i.rules.policy) : [];
  if (!here.length && !floors.length && !models.length) lines.push(`Team rules for ${i.repo}: none${i.rules ? "" : " fetched yet"}.`);
  else {
    lines.push(`Team rules for ${i.repo} (version ${i.rules.version}, from the team dashboard; ${models.length ? "the floors only add care" : "they only add care"}):`);
    for (const r of here) lines.push(`  ${describeRule(r)}`);
    for (const [k, e] of floors) lines.push(`  ${k} work: at least ${e} effort`);
    if (models.length) {
      lines.push("  The team's model per kind of work (in place of ModelMancer's own model, even a cheaper one):");
      for (const m of models) lines.push(`    ${m}`);
      lines.push(i.modelsSkipped ? `  This ModelMancer version cannot use the team's models yet, so it keeps its own choice there; ${UPDATE_FREE}` : `  Never for ${NEVER_CHEAPER_TEXT}; the floors above still raise it, on risky files it is never weaker than ModelMancer's own choice, a check that keeps failing steps up to a stronger model, and your own m: choice comes first.`);
    }
    lines.push(
      i.enforced ? "ModelMancer applies them as minimums, on top of this repository's own .modelmancer.json, from the first change to a file they name. Your own m: choice for a task and your plan's effort cap still come first; Fable only where your plan includes it (otherwise Opus); reviews before commit only while ModelMancer is on, not in observe mode." : i.refused ? "ModelMancer did not take these rules in this session, so they are listed here only. A team admin can check them on the team dashboard; they are handed over again at your next session." : `This ModelMancer version cannot apply team rules from the dashboard yet: they are listed here only. ${UPDATE_FREE}`
    );
  }
  return lines.join("\n");
}
export {
  CATEGORIES,
  EFFORTS,
  FREE_NEEDED,
  MAKERS,
  MAKER_PREFIX,
  MAX_PATTERN,
  MAX_RULES,
  RISKS,
  RULES_REFRESH_MS,
  RULES_STORE_KEY,
  SAFETY_KINDS,
  TIERS,
  applyTeamAsks,
  applyTeamRules,
  cleanAsks,
  cleanPattern,
  cleanPolicy,
  describeModels,
  describeRule,
  emptyPolicy,
  engineRules,
  fetchTeamRules,
  floorsFor,
  floorsOnly,
  globMatch,
  makerOf,
  makersModel,
  mergeEffortFloor,
  rulesFor,
  storedRules,
  syncTeamRules,
  teamModelFor,
  teamText
};
