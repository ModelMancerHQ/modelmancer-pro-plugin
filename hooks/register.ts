// ModelMancer Pro. Copyright (c) 2026 ModelMancer. All rights reserved. See LICENSE.
import { argv, benchStats, brief, candidatesFrom, costFrom, DEFAULT_CANDIDATES, estimate, impactRows, MAX_MODELS, pickCases, reportText, score, splitTests } from "../lib/benchmark.js";
import { cloudRows, cloudText, factorsText } from "../lib/cloud.js";
import { benchAnswer, BENCH_CONSENT_VERSION, benchReask, benchShareText, benchSharing, CODEBASE, consentGiven, globalImpactRows, MIN_CONTRIBUTORS } from "../lib/globalbench.js";
import { communityInsights, communityOf, currentModel, proVerdict, proVerdictText } from "../lib/verdict.js";
import { cloudCsv, cloudLines, impact, priceFactors } from "../team/analytics.js";
import { hex } from "../lib/ed25519.js";
import { checkToken, describeVerdict, DEFAULT_SERVER, serverFromEnv, FEATURES, has, isLicenseKey, lapseNotice, lapseWarning, newDeviceId, offNote, seenAfterIssue, wantsRenewal } from "../lib/license.js";
import { activationText, deactivatedText, NOT_A_KEY, renewalText } from "../lib/activation.js";
import { HELP, localDate, localMonth, localTime, plural, planName, usd } from "../lib/words.js";
import { clientReport, invoiceAsk, ledger, ledgerCsv, monthFrom } from "../lib/projects.js";
import { savings, savingsText } from "../lib/savings.js";
import { mergeWeeks, teamWeeksText, validWeeks, weekRows, weeksCsv, weeksText, WEEKS } from "../lib/weeks.js";
import { firstKindsOnly, KINDS_ACCEPTED } from "../lib/kinds.js";
import { claim, due, MAX_JOBS, whenToRun, withoutMissed } from "../lib/schedule.js";
import { keyFromCode, mergeProjects, openSnapshot, projectMap, sealSnapshot, syncCode, syncId } from "../lib/sync.js";
import { adviceFrom, emptyPro, FORECAST_KEY, forecastLesson, learnLessons, mergePro, validPro, withCalib, withoutUntested } from "../lib/learner.js";
import { personalPage, personalReport } from "../lib/personal.js";
import { OTHER_TOOL_RECEIPTS, parseProxyReceipts } from "../lib/proxyreceipts.js";
import { advanced, mergeSent, parseSent, SENT_FILE, sendFrom, sentText } from "../lib/sentmarker.js";
import { accountCodes, buildUpload, hashId, isoWeek, isSeatChoice, planFrom, READ_ACCOUNT, REMOVED_FROM_TEAM, SEAT_WORDS, seatChoiceFromWord, seatFrom, seatFromPlan, seatName } from "../lib/teamsync.js";
import { cleanAsks, cleanPolicy, engineRules, RULES_REFRESH_MS, RULES_STORE_KEY, storedRules, teamText } from "../lib/teampolicy.js";
import { plainVersion, updateNotice } from "../lib/update.js";
import { chosen, coachChange, coachFrom, coachText, commits, heldFor, policyBeside, policyForgotten, sentRender, stagedFiles, withFooter, withPolicy } from "../lib/steer.js";
import { BUDGET_REFRESH_MS, BUDGET_STORE_KEY, budgetLines, cleanStatuses, MAX_SCOPES, noticesDue, periodKey, periodStart, scopesOf, steerAdvice, steeringFor, storedBudget, usageRows } from "../lib/budget.js";
const VERSION = "0.9.3";
const KEYS_HEX = { k1: "d4b0df8487738d958f901cfd2db3150187e4cd5afc26ce23183f41632e051880" };
const keys = () => Object.fromEntries(Object.entries(KEYS_HEX).map(([k, v]) => [k, hex.from(v)]));
const fresh = () => ({
  deviceId: newDeviceId(),
  token: null,
  lastSeen: 0,
  projects: {},
  jobs: [],
  benchmark: null,
  peaks: {},
  lastUpload: 0,
  projectsAt: {},
  declared: {},
  sync: { key: null, lastPush: 0, lastPull: 0, peers: 0 },
  defaults: { at: 0, data: null },
  shareBench: false,
  learner: emptyPro(),
  latest: null,
  updateTold: null
});
const HOUR = 36e5;
const consentVersion = (x) => typeof x === "number" && Number.isInteger(x) && x >= 1 && x <= BENCH_CONSENT_VERSION ? x : void 0;
async function quiet(ask) {
  try {
    return await ask();
  } catch {
    return null;
  }
}
const isRecord = (x) => !!x && typeof x === "object" && !Array.isArray(x);
function sound(v) {
  const out = { ...v };
  for (const [k, x] of Object.entries(fresh()))
    if (k in out && (typeof x === "number" ? !Number.isFinite(out[k]) : Array.isArray(x) ? !Array.isArray(out[k]) : isRecord(x) ? !isRecord(out[k]) : typeof x === "boolean" ? typeof out[k] !== "boolean" : out[k] !== null && k === "token" && typeof out[k] !== "string")) delete out[k];
  const refs = (x) => Object.fromEntries(Object.entries(x ?? {}).filter(([, p]) => isRecord(p) && typeof p.client === "string" && typeof p.project === "string"));
  for (const k of ["projects", "declared"]) if (k in out) out[k] = refs(out[k]);
  if ("jobs" in out) out.jobs = out.jobs.filter((j) => isRecord(j) && typeof j.id === "string" && typeof j.text === "string" && Number.isFinite(j.runAt));
  if (isRecord(out.benchmark)) {
    const b = out.benchmark;
    const runs = Array.isArray(b.runs) ? b.runs.filter((r) => isRecord(r) && isRecord(r.candidate) && typeof r.candidate.model === "string" && typeof r.candidate.effort === "string" && Number.isFinite(r.usd)) : [];
    out.benchmark = runs.length && typeof b.repo === "string" && Number.isFinite(b.at) ? { ...b, runs } : null;
  } else if ("benchmark" in out) out.benchmark = null;
  if (isRecord(out.sync)) {
    const y = out.sync;
    const n = (x) => Number.isFinite(x) ? x : 0;
    out.sync = { key: typeof y.key === "string" && /^[0-9a-f]{64}$/i.test(y.key) ? y.key : null, lastPush: n(y.lastPush), lastPull: n(y.lastPull), peers: n(y.peers) };
  }
  if ("renewFail" in out && !(isRecord(out.renewFail) && typeof out.renewFail.why === "string" && Number.isFinite(out.renewFail.at))) delete out.renewFail;
  return out;
}
function fromStored(saved) {
  const v = saved;
  if (typeof v?.deviceId !== "string" || !v.deviceId) return null;
  const s = sound(v);
  return { ...fresh(), ...s, sync: { ...fresh().sync, ...s.sync }, defaults: { ...fresh().defaults, ...v.defaults }, learner: validPro(v.learner) ? withoutUntested(v.learner) : emptyPro(), seat: isSeatChoice(v.seat) ? v.seat : void 0, showMe: typeof v.showMe === "boolean" ? v.showMe : void 0, showMeAsked: typeof v.showMeAsked === "number" ? v.showMeAsked : void 0, notActiveTold: typeof v.notActiveTold === "number" && Number.isFinite(v.notActiveTold) ? v.notActiveTold : void 0, offTold: typeof v.offTold === "number" && Number.isFinite(v.offTold) ? v.offTold : void 0, latest: plainVersion(v.latest) ? v.latest : null, updateTold: plainVersion(v.updateTold) ? v.updateTold : null, modelsTold: typeof v.modelsTold === "string" && v.modelsTold.length <= 400 ? v.modelsTold : void 0, benchConsent: consentVersion(v.benchConsent), benchAsked: consentVersion(v.benchAsked), coach: v.coach === void 0 ? void 0 : coachFrom(v.coach) };
}
function mergeStored(base, ours, theirs) {
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const out = { ...theirs };
  for (const k of Object.keys(ours)) if (!same(ours[k], base[k])) out[k] = ours[k];
  if (!same(ours.learner, base.learner) && !same(theirs.learner, base.learner)) out.learner = theirs.learner.learnedUntil > ours.learner.learnedUntil ? theirs.learner : ours.learner;
  const peaks = { ...theirs.peaks };
  for (const [w, v] of Object.entries(ours.peaks)) peaks[w] = Math.max(peaks[w] ?? 0, v);
  out.peaks = peaks;
  return out;
}
async function readPro($) {
  const r = await $.store.get("pro", { isVersioned: true });
  const v = r;
  if (v && typeof v === "object" && typeof v.version === "number" && Object.keys(v).every((k) => k === "value" || k === "version")) return { value: v.value, version: v.version };
  return { value: r, version: null };
}
async function persist($, c) {
  try {
    for (let attempt = 0; attempt < 4; attempt++) {
      const held = await readPro($);
      const theirs = fromStored(held.value);
      const next = theirs ? mergeStored(c.base, c.stored, theirs) : c.stored;
      if (held.version === null) await $.store.set("pro", next);
      else if (!(await $.store.set("pro", next, { ifVersion: held.version }))?.isSet) continue;
      c.stored = next;
      c.base = JSON.parse(JSON.stringify(next));
      return;
    }
  } catch {
  }
}
async function claimJob($, id, jobs) {
  try {
    for (let attempt = 0; attempt < 6; attempt++) {
      const held = await readPro($);
      const saved = held.value;
      const r = claim(saved?.jobs ?? jobs, id);
      if (!r.claimed || held.version === null || !saved || typeof saved !== "object") return r;
      const w = await $.store.set("pro", { ...saved, jobs: r.jobs }, { ifVersion: held.version });
      if (w?.isSet) return r;
    }
    return { jobs, claimed: false };
  } catch {
    return claim(jobs, id);
  }
}
const SERVER_TIMEOUT_MS = 5e3;
const post = (body) => ({ method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body), timeoutMs: SERVER_TIMEOUT_MS });
async function accountCodesFor($, org) {
  if (!READ_ACCOUNT || !org) return {};
  const id = await $.session.identity().catch(() => null);
  const usable = id && typeof id === "object" && !("deny" in id);
  const email = (usable && typeof id.email === "string" ? id.email : void 0) ?? (await oauthAccount($))?.emailAddress;
  return accountCodes(org, usable ? id.accountId : void 0, email).catch(() => ({}));
}
async function dropTeam($, c) {
  const org = c.verdict?.ok ? c.verdict.payload.org : c.stored.org;
  if (!org || !c.stored.token) return;
  c.stored.token = null;
  c.verdict = null;
  c.stored.removed = Date.now();
  await quiet(() => $.mancer.setTeamRules({ rules: null }));
  await persist($, c);
  $.ui.toast("An admin removed you from your team, so ModelMancer Pro is off on this computer. The free ModelMancer keeps working. Think it's a mistake? Ask your team admin.");
}
async function callServer($, c, body, path) {
  c.refusal = void 0;
  c.failure = { reached: false };
  if (!c.server) return null;
  const codes = await accountCodesFor($, c.verdict?.ok ? c.verdict.payload.org : c.stored.org);
  const res = await $.http.fetch(`${c.server}${path}`, post({ ...body, ...codes, device: c.stored.deviceId, version: VERSION })).catch(() => null);
  if (res && !res.ok) {
    let error = null;
    try {
      error = JSON.parse(res.text)?.error;
    } catch {
    }
    c.refusal = typeof error === "string" ? error.slice(0, 200) : void 0;
    c.failure = { reached: true, status: typeof res.status === "number" ? res.status : void 0, error: c.refusal };
    if (res.status === 403 && error === REMOVED_FROM_TEAM) await dropTeam($, c);
  }
  if (!res?.ok) return null;
  try {
    const d = JSON.parse(res.text);
    if (plainVersion(d.latest)) c.stored.latest = d.latest;
    if (typeof d.token === "string") {
      c.failure = void 0;
      return d.token;
    }
  } catch {
  }
  c.failure = { reached: true, status: res.status, error: "no token in the answer" };
  return null;
}
async function serverJson($, c, path, body) {
  if (!c.server || !c.stored.token) return null;
  const res = await $.http.fetch(`${c.server}${path}`, post({ ...body, token: c.stored.token, device: c.stored.deviceId })).catch(() => null);
  if (!res?.ok) return null;
  try {
    return JSON.parse(res.text);
  } catch {
    return null;
  }
}
const syncKey = (c) => c.stored.sync.key ? hex.from(c.stored.sync.key) : null;
async function syncPull($, c, force = false) {
  const key = syncKey(c);
  if (!key || !has(c.verdict, "sync") || !force && Date.now() - c.stored.sync.lastPull < HOUR) return false;
  const d = await serverJson($, c, "/v1/sync/get", { sid: await syncId(key) });
  if (!Array.isArray(d?.blobs)) return false;
  const peers = [];
  for (const b of d.blobs.slice(0, 10)) {
    if (typeof b?.blob !== "string" || b.device === c.stored.deviceId) continue;
    const s = await openSnapshot(key, b.blob);
    if (s && s.device !== c.stored.deviceId) peers.push(s);
  }
  await quiet(() => $.mancer.setPeers({ learned: peers.map((p) => p.learned) }));
  c.peerLearners = peers.map((p) => p.learner).filter(validPro);
  c.peerWeeks = peers.map((p) => p.weeks).filter(validWeeks);
  const merged = mergeProjects(withTimes(c), peers);
  c.stored.projects = projectMap(merged);
  c.stored.projectsAt = Object.fromEntries(Object.entries(merged).map(([k, v]) => [k, v.at]));
  c.stored.sync = { ...c.stored.sync, lastPull: Date.now(), peers: peers.length };
  await persist($, c);
  return true;
}
async function syncPush($, c, force = false) {
  const key = syncKey(c);
  if (!key || !has(c.verdict, "sync") || !force && Date.now() - c.stored.sync.lastPush < 6 * HOUR) return false;
  const learned = await quiet(() => $.mancer.learned({}));
  const now = Date.now();
  const weeks = weekRows(await allReceipts($, now - WEEKS * 7 * 864e5), now);
  const blob = await sealSnapshot(key, { v: 1, device: c.stored.deviceId, at: now, learned, learner: has(c.verdict, "learning") ? c.stored.learner : void 0, projects: withTimes(c), weeks });
  const ok = await serverJson($, c, "/v1/sync/put", { sid: await syncId(key), blob });
  if (ok?.ok) c.stored.sync = { ...c.stored.sync, lastPush: Date.now() };
  await persist($, c);
  return ok?.ok === true;
}
const withTimes = (c) => Object.fromEntries(Object.entries(c.stored.projects).map(([k, v]) => [k, { ...v, at: c.stored.projectsAt[k] ?? 0 }]));
async function refreshDefaults($, c) {
  if (!has(c.verdict, "defaults")) return;
  if (c.stored.defaults.data) await giveDefaults($, c.stored.defaults.data).catch(() => null);
  if (Date.now() - c.stored.defaults.at < 24 * HOUR) return;
  const d = await serverJson($, c, "/v1/defaults", { accepts: [KINDS_ACCEPTED] });
  if (!d) return;
  const r = d.defaults ? await giveDefaults($, d.defaults).catch(() => null) : null;
  c.stored.defaults = { at: Date.now(), data: r?.accepted ? d.defaults : c.stored.defaults.data };
  await persist($, c);
}
async function shareBenchmark($, c) {
  const b = c.stored.benchmark;
  if (!benchSharing(c.stored) || !b || !has(c.verdict, "benchmark")) return;
  const codebase = typeof b.codebase === "string" && CODEBASE.test(b.codebase) ? b.codebase : void 0;
  const rows = benchStats(b.runs).map((r) => ({ ...r, tool: "claude-code", ...codebase ? { codebase } : {} }));
  if (rows.length) await serverJson($, c, "/v1/bench/contribute", { rows: rows.slice(0, 100), consent: consentGiven(c.stored) });
}
async function maybeAskBench($, c) {
  if (!benchReask(c.stored)) return;
  c.stored.benchAsked = BENCH_CONSENT_VERSION;
  await persist($, c);
  $.ui.toast(`ModelMancer Pro: ${BENCH_REASK}`);
}
const BENCH_REASK = "the wording of benchmark sharing changed, so nothing is sent until you say yes again. /pro benchmark share shows the full wording; /pro benchmark share on says yes, off says no.";
async function learnNow($, c) {
  if (!has(c.verdict, "learning")) {
    await quiet(() => $.mancer.setAdvice({ advice: null }));
    return;
  }
  const status = await quiet(() => $.mancer.status({}));
  if (!status) return;
  const was = c.stored.learner.generation;
  if (was && typeof status.generation === "string" && status.generation !== was && c.stored.modelsTold !== status.generation) {
    c.stored.modelsTold = status.generation;
    $.ui.toast("ModelMancer Pro: there are new models. /pro verdict <new model> says which kinds of work to move to it.");
  }
  if (typeof status.forgotAt === "number" && status.forgotAt > c.stored.learner.forgotSeen) c.stored.learner = { ...emptyPro(status.generation), forgotSeen: status.forgotAt };
  const lessons = await quiet(() => $.mancer.lessons({ since: c.stored.learner.learnedUntil })) ?? [];
  const now = Date.now();
  let learner = learnLessons(c.stored.learner, lessons, now);
  const lim = await quiet(() => $.mancer.limits({}));
  const f = forecastLesson(c.forecastCheck, lim?.weekly ?? null, learner.predict[FORECAST_KEY], now);
  c.forecastCheck = f.check;
  if (f.learn) learner = withCalib(learner, FORECAST_KEY, f.learn.shown, f.learn.actual);
  c.stored.learner = learner;
  await giveAdvice($, steerAdvice(adviceFrom(mergePro(learner, c.peerLearners)), c.repo, steeringFor(c.budget.stored, c.budget.scopes))).catch(() => null);
  await persist($, c);
}
async function adopt(c, t, now) {
  c.stored.token = t;
  const v = await checkToken(t, keys(), c.stored.deviceId, now);
  if (v.ok) {
    c.stored.lastSeen = seenAfterIssue(c.stored.lastSeen, v.payload.iat);
    c.stored.org = v.payload.org;
    c.stored.removed = void 0;
  }
  c.verdict = await checkToken(t, keys(), c.stored.deviceId, now, c.stored.lastSeen);
}
async function check($, c) {
  const now = Date.now();
  c.verdict = c.stored.token ? await checkToken(c.stored.token, keys(), c.stored.deviceId, now, c.stored.lastSeen) : null;
  c.stored.lastSeen = Math.max(c.stored.lastSeen, now);
  if (c.stored.token && wantsRenewal(c.verdict)) {
    const t = await callServer($, c, { token: c.stored.token }, "/v1/refresh");
    if (t) {
      await adopt(c, t, now);
      c.stored.renewFail = void 0;
    } else if (c.stored.token) c.stored.renewFail = { at: now, why: c.failure?.reached ? c.failure.error ?? `the server answered ${c.failure.status ?? "without a token"}` : "could not reach the license server" };
  }
  if (c.verdict?.ok) c.stored.lapseTold = void 0;
  if (!c.stored.renewFail) c.stored.refusedTold = void 0;
  await persist($, c);
}
function refusedRenewal(c) {
  const v = c.verdict;
  if (!v || !c.stored.renewFail || (v.ok ? !v.needsRenewal : v.reason !== "expired")) return null;
  const t = renewalText(c.stored.renewFail.why);
  return t.waits ? null : t;
}
async function withdraw($, c) {
  await quiet(() => $.mancer.setTeamRules({ rules: null }));
  await quiet(() => $.mancer.setAdvice({ advice: null }));
  c.team = { rules: null, enforced: false, refused: false, code: c.team.code };
}
async function recheck($, c, now = Date.now()) {
  if (!c.stored.token || !c.verdict?.ok || now < Math.min(c.verdict.payload.renew, c.verdict.payload.exp) || now - (c.checkedAt ?? 0) < HOUR) return;
  c.checkedAt = now;
  await check($, c);
  if (!c.verdict?.ok) await withdraw($, c);
  if (c.interactive) await licenseNotices($, c, now);
}
async function licenseNotices($, c, now = Date.now(), interactive = false) {
  let told = false;
  const w = lapseWarning(c.verdict, now);
  if (w && c.stored.lapseWarned !== w.key) {
    c.stored.lapseWarned = w.key;
    await persist($, c);
    told = true;
    $.ui.toast(w.text);
  }
  const refused = refusedRenewal(c);
  if (refused && c.verdict?.ok && c.stored.refusedTold !== c.stored.renewFail.why) {
    c.stored.refusedTold = c.stored.renewFail.why;
    await persist($, c);
    if (!told) $.ui.toast(`ModelMancer Pro will stop: ${refused.why}. /pro status shows until when and what to do.`);
    told = true;
  }
  const lapsed = c.stored.token ? lapseNotice(c.verdict, void 0, refused) : null;
  const reason = c.verdict && !c.verdict.ok ? c.verdict.reason : null;
  if (lapsed && reason && c.stored.lapseTold !== reason) {
    c.stored.lapseTold = reason;
    await persist($, c);
    told = true;
    $.ui.toast(lapsed);
  }
  if (interactive && !c.stored.token && !c.stored.removed && c.stored.notActiveTold === void 0) {
    c.stored.notActiveTold = now;
    await persist($, c);
    told = true;
    $.ui.toast(NOT_ACTIVE_NOTE);
  }
  return told;
}
async function offNotice($, c, now = Date.now()) {
  const status = await quiet(() => $.mancer.status({}));
  if (!status) return false;
  if (status.mode !== "off") {
    if (c.stored.offTold !== void 0) {
      c.stored.offTold = void 0;
      await persist($, c);
    }
    return false;
  }
  if (!c.interactive || c.stored.offTold !== void 0) return false;
  const team = Boolean(has(c.verdict, "team") && c.verdict?.ok && c.verdict.payload.org && c.server);
  const sync = Boolean(has(c.verdict, "sync") && c.stored.sync.key);
  const text = offNote(team, sync, { syncOff: "/pro sync off", deactivate: "/pro deactivate" });
  if (!text) return false;
  c.stored.offTold = now;
  await persist($, c);
  $.ui.toast(text);
  return true;
}
async function startNotices($, c) {
  if (await licenseNotices($, c, Date.now(), true).catch(() => false)) return;
  const { due: overdue } = due(c.stored.jobs, Date.now());
  if (overdue.length) {
    c.stored.jobs = c.stored.jobs.map((j) => overdue.some((x) => x.id === j.id) ? { ...j, missed: true } : j);
    await persist($, c);
    $.ui.toast(overdueText(overdue));
    return;
  }
  if (await offNotice($, c).catch(() => false)) return;
  const notice = updateNotice(c.stored.latest, VERSION);
  if (notice && c.stored.updateTold !== c.stored.latest) {
    c.stored.updateTold = c.stored.latest;
    await persist($, c);
    $.ui.toast(notice);
  }
}
const NOT_ACTIVE_NOTE = `ModelMancer Pro is installed but not active yet: run /pro activate <key> with the key from your purchase email. No key yet? modelmancer.dev/pricing`;
const FEATURE_WORDS = [
  ["learning", "learning"],
  ["defaults", "community defaults"],
  ["sync", "sync"],
  ["projects", "projects and invoices"],
  ["savings", "savings reports"],
  ["schedule", "scheduling"],
  ["benchmark", "benchmark"],
  ["team", "team rules"],
  ["impact", "impact reports"],
  ["cloud-reporting", "cloud reporting"]
];
function planFor(f) {
  return ["pro", "team", "enterprise"].find((p) => FEATURES[p].includes(f)) ?? "enterprise";
}
function gateText(v, f, command) {
  if (has(v, f)) return null;
  if (v?.ok) return `/pro ${command} is on the ${planName(planFor(f))} plan; you're on ${planName(v.payload.plan)}. To upgrade: modelmancer.dev/pricing.`;
  return describeVerdict(v);
}
function gate(c, f, command) {
  return gateText(c.verdict, f, command);
}
async function arm($, c, job) {
  const wait = Math.max(0, job.runAt - Date.now());
  $.session.waitUntil(
    $.clock.sleep(wait).then(async () => {
      const r = await claimJob($, job.id, c.stored.jobs);
      c.stored.jobs = r.jobs;
      if (!r.claimed) return;
      await persist($, c);
      if (c.sessionId) await $.session.send({ to: { sessionId: c.sessionId }, text: job.text }).catch(() => $.ui.toast(`ModelMancer Pro: your queued task is ready to start: ${job.text.slice(0, 80)}`));
    }),
    { label: "modelmancer-pro scheduled task" }
  );
}
async function samplePeak($, c, now) {
  const lim = await quiet(() => $.mancer.limits({}));
  const weekly = lim?.last?.weekly;
  if (typeof weekly !== "number" || !Number.isFinite(weekly)) return;
  const w = isoWeek(now);
  c.stored.peaks = Object.fromEntries(Object.entries({ ...c.stored.peaks, [w]: Math.max(c.stored.peaks[w] ?? 0, weekly) }).sort(([x], [y]) => x.localeCompare(y)).slice(-12));
}
async function allReceipts($, since, marks) {
  const own = await quiet(() => $.mancer.receipts(since ? { since } : {})) ?? [];
  const dir = await modelmancerDir($);
  if (!dir) return own;
  const other = [];
  for (const name of OTHER_TOOL_RECEIPTS) {
    const file = `${dir}/${name}`;
    const st = await $.fs.stat(file).catch(() => null);
    if (!st?.size) continue;
    const offset = Math.max(0, st.size - 4 * 1024 * 1024);
    const text = await $.fs.read(file, { offset, length: st.size - offset }).catch(() => "");
    const theirs = parseProxyReceipts(String(text), marks ? Math.max(since, sendFrom(marks.after, name)) : since);
    marks?.sent.set(name, theirs);
    other.push(...theirs);
  }
  return [...own, ...other].sort((a, b) => a.endedAt - b.endedAt);
}
async function modelmancerDir($) {
  const set = await $.env.get("MODELMANCER_HOME").catch(() => void 0);
  if (set) return set;
  const home = await $.env.get("HOME").catch(() => void 0) ?? await $.env.get("USERPROFILE").catch(() => void 0);
  return home ? `${home}/.modelmancer` : void 0;
}
async function readSent($) {
  const dir = await modelmancerDir($);
  return dir ? parseSent(await $.fs.read(`${dir}/${SENT_FILE}`).catch(() => null)) : {};
}
async function writeSent($, m) {
  const dir = await modelmancerDir($);
  if (dir) await $.fs.write(`${dir}/${SENT_FILE}`, sentText(mergeSent(await readSent($), m))).catch(() => null);
}
async function oauthAccount($) {
  const home = await $.env.get("HOME").catch(() => void 0);
  if (!home) return null;
  const raw = await $.fs.read(`${home}/.claude.json`).catch(() => null);
  try {
    const a = typeof raw === "string" ? JSON.parse(raw)?.oauthAccount : null;
    return a && typeof a === "object" ? a : null;
  } catch {
    return null;
  }
}
async function loginPlan($) {
  return planFrom(await oauthAccount($));
}
const LATER_WRONG_DAYS = 14;
async function teamRulesNow($, c) {
  if (!has(c.verdict, "team") || !c.verdict?.ok || !c.verdict.payload.org || !c.server || !c.stored.token) return;
  const r = await syncTeamRules($, { server: c.server, token: c.stored.token, device: c.stored.deviceId, org: c.verdict.payload.org, repo: c.repo, now: Date.now() });
  c.team = { ...c.team, rules: r.rules, enforced: r.enforced, refused: r.refused, modelsSkipped: r.modelsSkipped, code: r.code };
}
async function budgetNow($, c) {
  if (!has(c.verdict, "team") || !c.verdict?.ok || !c.verdict.payload.org || !c.server || !c.stored.token) return;
  const now = Date.now();
  const since = Math.min(periodStart("week", now), periodStart("month", now));
  const r = await budgetCheck($, { server: c.server, token: c.stored.token, device: c.stored.deviceId, org: c.verdict.payload.org, repo: c.repo, declared: c.stored.declared, receipts: () => allReceipts($, since), now });
  c.budget = { stored: r.budget, scopes: r.scopes };
  for (const n of r.notices) $.ui.toast(n);
}
async function teamSync($, c, now) {
  await samplePeak($, c, now);
  if (!has(c.verdict, "team") || !c.verdict?.ok || !c.verdict.payload.org || !c.server) return;
  const org = c.verdict.payload.org;
  const member = await hashId(c.stored.deviceId, org);
  const { personHash } = await accountCodesFor($, org);
  if (now - c.stored.lastUpload < 7 * 864e5) {
    const personKey = showMe(c) ? ":person" : "";
    if (!Object.keys(c.stored.peaks).length && personKey === ((c.stored.weeksSentKey ?? "").endsWith(":person") ? ":person" : "")) return;
    const seat2 = await seatNow($, c);
    const key = JSON.stringify([seat2, c.stored.peaks]) + personKey;
    if (key === c.stored.weeksSentKey && now - (c.stored.weeksSent ?? 0) < 20 * 36e5) return;
    const { weeks } = await buildUpload([], c.stored.peaks, member, seat2, org, now);
    const res2 = await $.http.fetch(`${c.server}/v1/team/stats`, post({ token: c.stored.token, device: c.stored.deviceId, weeksOnly: true, weeks, person: showMe(c), ...personHash ? { personHash } : {} })).catch(() => null);
    if (res2?.ok) c.stored.weeksSent = now, c.stored.weeksSentKey = key;
    await persist($, c);
    return;
  }
  const b = c.stored.benchmark;
  const bench = b && b.at > c.stored.lastUpload ? benchStats(b.runs) : [];
  const plan = await loginPlan($);
  const seat = await seatNow($, c);
  const back = c.stored.lastUpload ? c.stored.lastUpload - LATER_WRONG_DAYS * 864e5 : 0;
  const lessons = await quiet(() => $.mancer.lessons({ since: back })) ?? [];
  const marker = await readSent($);
  const marks = { after: marker, sent: /* @__PURE__ */ new Map() };
  const upload = await buildUpload(await allReceipts($, back, marks), c.stored.peaks, member, seat, org, c.stored.lastUpload, c.stored.declared, bench, plan.extraUsage, { lessons, person: showMe(c), personHash });
  const res = await $.http.fetch(`${c.server}/v1/team/stats`, post({ token: c.stored.token, device: c.stored.deviceId, ...upload })).catch(() => null);
  if (res?.ok) {
    let next = marker;
    for (const [file, rs] of marks.sent) next = advanced(next, file, rs.filter((r) => r.endedAt >= c.stored.lastUpload));
    await writeSent($, next);
    c.stored.lastUpload = now;
  }
  await persist($, c);
}
const BENCH_BUDGET_USD = 3;
function benchmarkDoneText(runs, skipped) {
  if (!runs.length) return `ModelMancer Pro: the benchmark found nothing to run: ${skipped ? `no test could judge the ${plural(skipped, "past commit")} it tried (it must fail before the commit and pass after)` : "no past commit could be tried"}. Nothing was spent.`;
  if (runs.every((r) => r.error)) return `ModelMancer Pro: the benchmark ended, but all ${plural(runs.length, "run")} failed to run (first error: ${runs[0].error.slice(0, 120)}). Check that claude runs in a terminal here, then try again. ${HELP}`;
  const failed = runs.filter((r) => r.error).length;
  return `ModelMancer Pro: the benchmark finished${failed ? ` (${plural(failed, "run")} of ${runs.length} could not run)` : ""}. /pro benchmark report shows the results.`;
}
async function worktree($, c, base, name, rev) {
  const dir = `${base}/${name}`;
  const r = await $.process.run(["git", "-C", c.cwd, "worktree", "add", "--detach", dir, rev]).catch(() => null);
  return r?.exitCode === 0 ? dir : null;
}
async function judge($, c, dir, commit, tests, test) {
  const co = await $.process.run(["git", "-C", dir, "checkout", commit, "--", ...tests]).catch(() => null);
  if (co?.exitCode !== 0) return false;
  const t = await $.process.run(["sh", "-c", test], { cwd: dir }).catch(() => null);
  return t?.exitCode === 0;
}
async function runBenchmark($, c, test, max, candidates = DEFAULT_CANDIDATES) {
  const log = await $.process.run(["git", "-C", c.cwd, "log", "--no-merges", "--format=%H|%P|%s", "--shortstat", "-n", "200"]);
  const tmp = String(await $.env.get("TMPDIR").catch(() => void 0) ?? "/tmp").replace(/\/$/, "");
  const base = `${tmp}/modelmancer-bench-${crypto.randomUUID().slice(0, 8)}`;
  const runs = [];
  let skipped = 0;
  for (const cs of pickCases(log.stdout, max * 3)) {
    if (runs.length >= max * candidates.length) break;
    const diff = await $.process.run(["git", "-C", c.cwd, "diff", "--name-only", cs.parent, cs.commit]).catch(() => null);
    const { tests, code } = splitTests((diff?.stdout ?? "").split("\n").filter(Boolean));
    if (!tests.length || !code.length) {
      skipped++;
      continue;
    }
    const baseDir = await worktree($, c, base, `${cs.commit.slice(0, 8)}-baseline`, cs.parent);
    const failsBefore = baseDir ? !await judge($, c, baseDir, cs.commit, tests, test) : false;
    if (baseDir) await $.process.run(["git", "-C", c.cwd, "worktree", "remove", "--force", baseDir]).catch(() => {
    });
    if (!failsBefore) {
      skipped++;
      continue;
    }
    const category = (await quiet(() => $.mancer.classify({ text: cs.subject })))?.category;
    for (const cand of candidates) {
      const started = Date.now();
      const dir2 = await worktree($, c, base, `${cs.commit.slice(0, 8)}-${cand.model.split("-")[1]}-${cand.effort}`, cs.parent);
      if (!dir2) {
        runs.push({ commit: cs.commit, candidate: cand, passed: false, usd: 0, seconds: 0, error: "could not create a worktree" });
        continue;
      }
      try {
        const out = await $.process.run(argv(cand, brief(cs, test), BENCH_BUDGET_USD, test), { cwd: dir2 });
        const passed = out?.exitCode === 0 && await judge($, c, dir2, cs.commit, tests, test);
        runs.push({ commit: cs.commit, category, candidate: cand, passed, usd: costFrom(out?.stdout ?? ""), seconds: (Date.now() - started) / 1e3, ...out?.exitCode === 0 ? {} : { error: `claude exited with ${out?.exitCode}` } });
      } catch (err) {
        runs.push({ commit: cs.commit, candidate: cand, passed: false, usd: 0, seconds: (Date.now() - started) / 1e3, error: String(err).slice(0, 200) });
      } finally {
        await $.process.run(["git", "-C", c.cwd, "worktree", "remove", "--force", dir2]).catch(() => {
        });
      }
    }
  }
  await $.process.run(["git", "-C", c.cwd, "worktree", "prune"]).catch(() => {
  });
  if (skipped && runs.length) $.ui.toast(`ModelMancer Pro: skipped ${plural(skipped, "past commit")} that had no tests able to judge the work.`);
  const codebase = (await quiet(() => $.mancer.status({})))?.codebase;
  c.stored.benchmark = { repo: c.repo, at: Date.now(), runs, codebase: typeof codebase === "string" && CODEBASE.test(codebase) ? codebase : null };
  await persist($, c);
  const dir = await modelmancerDir($);
  if (dir) await $.fs.write(`${dir}/pro-benchmark.json`, `${JSON.stringify({ v: 1, at: c.stored.benchmark.at, runs: runs.map((r) => ({ commit: r.commit, category: r.category, candidate: r.candidate, passed: r.passed, usd: r.usd, seconds: r.seconds })) })}
`).catch(() => null);
  await shareBenchmark($, c).catch(() => {
  });
  $.ui.toast(benchmarkDoneText(runs, skipped));
  await maybeAskBench($, c).catch(() => {
  });
}
const register = (on) => {
  const c = { server: DEFAULT_SERVER, stored: fresh(), base: fresh(), verdict: null, repo: "unknown", cwd: ".", sessionId: null, testCommand: null, platform: "unknown", peerLearners: [], peerWeeks: [], forecastCheck: null, team: { rules: null, enforced: false, refused: false, code: "" }, budget: { stored: null, scopes: [] }, policy: "unchecked", freeOn: false };
  let attached = false;
  let started = false;
  on("session.attach", async ($, e, next) => {
    const r = await next(e);
    attached = true;
    if (started && !c.interactive) {
      c.interactive = true;
      await startNotices($, c).catch(() => {
      });
    }
    return r;
  });
  on("session.start", async ($, e, next) => {
    const r = await next(e);
    try {
      c.server = await licenseServer($);
      c.cwd = e.cwd;
      c.platform = String(e.platform ?? "unknown");
      const saved = fromStored(await $.store.get("pro").catch(() => void 0));
      if (saved) c.stored = saved;
      c.base = JSON.parse(JSON.stringify(c.stored));
      c.sessionId = await $.session.id().catch(() => null);
      const status = await quiet(() => $.mancer.status({}));
      c.repo = status?.repo ?? c.cwd.split("/").slice(-1)[0] ?? "unknown";
      const root = String((await $.session.repo().catch(() => null))?.root ?? c.cwd);
      const raw = await $.fs.read(`${root}/.modelmancer.json`).catch(() => null);
      if (typeof raw === "string") {
        try {
          const j = JSON.parse(raw);
          if (typeof j.client === "string" || typeof j.project === "string") {
            const ref = { client: String(j.client ?? "Unassigned").slice(0, 80), project: String(j.project ?? c.repo).slice(0, 80) };
            c.stored.declared[c.repo] = ref;
            if (!c.stored.projectsAt[c.repo]) c.stored.projects[c.repo] = ref;
          }
          if (typeof j.test === "string") c.testCommand = j.test.slice(0, 300);
        } catch {
        }
      }
      await check($, c);
      c.interactive = e.isInteractive === true || attached;
      started = true;
      if (c.interactive) await startNotices($, c);
      const now = Date.now();
      await refreshDefaults($, c).catch(() => {
      });
      await syncPull($, c).catch(() => {
      });
      await budgetNow($, c).catch(() => {
      });
      await learnNow($, c).catch(() => {
      });
      await teamSync($, c, now).catch(() => {
      });
      await teamRulesNow($, c).catch(() => {
      });
      for (const job of due(c.stored.jobs, now).waiting) await arm($, c, job);
      await $.command.register({ name: "pro", description: "ModelMancer Pro: your license, reports, model verdicts, scheduling, sync and team. /pro help lists every command.", argumentHint: ARGUMENT_HINT });
    } catch {
    }
    return r;
  });
  on(
    "prompt.submit",
    async ($, e, next) => next(await coachPrompt($, c, e)).then(async (r) => {
      if (c.policyNow && r?.drop !== void 0) c.policy = policyForgotten(c.policy);
      c.policyNow = false;
      if (!e.command && !e.isMeta) await learnNow($, c).catch(() => {
      });
      void recheck($, c).catch(() => {
      });
      await offNotice($, c).catch(() => {
      });
      return r;
    })
  );
  on("session.end", async ($, e, next) => {
    if (e.reason !== "other") c.policy = policyForgotten(c.policy);
    await learnNow($, c).catch(() => {
    });
    try {
      await teamSync($, c, Date.now());
      await budgetNow($, c).catch(() => {
      });
      await syncPush($, c);
      await persist($, c);
    } catch {
    }
    return next(e);
  });
  on("command.run", { command: "pro" }, async ($, e) => proCommand($, c, e.args));
  on("prompt.compose", async ($, e, next) => {
    const r = await next(e);
    if (!coaching(c).delegation || !c.freeOn || !Array.isArray(r?.sections)) return r;
    if (sentRender(e.traits)) c.policy = "system";
    return { ...r, sections: withPolicy(r.sections) };
  });
  on("tool.call", async ($, e, next) => {
    const held = await holdCommit($, c, e);
    if (held) return { deny: held };
    const r = await next(e);
    if (!r || typeof r !== "object" || "deny" in r) return r;
    const said = await toolNotes($, c, e);
    return said.length ? { ...r, context: [...Array.isArray(r.context) ? r.context : [], ...said] } : r;
  });
  on("agent.spawn", async ($, e, next) => {
    const prompt = coaching(c).delegation && c.freeOn ? withFooter(e.prompt, e) : null;
    return next(prompt ? { ...e, prompt } : e);
  });
  on("session.compact", async ($, e, next) => {
    const r = await next(e);
    c.policy = policyForgotten(c.policy);
    return r;
  });
  on("ui.render", { component: "AbovePrompt" }, async ($, e, next) => {
    const props = e.props ?? {};
    if (!showMeDue(c, props)) return next(e);
    const below = await next(e);
    return rowAbove($, e, showMeRow($, c, e, typeof props.bodyColumns === "number" && props.bodyColumns < 90), below);
  });
};
function coaching(c) {
  return c.verdict?.ok ? coachFrom(c.stored.coach) : { reminders: false, delegation: false, hold: false };
}
async function coachPrompt($, c, e) {
  if (e.command || e.isMeta) return e;
  const coach = coaching(c);
  if (!coach.reminders && !coach.delegation && !coach.hold) return e;
  const status = await quiet(() => $.mancer.status({}));
  c.freeOn = status?.mode === "on";
  if (!c.freeOn || !coach.reminders && !coach.delegation) return e;
  const kind = e.origin?.kind;
  const person = !["task-notification", "peer-send-message", "observer", "observer-activity"].includes(kind);
  if (!person && kind !== "task-notification") return e;
  const preview = await quiet(() => $.mancer.preview({ text: String(e.text ?? ""), notice: !person }));
  const said = chosen(preview?.notes, coach);
  if (person && coach.delegation) {
    const p = policyBeside(c.policy, true);
    c.policy = p.state;
    if (p.text) {
      said.push(p.text);
      c.policyNow = true;
    }
  }
  return said.length ? { ...e, context: [...Array.isArray(e.context) ? e.context : [], ...said] } : e;
}
async function holdCommit($, c, e) {
  if (e.tool !== "Bash" || !commits(e.command) || !coaching(c).hold) return null;
  c.freeOn = (await quiet(() => $.mancer.status({})))?.mode === "on";
  if (!c.freeOn) return null;
  const staged = await $.process.run(["git", "diff", "--cached", "--name-only"], { cwd: c.cwd }).catch(() => null);
  const files = stagedFiles(staged);
  if (!files.length) return null;
  const held = heldFor(await quiet(() => $.mancer.review({ files })));
  if (!held) return null;
  $.ui.toast(held.toast);
  return held.request;
}
async function toolNotes($, c, e) {
  const coach = coaching(c);
  if (!coach.reminders && !coach.delegation || !c.freeOn || typeof e.tool_use_id !== "string") return [];
  const kept = await quiet(() => $.mancer.notes({ call: e.tool_use_id }));
  return chosen(kept?.notes, coach);
}
function rowAbove($, e, row, below) {
  if (!below) return row;
  const { Box } = $.ui.resolve(e);
  return h(Box, { flexDirection: "column" }, row, below);
}
async function licenseServer($) {
  return serverFromEnv(await $.env.get("MODELMANCER_LICENSE_SERVER").catch(() => void 0));
}
const showMe = (c) => c.stored.showMe === true;
function showMeDue(c, props) {
  if (props.hasSurvey || props.isCollapsed || props.isWorking) return false;
  const v = c.verdict;
  if (!has(v, "team") || !v?.ok || !v.payload.org || v.payload.dev === "*") return false;
  return c.stored.showMe === void 0 && (!c.stored.showMeAsked || !!c.showMeRow);
}
const SHOW_ME_QUESTION = "Team dashboard: your admins see your member code, seat and weekly Claude limit use. Show them your own cost and task results too? If not, those count only in your team's totals.";
const SHOW_ME_SHORT = "Show team admins your own cost and task results?";
const SHOW_ME_YES = "Show me individually";
const SHOW_ME_NO = "Stay grouped";
function showMeText(on) {
  return on ? "Shown individually: on. From your next check-in, your team admins see your own cost and task results under your member code. /pro team individual off turns it off." : "Shown individually: off. Your cost and task results count only in your team's totals. /pro team individual on changes it.";
}
async function answerShowMe($, c, on) {
  c.stored.showMe = on;
  c.stored.showMeAsked ??= Date.now();
  await persist($, c);
}
function showMeRow($, c, e, narrow) {
  const { Box, Button, Text } = $.ui.resolve(e);
  if (!c.showMeRow) {
    c.showMeRow = true;
    c.stored.showMeAsked ??= Date.now();
  }
  const answer = (on) => () => {
    void answerShowMe($, c, on).then(() => $.ui.toast(`ModelMancer Pro: ${showMeText(on)}`));
    $.ui.invalidate("ui.render");
  };
  return h(
    Box,
    { flexDirection: "column" },
    h(Text, { dimColor: true }, `ModelMancer Pro \xB7 ${narrow ? SHOW_ME_SHORT : SHOW_ME_QUESTION}`),
    h(
      Box,
      null,
      h(Button, { key: "show", label: SHOW_ME_YES, onPress: answer(true) }),
      h(Button, { key: "grouped", label: SHOW_ME_NO, onPress: answer(false) })
    )
  );
}
async function seatSource($, c) {
  const chosen2 = c.stored.seat ?? "auto";
  if (chosen2 === "auto") {
    const status = await quiet(() => $.mancer.status({}));
    const planned = seatFromPlan(status?.plan);
    if (planned) return { seat: planned, from: "plan" };
  }
  const id = await $.session.identity().catch(() => null);
  const plan = await loginPlan($);
  const seat = seatFrom(chosen2, id?.kind ?? null, id?.organizationType ?? null, plan.planText);
  return { seat, from: chosen2 === "auto" && seat !== "unknown" ? "login" : null };
}
const seatNow = async ($, c) => (await seatSource($, c)).seat;
async function seatLine($, c) {
  const { seat, from } = await seatSource($, c);
  return seatText(c.stored.seat, seat, from);
}
function seatText(choice, found, from = null) {
  const lead = "Your seat, for seat advice on the team dashboard:";
  if (choice && choice !== "auto") return `${lead} ${seatName(choice)} (set with /pro seat; /pro seat auto finds it again).`;
  if (found === "unknown") return `${lead} auto, not found on this computer. Set it with /pro seat <seat>.`;
  return `${lead} auto, ${seatName(found)}${from === "plan" ? " (from /mancer plan)" : from === "login" ? " (from your Claude login)" : ""}. If that is wrong, set it with /pro seat <seat>.`;
}
function notASeat(word) {
  const s = suggest(word, SEAT_WORDS);
  return `"${word.slice(0, 40)}" is not a seat.${s ? ` Did you mean ${s}?` : ""} Choose one of: ${SEAT_WORDS.join(", ")}.`;
}
const HELP_GROUPS = [
  ["License", [
    ["activate <key>", "activate ModelMancer Pro on this computer, with the key from your purchase email"],
    ["status", "your plan, what is on, and this repository"],
    ["deactivate", "turn Pro off on this computer; its place on your license is free within 14 days"]
  ]],
  ["Reports", [
    ["week [csv]", "your weeks, from all your synced machines"],
    ["savings [YYYY-MM]", "what ModelMancer's picks saved against your own setting"],
    ["report", "your usage page for the last 31 days (opens in the browser)"],
    ["projects [YYYY-MM]", "cost per client and project"],
    ["invoice <client> [YYYY-MM] [fee=<amount>] [currency=EUR]", "an invoice-ready report for one client"],
    ["csv", "every month per client and project, as CSV"],
    ["map <client>/<project>", "name the client and project of this repository"],
    ["cloud [YYYY-MM] [csv]", "usage per cloud provider and model (Enterprise)"]
  ]],
  ["Models", [
    ['benchmark [report|share on|off|models=<id>,<id>|test="npm test"]', "try models on past tasks of this repository"],
    ["impact <new model> [vs <current model>] [all]", "compare two models on your benchmark, or pooled"],
    ["verdict <new model> [vs <current model>]", "which kinds of work to move to a new model"],
    ["insights", "community results for this kind of codebase"]
  ]],
  ["Scheduling", [
    ["schedule <task>", "start a task now if it fits your usage left, else after the limit resets (keep the session open until then)"],
    ["jobs [clear]", "the queued tasks; clear removes them"]
  ]],
  ["Coaching", [["coach [on|off|reminders|delegation|hold on|off]", "give Claude ModelMancer's risk reminders, delegation policy and helper notes, and hold risky commits for one review (on mode)"]]],
  ["Sync", [["sync [on|join <code>|code|now|off]", "share your learning and project names across your machines, end-to-end encrypted"]]],
  ["Team (Team plan)", [
    ["team", "your team's rules and budgets for this repository, your member code and seat on the dashboard, and whether you are shown individually"],
    ["team individual on|off", "show your own cost and task results to your team admins, or stay in the team totals only (off until you choose)"],
    ["seat [auto|pro|max5|max20|team-standard|team-premium|api]", "your Claude seat for seat advice on the team dashboard; auto finds it on this computer"]
  ]]
];
const COMMANDS = [...new Set(HELP_GROUPS.flatMap(([, cmds]) => cmds.map(([c]) => c.split(" ")[0])).concat(["help", "weeks"]))];
const ARGUMENT_HINT = "[help|activate <key>|status|deactivate|week|savings|report|projects|invoice <client>|csv|map <client>/<project>|cloud|benchmark|impact|verdict <model>|insights|schedule <task>|jobs [clear]|sync|coach [on|off]|team [individual on|off]|seat <seat>]";
function helpText() {
  const lines = ["ModelMancer Pro commands:"];
  for (const [group, cmds] of HELP_GROUPS) {
    lines.push("", `${group}:`);
    for (const [cmd, what] of cmds) lines.push(`  /pro ${cmd}: ${what}`);
  }
  lines.push("", HELP);
  return lines.join("\n");
}
function distance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cur = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
  }
  return row[b.length];
}
function suggest(word, words = COMMANDS) {
  const w = word.toLowerCase();
  const prefixed = words.filter((x) => x.startsWith(w));
  if (w.length >= 2 && prefixed.length === 1) return prefixed[0];
  let best = null;
  let bestD = 3;
  for (const x of words) {
    const d = distance(w, x);
    if (d < bestD) best = x, bestD = d;
  }
  return best;
}
function unknownText(word) {
  const s = suggest(word);
  return `"${word.slice(0, 40)}" is not a /pro command.${s ? ` Did you mean ${s}?` : ""} /pro help lists them all.`;
}
function overdueText(jobs) {
  const one = jobs.length === 1;
  return `ModelMancer Pro: ${plural(jobs.length, "queued task")} came due while Claude Code was closed, so ${one ? "it was" : "they were"} not run. /pro jobs shows ${one ? "it" : "them"}.`;
}
function jobsText(jobs) {
  if (!jobs.length) return "No queued tasks.";
  const waiting = jobs.filter((j) => !j.missed);
  const missed = jobs.filter((j) => j.missed);
  return [
    ...waiting.map((j) => `${localTime(j.runAt)} \xB7 ${j.text.length > 80 ? `${j.text.slice(0, 80)}\u2026` : j.text}`),
    ...missed.length ? ["Not run, because Claude Code was closed when they came due. /pro schedule <its text> starts one again:", ...missed.map((j) => `- ${j.text}`), "/pro jobs clear missed removes these; /pro jobs clear removes everything queued."] : []
  ].join("\n");
}
function month(arg) {
  return monthFrom(arg ?? "") ?? localMonth(Date.now());
}
const notAMonth = (arg) => arg && !monthFrom(arg) ? `"${arg.slice(0, 40)}" is not a month. Write it like 2026-12.` : null;
const notAnOption = (given, options, command) => !given || options.includes(given) ? null : `"${given.slice(0, 40)}" is not an option of /pro ${command}. Use: ${options.join(", ")}.`;
const MAX_LINES = 40;
const monthWords = (m) => m === localMonth(Date.now()) ? "this month" : `in ${m}`;
const ALL_TOOLS = "Includes tasks from Claude Code, the ModelMancer proxy, OpenCode and Gemini CLI on this computer.";
const SHARE_LINE = "ModelMancer can share anonymous weekly counts to tune its starting picks for everyone; nothing is sent until you say yes. /mancer share shows exactly what.";
async function shareUnanswered($) {
  try {
    const a = await $.mancer.shareAnswer();
    return a !== "yes" && a !== "no";
  } catch {
    return true;
  }
}
const NEEDS_FREE = /* @__PURE__ */ new Set(["projects", "invoice", "csv", "week", "weeks", "savings", "report", "schedule", "cloud"]);
const FREE_SILENT = "ModelMancer Pro works with the free ModelMancer plugin, which does not answer here. Not installed? /plugin install modelmancer --marketplace ModelMancerHQ/ModelMancer. Installed? Turn it on under /plugin, or update it: /plugin update modelmancer@modelmancer. Then run /reload-plugins and try again.";
async function freeAnswers($) {
  const asked = async (ask) => Promise.resolve().then(ask).then(() => true, () => false);
  return await asked(() => $.mancer.status({})) || await asked(() => $.mancer.receipts({ since: Date.now() }));
}
async function proCommand($, c, args) {
  const reply = (text) => ({ text, isTextDisplayOnly: true });
  const [sub = "status", ...rest] = args.trim().split(/\s+/).filter(Boolean);
  const arg = rest.join(" ");
  if (NEEDS_FREE.has(sub.toLowerCase()) && !await freeAnswers($)) return reply(FREE_SILENT);
  switch (sub.toLowerCase()) {
    case "help":
      return reply(helpText());
    case "activate": {
      if (!arg.trim()) return reply("Usage: /pro activate <license key> (the key from your purchase email).");
      if (!isLicenseKey(arg)) return reply(NOT_A_KEY);
      if (!c.server) return reply(`MODELMANCER_LICENSE_SERVER is not a valid https:// address, so nothing can be activated. Fix it, or unset it to use the default. ${HELP}`);
      const orgBefore = c.stored.org;
      const token = await callServer($, c, { key: arg.trim() }, "/v1/activate");
      if (!token) return reply(activationText(c.failure ?? { reached: false }));
      await adopt(c, token, Date.now());
      if (READ_ACCOUNT && !orgBefore && c.verdict?.ok && c.verdict.payload.org) {
        const again = await callServer($, c, { token }, "/v1/refresh");
        if (again) await adopt(c, again, Date.now());
        else if (c.refusal === REMOVED_FROM_TEAM) {
          await $.http.fetch(`${c.server}/v1/deactivate`, post({ token, device: c.stored.deviceId })).catch(() => null);
          return reply(activationText({ reached: true, status: 403, error: REMOVED_FROM_TEAM }));
        }
      }
      c.stored.renewFail = void 0;
      await check($, c);
      const sent = has(c.verdict, "team") ? await teamSync($, c, Date.now()).then(() => c.stored.lastUpload > 0, () => false) : false;
      const share = c.verdict?.ok && await shareUnanswered($) ? `
${SHARE_LINE}` : "";
      return reply(`${c.verdict?.ok ? "Activated. " : ""}${describeVerdict(c.verdict)}${c.verdict?.ok ? "\n/pro help shows what you can do with it; /pro status what is on." : ""}` + (sent ? "\nYour usage so far is on the team dashboard; it updates once a week." : "") + share);
    }
    case "status":
      return reply(await statusText($, c));
    case "sync": {
      const g = gate(c, "sync", "sync");
      if (g) return reply(g);
      const what = rest[0]?.toLowerCase() ?? "status";
      const wrong = notAnOption(what, ["status", "on", "join", "code", "now", "off"], "sync");
      if (wrong) return reply(wrong);
      if (what === "on" || what === "code") {
        if (!c.stored.sync.key) {
          if (what === "code") return reply("Sync is off. /pro sync on turns it on.");
          c.stored.sync = { ...c.stored.sync, key: hex.to(crypto.getRandomValues(new Uint8Array(32))) };
          await persist($, c);
          await syncPush($, c, true);
        }
        return reply(
          [
            `Sync code: ${await syncCode(syncKey(c))}`,
            "On each of your other machines, run: /pro sync join <code>",
            "Keep it private: it unlocks your synced learning and project names. The server only ever sees encrypted data."
          ].join("\n")
        );
      }
      if (what === "join") {
        const key = await keyFromCode(rest.slice(1).join(""));
        if (!key) return reply("That sync code is not valid. Check it for typos: /pro sync code shows it on a machine where sync is on.");
        c.stored.sync = { key: hex.to(key), lastPush: 0, lastPull: 0, peers: 0 };
        await persist($, c);
        const pulled = await syncPull($, c, true);
        await syncPush($, c, true);
        if (!pulled) return reply(`Joined, but the sync server could not be read just now, so nothing came from your other machines yet. It tries again within the hour; /pro sync now tries at once. ${HELP}`);
        return reply(`Joined. Learning from ${plural(c.stored.sync.peers, "other machine")} now informs ModelMancer here; project names are shared.`);
      }
      if (what === "now") {
        const pulled = await syncPull($, c, true);
        const pushed = await syncPush($, c, true);
        if (!pulled && !pushed) {
          const last = c.stored.sync.lastPull ? `the last successful sync was ${localTime(c.stored.sync.lastPull)}, with ${plural(c.stored.sync.peers, "other machine")}` : "no sync has succeeded on this machine yet";
          return reply(`Could not reach the sync server: nothing was synced; ${last}. Check your connection and try again. ${HELP}`);
        }
        if (!pulled) return reply(`Sent this machine's learning, but could not read your other machines just now (last read ${c.stored.sync.lastPull ? localTime(c.stored.sync.lastPull) : "never"}).`);
        return reply(`Synced with ${plural(c.stored.sync.peers, "other machine")}.${pushed ? "" : " This machine's own learning could not be sent; it tries again later."}`);
      }
      if (what === "off") {
        const key = syncKey(c);
        if (key) await serverJson($, c, "/v1/sync/delete", { sid: await syncId(key) });
        c.stored.sync = { key: null, lastPush: 0, lastPull: 0, peers: 0 };
        await quiet(() => $.mancer.setPeers({ learned: [] }));
        await persist($, c);
        return reply("Sync is off on this machine, and this machine's copy is deleted from the server.");
      }
      const s = c.stored.sync;
      return reply(s.key ? `Sync is on: ${plural(s.peers, "other machine")}; last sent ${s.lastPush ? localTime(s.lastPush) : "never"}. /pro sync code shows the code.` : "Sync is off. /pro sync on turns it on (end-to-end encrypted).");
    }
    case "cloud": {
      const g = gate(c, "cloud-reporting", "cloud");
      if (g) return reply(g);
      const wrongMonth = notAMonth(rest.find((x) => x.toLowerCase() !== "csv"));
      if (wrongMonth) return reply(wrongMonth);
      const m = rest.find((x) => monthFrom(x)) ?? (/* @__PURE__ */ new Date()).toISOString().slice(0, 7);
      await teamRulesNow($, c).catch(() => {
      });
      const factors = c.team.rules?.factors ?? {};
      const lines = cloudLines(cloudRows(await allReceipts($, 0), m), factors);
      return reply(rest.some((x) => x.toLowerCase() === "csv") ? cloudCsv(lines) : `${cloudText(lines, m)}
${factorsText(factors)}`);
    }
    case "verdict": {
      const g = gate(c, "benchmark", "verdict");
      if (g && !has(c.verdict, "learning") && !has(c.verdict, "defaults")) return reply(g);
      const [newModel, vs, oldArg] = rest;
      if (!newModel || !/^[a-z0-9.-]{3,60}$/.test(newModel)) return reply("Usage: /pro verdict <new model id> [vs <current model id>], for example /pro verdict claude-sonnet-5-5. It says, per kind of work, whether to move to the new model, from your benchmark, pooled benchmarks and your own tasks.");
      const runs = has(c.verdict, "benchmark") ? c.stored.benchmark?.runs ?? null : null;
      const learned = has(c.verdict, "learning") ? mergePro(c.stored.learner, c.peerLearners) : null;
      const oldModel = vs === "vs" && oldArg && /^[a-z0-9.-]{3,60}$/.test(oldArg) ? oldArg : currentModel(learned, runs, newModel);
      if (!oldModel) return reply(`Which model to compare with? /pro verdict ${newModel} vs <current model id>`);
      const d = has(c.verdict, "benchmark") ? await serverJson($, c, "/v1/bench/global", {}) : null;
      const status = await quiet(() => $.mancer.status({}));
      const codebase = typeof status?.codebase === "string" && CODEBASE.test(status.codebase) ? status.codebase : null;
      const community = has(c.verdict, "defaults") ? communityOf(c.stored.defaults.data) : null;
      const v = proVerdict({ newModel, oldModel, runs, pooled: Array.isArray(d?.cells) ? d.cells : [], pooledSlices: Array.isArray(d?.slices) ? d.slices : [], learned, community, tool: "claude-code", codebase });
      return reply(proVerdictText(v));
    }
    case "insights": {
      const g = gate(c, "defaults", "insights");
      if (g) return reply(g);
      const status = await quiet(() => $.mancer.status({}));
      const codebase = typeof status?.codebase === "string" && CODEBASE.test(status.codebase) ? status.codebase : null;
      return reply(communityInsights(communityOf(c.stored.defaults.data), "claude-code", codebase).join("\n"));
    }
    case "impact": {
      if (rest.includes("all")) {
        const gb = gate(c, "benchmark", "impact");
        if (gb) return reply(gb);
        const [newModel2, , oldModel2] = rest.filter((x) => x !== "all");
        const d = await serverJson($, c, "/v1/bench/global", {});
        const cells = Array.isArray(d?.cells) ? d.cells : [];
        if (!newModel2) {
          if (!cells.length) return reply(`No pooled results yet: a result shows once ${MIN_CONTRIBUTORS} or more customers have benchmarked a model on a kind of work.`);
          return reply(["Pooled benchmarks across Pro customers (pass rate \xB7 cost per task at API prices \xB7 customers):", ...cells.map((x) => `${x.category} \xB7 ${x.model}: ${Math.round(x.passRate * 100)}% \xB7 ${usd(x.usdPerRun)} \xB7 ${x.contributors}`)].join("\n"));
        }
        if (!oldModel2) return reply("Usage: /pro impact <new model> vs <current model> all");
        const rows2 = globalImpactRows(cells, oldModel2, newModel2);
        if (!rows2.length) return reply(`No kind of work has pooled results for both ${newModel2} and ${oldModel2} yet.`);
        const pct2 = (n) => `${Math.round(n * 100)}%`;
        return reply([`${newModel2} vs ${oldModel2}, pooled across Pro customers (costs at API prices):`, ...rows2.map((r) => `${r.category}: passed ${pct2(r.newPass)} vs ${pct2(r.oldPass)} \xB7 ${usd(r.newUsd)} vs ${usd(r.oldUsd)} per task \xB7 ${plural(r.contributors, "customer")}`), impact(rows2).text].join("\n"));
      }
      const g = gate(c, "benchmark", "impact");
      if (g) return reply(g);
      const b = c.stored.benchmark;
      const [newModel, , oldArg] = rest;
      if (!b || !newModel) return reply("Usage: /pro impact <new model id> [vs <current model id>]. It compares the two on your benchmark: run /pro benchmark models=<current>,<new> first.");
      const used = b.runs.map((r) => r.candidate.model);
      const oldModel = oldArg ?? used.find((m) => m !== newModel);
      if (!oldModel || !used.includes(newModel)) return reply(`The last benchmark did not include ${newModel}. Run /pro benchmark models=${oldModel ?? "<current>"},${newModel}.`);
      const rows = impactRows(b.runs, oldModel, newModel);
      if (!rows.length) return reply("Not enough benchmark runs where both models finished to compare them.");
      const pct = (n) => `${Math.round(n * 100)}%`;
      return reply([`${newModel} vs ${oldModel} on ${b.repo} (costs at API prices):`, ...rows.map((r) => `${r.category}: passed ${pct(r.newPass)} vs ${pct(r.oldPass)} \xB7 ${usd(r.newUsd)} vs ${usd(r.oldUsd)} per task`), impact(rows).text].join("\n"));
    }
    case "deactivate": {
      if (!c.stored.token) return reply("Nothing to deactivate: there is no license on this computer.");
      const done = c.server ? await $.http.fetch(`${c.server}/v1/deactivate`, post({ token: c.stored.token, device: c.stored.deviceId })).catch(() => null) : null;
      const plan = c.verdict?.ok ? c.verdict.payload.plan : c.stored.org ? "team" : null;
      const offline = c.verdict?.ok === true && c.verdict.payload.dev === "*";
      c.stored.token = null;
      c.verdict = null;
      c.stored.renewFail = void 0;
      await withdraw($, c);
      await persist($, c);
      return reply(deactivatedText(done ? { ok: done.ok === true, status: done.status } : null, plan, offline));
    }
    case "map": {
      const m = arg.match(/^([^/]{1,80})\/(.{1,80})$/);
      if (!m) return reply("Usage: /pro map <client>/<project>  (for the current repository)");
      c.stored.projects[c.repo] = { client: m[1].trim(), project: m[2].trim() };
      c.stored.projectsAt[c.repo] = Date.now();
      await persist($, c);
      await syncPush($, c, true).catch(() => {
      });
      return reply(`${c.repo} \u2192 ${m[1].trim()} / ${m[2].trim()}`);
    }
    case "projects": {
      const g = gate(c, "projects", "projects");
      if (g) return reply(g);
      const wrong = notAMonth(rest[0]);
      if (wrong) return reply(wrong);
      const m = month(rest[0]);
      const lines = ledger(await allReceipts($, 0), c.stored.projects, m);
      if (!lines.length) return reply(`No finished tasks ${monthWords(m)}${m === month() ? " yet" : ""}.`);
      const more = lines.length - MAX_LINES;
      return reply([...lines.slice(0, MAX_LINES).map((l) => `${l.client} / ${l.project}: ${plural(l.tasks, "task")} \xB7 ${usd(l.usd)} \xB7 ${Math.round(l.share * 100)}%`), ...more > 0 ? [`\u2026 and ${more} more: /pro csv has them all.`] : [], `Costs at API prices, ${m}. ${ALL_TOOLS}`].join("\n"));
    }
    case "invoice": {
      const g = gate(c, "projects", "invoice");
      if (g) return reply(g);
      const want = invoiceAsk(arg);
      if ("error" in want) return reply(want.error);
      const asked = want.client;
      if (!asked) return reply("Usage: /pro invoice <client> [YYYY-MM] [fee=<monthly subscription>] [currency=EUR]");
      const all = ledger(await allReceipts($, 0), c.stored.projects);
      const clients = [...new Set(all.map((l) => l.client))].sort((a, b) => a.localeCompare(b));
      const client = clients.find((x) => x.toLowerCase() === asked.toLowerCase());
      if (!client) return reply(clients.length ? `No client named "${asked.slice(0, 80)}". Clients with tasks: ${clients.join(", ")}.` : "No clients yet: /pro map <client>/<project> names the client of this repository.");
      return reply(`${clientReport(all, client, want.month ?? month(), { fee: want.fee, currency: want.currency })}
${ALL_TOOLS}`);
    }
    case "csv": {
      const g = gate(c, "projects", "csv");
      if (g) return reply(g);
      const all = ledger(await allReceipts($, 0), c.stored.projects);
      const csv = ledgerCsv(all);
      const dir = await modelmancerDir($);
      if (all.length <= MAX_LINES || !dir) return reply(csv);
      const file = `${dir}/pro-usage.csv`;
      const wrote = await $.fs.write(file, csv).then(() => true, () => false);
      return reply(wrote ? `Wrote ${plural(all.length, "row")} to ${file}.` : csv);
    }
    case "week":
    case "weeks": {
      const g = gate(c, "savings", "week");
      if (g) return reply(g);
      const wrong = notAnOption(rest[0]?.toLowerCase(), ["csv"], "week");
      if (wrong) return reply(wrong);
      await syncPull($, c).catch(() => null);
      const now = Date.now();
      const rows = mergeWeeks(weekRows(await allReceipts($, now - WEEKS * 7 * 864e5), now), c.peerWeeks);
      if (rest.length) return reply(weeksCsv(rows));
      const note = c.stored.sync.key ? "" : "\nOnly this machine: /pro sync on adds your other machines (end-to-end encrypted).";
      const team = has(c.verdict, "team") ? teamWeeksText(rows, await serverJson($, c, "/v1/team/totals", {}).catch(() => null)) : "";
      return reply(weeksText(rows, 1 + c.peerWeeks.length) + note + (team ? `

${team}` : ""));
    }
    case "savings": {
      const g = gate(c, "savings", "savings");
      if (g) return reply(g);
      const wrong = notAMonth(rest[0]);
      if (wrong) return reply(wrong);
      const m = month(rest[0]);
      const all = await allReceipts($, new Date(Number(m.slice(0, 4)), Number(m.slice(5)) - 1, 1).getTime() - 4 * 864e5);
      const rs = all.filter((r) => localMonth(r.endedAt) === m);
      return reply(savingsText(savings(rs, 0, all), monthWords(m)));
    }
    case "report": {
      const g = gate(c, "savings", "report");
      if (g) return reply(g);
      const dir = await modelmancerDir($);
      if (!dir) return reply("Could not find your home folder to write the report.");
      const now = Date.now();
      const report = personalReport(await allReceipts($, now - 31 * 864e5), c.stored.peaks, now, c.stored.declared);
      const file = `${dir}/pro-report.html`;
      await $.fs.write(file, await personalPage(report));
      const opener = c.platform === "macos" ? ["open", file] : c.platform === "windows" ? ["cmd", "/c", "start", "", file] : c.platform === "linux" || c.platform === "wsl" ? ["xdg-open", file] : null;
      const opened = opener ? (await $.process.run(opener).catch(() => null))?.exitCode === 0 : false;
      const t = report.overview.totals;
      const saved = t.withBaseline ? ` ModelMancer saved about ${usd(t.saved)} at API prices against your own setting.` : "";
      return reply(`${opened ? "Opened" : "Wrote"} your report: ${encodeURI(`file://${file.startsWith("/") ? "" : "/"}${file.replace(/\\/g, "/")}`)}
${plural(t.tasks, "task")} in the last 31 days, ${usd(t.usd)} at API prices.${saved} It is built on this computer from its own receipts; nothing was uploaded.`);
    }
    case "schedule": {
      const g = gate(c, "schedule", "schedule");
      if (g) return reply(g);
      if (!arg) return reply("Usage: /pro schedule <the task to run>. It starts now if it fits your usage left, otherwise right after the limit resets.");
      const before = c.stored.jobs.length;
      c.stored.jobs = withoutMissed(c.stored.jobs, arg);
      if (c.stored.jobs.length !== before) await persist($, c);
      const lim = await quiet(() => $.mancer.limits({}));
      const fit = lim?.fit;
      const plan = whenToRun({ fiveHourLeft: fit?.fiveHourLeft ?? null, weeklyLeft: fit?.weeklyLeft ?? null, fiveHourResetsAt: fit?.resetsAt?.fiveHour, weeklyResetsAt: fit?.resetsAt?.weekly }, { weekly: fit?.need ?? null, fiveHour: fit?.fiveHourNeed ?? null }, Date.now());
      if (plan.runAt === null) {
        $.ui.toast(plan.reason === "fits now" ? "ModelMancer Pro: fits your usage left: starting now." : "ModelMancer Pro: no estimate for this task, so it starts now.");
        return { text: arg };
      }
      if (c.stored.jobs.filter((j) => !j.missed).length >= MAX_JOBS) return reply(`${MAX_JOBS} tasks are queued, the most there can be. /pro jobs lists them; /pro jobs clear removes them.`);
      const job = { id: crypto.randomUUID(), text: arg, runAt: plan.runAt, createdAt: Date.now() };
      c.stored.jobs = [...c.stored.jobs, job];
      await persist($, c);
      await arm($, c, job);
      return reply(`Queued for ${localTime(plan.runAt)}: ${plan.reason}. Keep this session open; /pro jobs lists queued tasks.`);
    }
    case "jobs": {
      const word = rest[0]?.toLowerCase();
      const wrong = notAnOption(word, ["clear", "clear missed"], "jobs");
      if (wrong) return reply(wrong);
      if (word === "clear") {
        const what = rest[1]?.toLowerCase();
        const wrongClear = notAnOption(what, ["missed"], "jobs clear");
        if (wrongClear) return reply(wrongClear);
        const keep = what === "missed" ? c.stored.jobs.filter((j) => !j.missed) : [];
        const n = c.stored.jobs.length - keep.length;
        c.stored.jobs = keep;
        await persist($, c);
        return reply(n ? `Removed ${plural(n, "queued task")}.` : "No queued tasks to remove.");
      }
      return reply(jobsText(c.stored.jobs));
    }
    case "benchmark": {
      const g = gate(c, "benchmark", "benchmark");
      if (g) return reply(g);
      const word = rest[0]?.toLowerCase();
      const wrong = /^(?:models|test)=/i.test(rest[0] ?? "") ? null : notAnOption(word, ["report", "share", "models=<id>,<id>", 'test="npm test"'], "benchmark");
      if (wrong) return reply(wrong);
      if (word !== "share") await maybeAskBench($, c).catch(() => {
      });
      if (word === "report") {
        const b = c.stored.benchmark;
        return reply(b ? reportText(score(b.runs), b.repo) : "No benchmark yet. /pro benchmark to plan one.");
      }
      if (word === "share") {
        const on = rest[1]?.toLowerCase();
        const wrongShare = notAnOption(on, ["on", "off"], "benchmark share");
        if (wrongShare) return reply(wrongShare);
        if (on) {
          c.stored = benchAnswer(c.stored, on === "on");
          await persist($, c);
          if (c.stored.shareBench) await shareBenchmark($, c).catch(() => {
          });
          else await serverJson($, c, "/v1/bench/contribute", { remove: true });
        }
        return reply(benchShareText(c.stored));
      }
      const typed = arg.match(/\btest="([^"]+)"/i)?.[1] ?? null;
      const test = typed ?? c.testCommand;
      const source = typed ? "as you typed it" : "from this repository's .modelmancer.json";
      if (test && /[\n\r]/.test(test)) return reply("The test command must be a single line.");
      if (!test) return reply(`Tell me how to run this repo's tests: add "test": "<command>" to .modelmancer.json, or /pro benchmark test="npm test".`);
      const asked = arg.match(/\bmodels=((?:[^\s,]+\s*,\s*)*(?!test=)[^\s,]*)/i)?.[1];
      const candidates = asked === void 0 ? DEFAULT_CANDIDATES : candidatesFrom(asked.toLowerCase());
      if (!candidates) return reply(`"models=${asked.slice(0, 80)}" could not be read. Write up to ${MAX_MODELS} Claude model ids with commas, like models=claude-sonnet-5-5,claude-opus-5-5. Each is tried at medium and high effort.`);
      const log = await $.process.run(["git", "-C", c.cwd, "log", "--no-merges", "--format=%H|%P|%s", "--shortstat", "-n", "200"]).catch(() => null);
      const cases = pickCases(log?.stdout ?? "", 6);
      if (!cases.length) return reply("No suitable past commits found (needs commits with 1\u20138 changed files and a descriptive message).");
      const est = estimate(cases, candidates);
      const runsPlanned = cases.length * candidates.length;
      const plan = [
        `Benchmark plan for ${c.repo}: up to ${plural(cases.length, "past task")} \xD7 ${plural(candidates.length, "model setting")}, about ${plural(runsPlanned, "run")} and ${usd(est)} at API prices, from your own plan or API key. Each run is capped at $${BENCH_BUDGET_USD}, so at most ${usd(runsPlanned * BENCH_BUDGET_USD)}.`,
        `Models: ${[...new Set(candidates.map((x) => x.model))].join(", ")}, each at ${[...new Set(candidates.map((x) => x.effort))].join(" and ")} effort.`,
        `Test command (${source}): ${test}`,
        "Running tests executes this repository's code on your machine. Only continue if you trust this repository and this command.",
        "Runs work in temporary git worktrees outside the repository; each run may edit files there and run only the test command."
      ].join("\n");
      const answer = await $.ui.ask(plan, ["Run it", "Cancel"]).catch(() => "Cancel");
      if (answer !== "Run it") return reply(`${plan}
Not started.`);
      $.session.waitUntil(runBenchmark($, c, test, 6, candidates), { label: "modelmancer-pro benchmark" });
      return reply(`Benchmark started in the background: about ${plural(runsPlanned, "run")}; you can keep working. /pro benchmark report when done.`);
    }
    case "team": {
      const g = gate(c, "team", "team");
      if (g) return reply(g);
      const org = c.verdict?.ok ? c.verdict.payload.org : void 0;
      if (!org) return reply(`/pro team needs a Team or Enterprise license. ${HELP}`);
      const offline = !!(c.verdict?.ok && c.verdict.payload.dev === "*");
      if (["individual", "show-me"].includes(rest[0]?.toLowerCase() ?? "")) {
        if (offline) return reply("Shown individually is not available with an offline license.");
        const v = rest[1]?.toLowerCase();
        if (v !== "on" && v !== "off") return reply(`${v ? `"${rest[1].slice(0, 40)}" is not on or off. ` : ""}Use /pro team individual on, or /pro team individual off. Now: ${showMe(c) ? "on" : "off"}.`);
        await answerShowMe($, c, v === "on");
        return reply(showMeText(v === "on"));
      }
      if (rest[0]) return reply(`"${rest[0].slice(0, 40)}" is not a /pro team option. Use /pro team, or /pro team individual on|off.`);
      await teamRulesNow($, c).catch(() => {
      });
      await budgetNow($, c).catch(() => {
      });
      return reply([teamText({ member: await hashId(c.stored.deviceId, org), person: showMe(c), seat: await seatLine($, c), offline, rules: c.team.rules, enforced: c.team.enforced, refused: c.team.refused, modelsSkipped: c.team.modelsSkipped, code: c.team.code, repo: c.repo }), ...budgetLines(c.budget.stored?.statuses ?? [], c.budget.scopes, c.repo)].join("\n"));
    }
    case "coach": {
      if (!c.verdict?.ok) return reply(coachText(coachFrom(c.stored.coach), false));
      if (!rest.length) return reply(coachText(coachFrom(c.stored.coach), true));
      const next = coachChange(coachFrom(c.stored.coach), rest);
      if (!next) return reply("Say /pro coach on or off, or /pro coach reminders, delegation or hold, then on or off.");
      c.stored.coach = next;
      await persist($, c);
      return reply(`Saved. ${coachText(next, true)}`);
    }
    case "seat": {
      const g = gate(c, "team", "seat");
      if (g) return reply(g);
      const want = rest[0]?.toLowerCase();
      if (!want) return reply(`${await seatLine($, c)}
Choose one of: ${SEAT_WORDS.join(", ")}.`);
      const choice = seatChoiceFromWord(want);
      if (!choice) return reply(notASeat(rest[0]));
      c.stored.seat = choice;
      await persist($, c);
      return reply(`Saved: your seat is ${choice === "auto" ? "auto, taken from /mancer plan, else from your Claude login, at each upload" : seatName(choice)}. It goes to the team dashboard with your next check-in.`);
    }
    default:
      return reply(unknownText(sub));
  }
}
async function statusText($, c) {
  const lines = [describeVerdict(c.verdict, Date.now(), void 0, refusedRenewal(c))];
  if (c.verdict?.ok) {
    const on = FEATURE_WORDS.filter(([f]) => has(c.verdict, f) && (f !== "sync" || c.stored.sync.key)).map(([f, w]) => f === "sync" ? `sync (${plural(c.stored.sync.peers, "other machine")})` : f === "team" && c.budget.stored?.statuses.length ? `${w}, team budgets` : w);
    if (on.length) lines.push(`on: ${on.join(", ")}`);
    lines.push(coachText(coachFrom(c.stored.coach), true).split(". ")[0] + ".");
    const fail = c.stored.renewFail;
    if (fail && c.verdict.needsRenewal && !refusedRenewal(c)) {
      const t = renewalText(fail.why);
      lines.push(`The last license check, ${localTime(fail.at)}, did not work: ${t.why}. ${t.fix} Pro keeps working until ${localDate(c.verdict.payload.exp)}.`);
    }
  }
  if (!c.stored.token && c.stored.removed) lines.push(`An admin removed this computer from your team on ${localDate(c.stored.removed)}.`);
  const p = c.stored.projects[c.repo];
  const usesProjects = Object.keys(c.stored.projects).length > 0 || Object.keys(c.stored.declared).length > 0;
  const client = p ? ` \u2192 ${p.client} / ${p.project}` : usesProjects ? " \u2192 no client set (/pro map <client>/<project>)" : "";
  lines.push(`device: ${c.stored.deviceId.slice(0, 8)} \xB7 repo: ${c.repo}${client}`);
  const notice = updateNotice(c.stored.latest, VERSION);
  const free = await quiet(() => $.mancer.status({}));
  if (!free && !await freeAnswers($)) lines.push(FREE_SILENT);
  else if (typeof free?.version === "string") lines.push(`free plugin: ${free.version.slice(0, 20)}${free.mode === "on" ? ", on" : free.mode === "observe" ? ", watching only" : free.mode === "off" ? ", off" : ""}`);
  lines.push(`version: ${VERSION}${notice ? `
${notice}` : ""}`);
  lines.push("/pro help lists the commands.");
  return lines.join("\n");
}
const sameAsFirstKinds = (x) => JSON.stringify(firstKindsOnly(x)) === JSON.stringify(x);
async function giveDefaults($, x) {
  const r = await $.mancer.setDefaults({ defaults: x });
  if (r?.accepted || sameAsFirstKinds(x)) return r;
  return await $.mancer.setDefaults({ defaults: firstKindsOnly(x) });
}
async function giveAdvice($, x) {
  const r = await $.mancer.setAdvice({ advice: x });
  if (r?.accepted || sameAsFirstKinds(x)) return r;
  return await $.mancer.setAdvice({ advice: firstKindsOnly(x) });
}
async function giveTeamRules($, x) {
  const r = await $.mancer.setTeamRules({ rules: x });
  if (r?.accepted || sameAsFirstKinds(x)) return r;
  return await $.mancer.setTeamRules({ rules: firstKindsOnly(x) });
}
async function fetchTeamRules($, i) {
  const kept = storedRules(await $.store.get(RULES_STORE_KEY).catch(() => void 0), i.org);
  if (kept && i.now - kept.fetchedAt < RULES_REFRESH_MS) return kept;
  const res = await $.http.fetch(`${i.server}/v1/team/rules`, { method: "POST", headers: { "content-type": "application/json" }, timeoutMs: 5e3, body: JSON.stringify({ token: i.token, device: i.device, accepts: ["modelFor", KINDS_ACCEPTED] }) }).catch(() => null);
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
    r = await giveTeamRules($, rules);
  } catch {
    return "unsupported";
  }
  if (r?.accepted === true) return "enforced";
  if (!rules?.modelFor) return "refused";
  const { modelFor: _, ...floors } = rules;
  try {
    r = await giveTeamRules($, floors);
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
async function budgetCheck($, i) {
  const scopes = await scopesOf(i.repo, i.org, i.declared);
  const budget = await syncBudgets($, i);
  if (!budget) return { budget, scopes, notices: [] };
  const due2 = noticesDue(budget, scopes, i.now, i.repo);
  if (!due2.notices.length) return { budget, scopes, notices: [] };
  const next = { ...budget, told: due2.told };
  await $.store.set(BUDGET_STORE_KEY, next).catch(() => {
  });
  return { budget: next, scopes, notices: due2.notices };
}
export {
  ARGUMENT_HINT,
  BENCH_REASK,
  COMMANDS,
  FREE_SILENT,
  HELP_GROUPS,
  NOT_ACTIVE_NOTE,
  SERVER_TIMEOUT_MS,
  SHARE_LINE,
  SHOW_ME_NO,
  SHOW_ME_QUESTION,
  SHOW_ME_SHORT,
  SHOW_ME_YES,
  accountCodesFor,
  answerShowMe,
  applyTeamAsks,
  applyTeamRules,
  benchmarkDoneText,
  budgetCheck,
  callServer,
  claimJob,
  coachPrompt,
  coaching,
  fetchTeamRules,
  fromStored,
  gateText,
  helpText,
  holdCommit,
  jobsText,
  licenseNotices,
  licenseServer,
  maybeAskBench,
  mergeStored,
  notASeat,
  notAnOption,
  offNotice,
  overdueText,
  planFor,
  post,
  proCommand,
  recheck,
  register,
  rowAbove,
  seatText,
  shareBenchmark,
  shareUnanswered,
  showMe,
  showMeDue,
  showMeRow,
  showMeText,
  startNotices,
  statusText,
  suggest,
  syncBudgets,
  syncTeamRules,
  teamSync,
  toolNotes,
  unknownText
};
