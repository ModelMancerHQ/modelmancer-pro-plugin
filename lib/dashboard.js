// ModelMancer Pro. Copyright (c) 2026 ModelMancer. All rights reserved. See LICENSE.
import{BRAND_FONTS as a}from"./brand.js";import{CLOUD_PROVIDERS as o,FACTOR_MAX as e,FACTOR_MIN as t}from"../team/analytics.js";const i=`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ModelMancer Team</title>
<meta name="robots" content="noindex,nofollow">
<style>
${a}
:root{color-scheme:light dark;--fg:#0C0C0D;--muted:#5A606B;--line:#D9D6CE;--grid:#E4E1D9;--bg:#F3F2EE;--card:#FBFAF7;--accent:#2563EB;--on-accent:#FFFFFF;
--s1:#257de0;--s2:#f47230;--s3:#00b894;--s4:#f2a600;--s5:#ee7fac;--s6:#9aa3af;--e1:#84b9f3;--e2:#519ced;--e3:#257de0;--e4:#1b64be;--e5:#0f4a96;--warn:#b45309;--good:#006c10;--ref:#666}
@media (prefers-color-scheme:dark){:root{--fg:#F1F5F9;--muted:#9AA4B2;--line:#232B3A;--grid:#303030;--bg:#0B0F17;--card:#151A24;--accent:#38BDF8;--on-accent:#0B0F17;
--s1:#338ced;--s2:#e76624;--s3:#00a888;--s4:#d28e05;--s5:#e24d8b;--s6:#6b7280;--e1:#1757ac;--e2:#2370cd;--e3:#338ced;--e4:#6aabf1;--e5:#9dc8f7;--warn:#fbbf24;--good:#53c556;--ref:#9c9c9c}}
*{box-sizing:border-box}
body{font:15px/1.5 Inter,system-ui,-apple-system,sans-serif;color:var(--fg);background:var(--bg);max-width:1040px;margin:32px auto 64px;padding:0 20px}
h1,h2,h3{font-family:"Plus Jakarta Sans",Inter,system-ui,-apple-system,sans-serif;letter-spacing:-.01em;margin:0}
h1{font-size:24px;font-weight:700;letter-spacing:-.02em;display:flex;align-items:center;gap:10px}h1 svg{width:30px;height:auto;flex:none}
h2{font-size:18px;margin:40px 0 4px}h3{font-size:15px}
.muted{color:var(--muted)}.lead{margin:6px 0 0;max-width:720px}.small{font-size:13px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:18px 20px;margin-top:12px}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media (max-width:760px){.grid2{grid-template-columns:1fr}}
.tiles{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:20px}@media (max-width:760px){.tiles{grid-template-columns:1fr 1fr}}
.tile{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.tile .v{display:block;font-size:28px;font-weight:600;margin:2px 0}.tile .k{font-size:13px;color:var(--muted)}
table{width:100%;border-collapse:collapse}td,th{text-align:left;padding:8px 6px;border-bottom:1px solid var(--line);vertical-align:top}
th{font-weight:600;color:var(--muted);font-size:13px}td.n,th.n{text-align:right;font-variant-numeric:tabular-nums}
details{margin-top:10px}summary{cursor:pointer;color:var(--muted);font-size:13px}
.legend{display:flex;flex-wrap:wrap;gap:14px;font-size:13px;margin:8px 0 4px}.legend span{display:inline-flex;align-items:center;gap:6px}.legend i{width:10px;height:10px;border-radius:2px;display:inline-block}
svg.chart{width:100%;height:auto;display:block;overflow:visible}svg.chart text{fill:var(--muted);font-size:12px;font-family:inherit}
.hit{cursor:default;outline:none}.hit:hover,.hit:focus{opacity:.82}
.seg{display:flex;gap:2px;height:28px;margin:10px 0 6px}.seg div{border-radius:4px;color:#fff;font-size:12px;font-weight:600;padding:5px 6px;white-space:nowrap;overflow:visible;min-width:0}
.seg div.dark{color:#0b0b0b}
.meter{height:8px;border-radius:4px;background:var(--line);position:relative;min-width:80px}.meter b{position:absolute;left:0;top:0;bottom:0;border-radius:4px;background:var(--s1)}
.meter b.hot{background:var(--warn)}
#tip{position:fixed;pointer-events:none;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 10px;font-size:13px;box-shadow:0 4px 16px rgba(0,0,0,.12);display:none;z-index:9;min-width:140px}
#tip .row{display:flex;align-items:center;gap:8px}#tip .row i{width:12px;height:2px;display:inline-block}#tip b{font-weight:600}
.empty{border:1px dashed var(--line);border-radius:12px;padding:20px;margin-top:20px}
.empty ol{margin:8px 0 0;padding-left:20px}
input{font:inherit;padding:8px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--fg);width:min(460px,100%)}
button,.btn{font:inherit;font-weight:600;padding:8px 18px;border-radius:999px;border:1px solid var(--accent);background:var(--accent);color:var(--on-accent);cursor:pointer;text-decoration:none;display:inline-block}
button.quiet{background:transparent;color:var(--fg);border-color:var(--line)}
code{font-size:13px}.hidden{display:none!important}
select{font:inherit;padding:6px 8px;border:1px solid var(--line);border-radius:6px;background:var(--card);color:var(--fg)}
.rulerow{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}.rulerow input{width:200px}
.bar3{display:flex;height:10px;border-radius:4px;overflow:hidden;background:var(--line);min-width:90px}.bar3 i{display:block}
tr.sep td{border-top:2px solid var(--line)}
.status-up{color:var(--warn)}.status-down{color:var(--good)}
</style></head><body>
<header>
<h1><svg viewBox="12 16 104 98" aria-hidden="true"><mask id="mm-eye" maskUnits="userSpaceOnUse" x="0" y="0" width="128" height="128"><rect width="128" height="128" fill="#fff"/><circle cx="46" cy="31" r="2.6" fill="#000"/></mask><rect x="16" y="104" width="32" height="5" fill="currentColor"/><rect x="48" y="100" width="32" height="9" fill="var(--accent)"/><rect x="80" y="96" width="32" height="13" fill="currentColor"/><path d="M54 80 L48 91 L53 100 M68 78 L62 90 L67 100" stroke="currentColor" stroke-width="4.5" stroke-linecap="square"/><polygon points="78,74 108,88 92,88 70,79" fill="currentColor"/><polygon points="56,36 42,60 60,80 94,74 64,64" fill="var(--accent)"/><polygon points="22,34 38,28 45,22 57,25 64,36 102,75 64,64 56,36 42,60 44,41 37,36" fill="currentColor" mask="url(#mm-eye)"/></svg><span id="title">ModelMancer Team dashboard</span></h1>
<p class="lead" id="sub">Loading\u2026</p>
</header>

<div id="login" class="hidden card"><h3>Sign in</h3><p class="muted">Enter your admin email address. We send you a sign-in link that works for 12 hours.</p>
<p><input id="email" type="email" autocomplete="email" placeholder="you@company.com"> <button id="send">Email me a sign-in link</button></p><p id="sent" class="muted" role="status"></p>
<p id="sso" class="hidden"><a class="btn" id="ssolink" href="#">Sign in with your company account</a></p></div>

<main id="main" class="hidden">
<div class="tiles" id="tiles"></div>

<div id="empty" class="empty hidden"><h3>No usage has arrived yet</h3>
<p class="muted">Each member\u2019s computer sends its numbers once a week, after the member activates ModelMancer Pro with your team\u2019s license key. Charts fill in from the first upload.</p>
<ol><li>In Claude Code, if ModelMancer is not installed yet: <code>/plugin install modelmancer --marketplace ModelMancerHQ/ModelMancer</code></li><li>Then: <code>/plugin install modelmancer-pro --marketplace ModelMancerHQ/modelmancer-pro-plugin</code></li><li>Then: <code>/pro activate &lt;your team key&gt;</code> (the key is in your purchase email)</li></ol>
<p class="muted">ModelMancer starts by watching: it shows the model and effort it would pick and changes nothing. Type /mancer on when you want it to pick; new sessions keep that.</p>
<p class="muted small" id="devicesline"></p></div>

<section id="charts">
<h2>How it was paid</h2><p class="muted">The same work priced at API rates, split by who paid for it. <b>Included in plans</b> came out of Claude subscriptions (Pro, Max, Ultra or Team), already paid for. <b>Usage credits</b> were billed on top at API rates: work past a plan\u2019s 5-hour or weekly limit, or Fable on plans that sell it as credits. <b>API and cloud</b> was billed per token, through an API key, Bedrock, Vertex AI or Foundry.</p>
<div class="card"><div class="seg" id="paidseg"></div><div class="legend" id="paidlegend"></div>
<p class="muted small" id="paidnote"></p>
<details><summary>Show as table</summary><table id="paidtable"><thead><tr><th>Paid from</th><th class="n">Tasks</th><th class="n">At API prices</th><th class="n">Share</th></tr></thead><tbody></tbody></table></details></div>

<h2>Which AI did the work</h2><p class="muted">Work by model maker, at API prices. Claude runs in Claude Code; other tools such as Codex, Aider and Cline are counted when they run through the ModelMancer proxy. <b>Served through</b> says where the models ran: Anthropic directly, or a cloud such as Amazon Bedrock.</p>
<div class="card"><div class="seg" id="coseg"></div><div class="legend" id="colegend"></div>
<details open><summary>Show as table</summary><table id="cotable"><thead><tr><th>Model maker</th><th>Served through</th><th class="n">Tasks</th><th class="n">At API prices</th><th class="n">Went well</th></tr></thead><tbody></tbody></table></details></div>

<h2>What it cost</h2><p class="muted">All work at API list prices, per week, split by the model that did it. Helper agents count with the task that started them.</p>
<div class="card"><div class="legend" id="weeklegend"></div><div id="weekly"></div>
<details><summary>Show as table</summary><table id="weektable"><thead></thead><tbody></tbody></table></details></div>

<h2>How ModelMancer chose</h2><p class="muted">Share of tasks per model and per effort level. Lighter models and lower effort cost less; ModelMancer moves up when a task needs it.</p>
<div class="grid2">
<div class="card"><h3>Model</h3><div class="seg" id="modelseg"></div><div class="legend" id="modellegend"></div>
<details><summary>Show as table</summary><table id="modeltable"><thead><tr><th>Model</th><th class="n">Tasks</th><th class="n">Share</th><th class="n">Cost</th></tr></thead><tbody></tbody></table></details></div>
<div class="card"><h3>Effort</h3><div class="seg" id="effortseg"></div><div class="legend" id="effortlegend"></div>
<details><summary>Show as table</summary><table id="efforttable"><thead><tr><th>Effort</th><th class="n">Tasks</th><th class="n">Share</th></tr></thead><tbody></tbody></table></details></div>
</div>

<h2>Where the money goes</h2><p class="muted">Cost by kind of work. Hover a bar for how often those tasks went well.</p>
<div class="card"><div id="kinds"></div>
<details><summary>Show as table</summary><table id="kindtable"><thead><tr><th>Kind of work</th><th class="n">Tasks</th><th class="n">Cost</th><th class="n">Went well</th><th class="n">Needed a stronger model</th></tr></thead><tbody></tbody></table></details></div>
</section>

<section id="limitsbox" class="hidden">
<h2>Your weekly limit</h2><p class="muted">The highest share of your plan\u2019s weekly limit you reached each week, and what that week\u2019s work would have cost at API prices. At 100%, Claude Code stops or draws on usage credits until the limit resets.</p>
<div class="card"><table id="limits"><thead><tr><th>Week</th><th style="width:45%">Highest use</th><th class="n">At API prices</th></tr></thead><tbody></tbody></table></div>
</section>

<section id="seatsbox">
<h2>Seats</h2><p class="muted">Each member\u2019s highest weekly Claude limit use in recent weeks. Members who keep hitting 100% need a bigger seat; members far below could use a smaller one. Members appear as a code, never by name, and show up after three weeks of use. Seats are detected on each member\u2019s computer; prices are Anthropic\u2019s monthly list prices.</p>
<div class="card"><table id="seats"><thead><tr><th>Member</th><th>Seat</th><th style="width:34%">Highest weekly use</th><th>Suggestion</th></tr></thead><tbody></tbody></table></div>
</section>

<section id="peoplebox" class="hidden">
<h2>People who chose to be shown</h2><p class="muted">Members appear here only if they chose <b>Show me individually</b> in their own ModelMancer Pro (the question above their prompt, or <code>/pro team individual on</code>). Admins cannot turn it on for anyone; a member who turns it off disappears from this list at their next check-in, or 14 days after their last one. Everyone else appears only in the Seats table, with their seat and weekly use; their cost and how their tasks went count only in the team\u2019s totals. Members appear as the code their <code>/pro team</code> shows them.</p>
<div class="card"><table id="people"><thead><tr><th>Member</th><th>Seat</th><th style="width:18%">Highest weekly use</th><th class="n">Tasks</th><th class="n">Cost</th><th class="n">Saved</th><th class="n">Went well</th><th class="n">Later went wrong</th><th>Main model</th></tr></thead><tbody></tbody></table></div>
</section>

<section id="diffbox">
<h2>Repositories where tasks struggle</h2><p class="muted">Repositories where ModelMancer most often had to switch to a stronger model, or where tasks went wrong. Good candidates for clearer docs, tests or a refactor. <span id="diffnote">Repositories appear as a code unless their <code>.modelmancer.json</code> names a project.</span></p>
<div class="card"><table id="difficulty"><thead><tr><th>Repository</th><th class="n">Tasks</th><th class="n">Needed a stronger model</th><th class="n">Went wrong</th><th class="n">Cost per task</th><th style="width:22%">Difficulty</th></tr></thead><tbody></tbody></table></div>
</section>

<section id="outcomebox" class="hidden">
<h2>How tasks turned out, by repository</h2><p class="muted">Each repository\u2019s tasks per week: how many went well, went wrong or were not judged, next to what they cost. <b>Later went wrong</b> counts tasks that looked done but whose files needed fixing again soon after; they are counted as gone wrong. Repositories appear as a code unless their <code>.modelmancer.json</code> names a project.</p>
<div class="card"><table id="outcomes"><thead><tr><th>Repository</th><th>Week of</th><th class="n">Tasks</th><th style="width:16%">Outcomes</th><th class="n">Went well</th><th class="n">Went wrong</th><th class="n">of which later</th><th class="n">Not judged</th><th class="n">Cost</th></tr></thead><tbody></tbody></table>
<div class="legend"><span><i style="background:var(--good)"></i>Went well</span><span><i style="background:var(--warn)"></i>Went wrong</span><span><i style="background:var(--s6)"></i>Not judged</span></div></div>
</section>

<section id="weeklybox" class="hidden">
<h2>Week by week</h2><p class="muted">The team\u2019s totals per week: what the work cost, what it would have cost on each member\u2019s own model and effort, and how it turned out. <span id="trend"></span></p>
<div class="card"><table id="weeklytotals"><thead><tr><th>Week of</th><th class="n">Tasks</th><th class="n">Cost</th><th class="n">On members\u2019 own settings</th><th class="n">Saved</th><th class="n">Went well</th><th class="n">Later went wrong</th><th class="n">Members</th></tr></thead><tbody></tbody></table></div>
</section>

<section id="simbox">
<h2>Try a rule before you set it</h2><p class="muted">What last month would have cost under a stricter rule, and what it would put at risk.</p>
<div class="card"><table id="sim"><thead><tr><th>Rule</th><th class="n">Tasks it changes</th><th class="n">Cost now</th><th class="n">Cost with the rule</th><th>What to watch</th></tr></thead><tbody></tbody></table></div>
</section>

<section id="clientbox" class="hidden">
<h2>Cost by client and project</h2><p class="muted">From the client and project each repository declares in its <code>.modelmancer.json</code>.</p>
<div class="card"><table id="clients"><thead><tr><th>Client</th><th>Project</th><th class="n">Tasks</th><th class="n">Cost</th><th class="n">Share</th></tr></thead><tbody></tbody></table></div>
</section>

<section id="impactbox" class="hidden">
<h2>Could a cheaper model do the job?</h2><p class="muted">From benchmarks your members ran on your own code: kinds of work where another model passes as often as the one you use most.</p>
<div class="card"><table id="impact"><thead><tr><th>Model</th><th>Good enough for</th><th class="n">Saving there</th><th>Summary</th></tr></thead><tbody></tbody></table></div>
</section>

<section id="verdictbox" class="hidden">
<h2>New models</h2><p class="muted">Each model your team tried besides the one it uses most (<span id="vcurrent"></span>), kind of work by kind of work: whether to move that work to it. The evidence is your members\u2019 benchmarks on your own code and how your team\u2019s tasks went on each exact model; a kind of work moves only where the evidence is enough. Security, debugging, architecture, analysis and coordinating agents always keep ModelMancer\u2019s own choice.</p>
<div id="verdicts"></div>
<div id="vpreview" class="card hidden" role="region" aria-labelledby="vptitle" tabindex="-1"><h3 id="vptitle">Preview: the team rule this would save</h3><div id="vpbody"></div>
<p style="margin-top:14px"><button id="vpsave">Save this rule</button> <button class="quiet" id="vpcancel">Cancel</button> <span id="vpmsg" class="muted small" role="status"></span></p></div>
</section>

<section id="cloudbox" class="hidden">
<h2>Cloud provider usage</h2><p class="muted">Tokens and cost per provider and model, at list prices times your contract factor: for chargeback and for checking the bill.</p>
<div class="card"><table id="cloud"><thead><tr><th>Month</th><th>Provider</th><th>Model</th><th class="n">Tasks</th><th class="n">Input</th><th class="n">Output</th><th class="n">Cache read</th><th class="n">Cache write</th><th class="n">Cost</th></tr></thead><tbody></tbody></table></div>
</section>

<section id="rulesbox" class="hidden">
<h2>Team rules</h2><p class="muted">Care your team wants in certain folders, for example at least Opus on high effort in <code>payments/</code>, or a second opinion before every commit there. Members\u2019 ModelMancer Pro fetches these rules within six hours and hands them to ModelMancer. Folder rules and effort floors are minimums: they raise its choice where they apply and never lower it, and they add to any rules a repository sets in its own <code>.modelmancer.json</code>. Only the team\u2019s model per kind of work, further down, can choose a cheaper model. A member\u2019s own model or effort choice for a task and their plan\u2019s effort cap still come first. \u201CAt least Fable\u201D means Opus for members whose plan does not include Fable, so a rule never buys usage credits. Reviews before commit happen where ModelMancer is on, not in observe mode. ModelMancer 0.5.4 or later applies them, with ModelMancer Pro; members can see them for a repository with <code>/pro team</code>, and older versions say there that they only list them.</p>
<div class="card"><table id="rules"><thead><tr><th>Folder</th><th>Repository</th><th>Needs</th><th></th></tr></thead><tbody></tbody></table>
<div class="rulerow"><input id="rpath" placeholder="payments/ or src/billing/**" aria-label="Folder">
<select id="rrepo" aria-label="Repository"><option value="">All repositories</option></select>
<select id="rmodel" aria-label="At least this model"><option value="">Any model</option><option value="sonnet">At least Sonnet</option><option value="opus">At least Opus</option><option value="fable">At least Fable</option></select>
<select id="reffort" aria-label="At least this effort"><option value="">Any effort</option><option value="medium">At least medium</option><option value="high">At least high</option><option value="xhigh">At least xhigh</option><option value="max">Max</option></select>
<select id="rrisk" aria-label="Treat as"><option value="">Usual risk</option><option value="risky">Treat as risky</option><option value="critical">Treat as critical</option></select>
<label class="small"><input type="checkbox" id="rreview" style="width:auto"> Review before commit</label>
<button class="quiet" id="radd">Add rule</button></div>
<h3 style="margin-top:18px">Effort by kind of work</h3><p class="muted small">At least this effort for a kind of work in every repository, for example security work on xhigh.</p>
<table id="floors"><tbody></tbody></table>
<div class="rulerow"><select id="fkind" aria-label="Kind of work"></select><select id="feffort" aria-label="At least this effort"><option value="medium">At least medium</option><option value="high">At least high</option><option value="xhigh">At least xhigh</option><option value="max">Max</option></select><button class="quiet" id="fadd">Add</button></div>
<h3 style="margin-top:18px">The team\u2019s model per kind of work</h3><p class="muted small">Adopted from <b>New models</b> above. Where it applies, members\u2019 ModelMancer uses this model for that kind of work in place of its own choice, even a cheaper one. The rules above still raise it, on risky files it is never weaker than ModelMancer\u2019s own choice, a check that keeps failing steps up to a stronger model, and a member\u2019s own model choice for a task comes first. Never for security, debugging, architecture, analysis or coordinating agents. Off unless you turn it on; ModelMancer 0.3.0 and older keep their own choice and apply the other rules.</p>
<p><label class="small"><input type="checkbox" id="mon" style="width:auto"> Use the team\u2019s models</label></p>
<table id="tmodels"><tbody></tbody></table>
<p style="margin-top:14px"><button id="rsave">Save rules</button> <span id="rmsg" class="muted small" role="status"></span></p>
<p class="muted small" id="rmeta"></p></div>
</section>

<section id="managebox">
<h2>Manage</h2>
<div class="grid2">
<div class="card"><h3>Seats and billing</h3><p class="muted">Add or remove seats, change the payment method, download invoices. Sign in with the email you paid with. New seats are charged right away for the rest of the period.</p>
<p><a class="btn" id="billing" href="#" target="_blank" rel="noopener">Manage seats and billing</a></p>
<p class="small"><a href="/admin/plus">Budgets, audit log, single sign-on and provisioning</a></p></div>
<div class="card"><h3>Admins</h3><p class="muted">People who can sign in to this dashboard.</p>
<table id="admins"><tbody></tbody></table>
<p><input id="newadmin" type="email" placeholder="colleague@company.com"> <button id="add">Add admin</button></p><p id="adminmsg" class="muted small" role="status"></p></div>
</div>
<div class="card hidden" id="peoplecard"><h3>People</h3><p class="muted">Every computer that uses your team key, grouped by person where their ModelMancer knows the Claude account (as a code, never a name or email). Someone left? <b>Remove</b> stops their computers at their next check-in (within about a day; at most 14 days offline) and makes a new key at the same time: the old key no longer adds computers, and everyone else\u2019s computers keep working without doing anything. Give the new key to new members.</p>
<table id="team"><thead><tr><th>Person</th><th>Computers</th><th>Seat</th><th>Last seen</th><th></th></tr></thead><tbody></tbody></table>
<p><input id="rmemail" type="email" autocomplete="off" placeholder="leaver@company.com" aria-label="Email of the person to remove"> <button class="quiet" id="rmemailgo">Remove by email</button></p>
<p class="muted small">The email is only turned into the same one-way code their computer sent; it is not stored.</p>
<p><button class="quiet" id="newkey">Make a new key</button> <span id="keyline" class="muted small"></span></p>
<p id="keyshow" class="hidden">New key for new members, shown once: <code id="newkeyval"></code></p>
<p id="peoplemsg" class="muted small" role="status"></p>
<div id="removedbox" class="hidden"><h3>Removed</h3><p class="muted small">Removed by mistake? <b>Restore</b> lets that person activate again with the current key (the key you got when you removed them, or a newer one); the old key stays replaced. People your identity provider removed come back when you re-activate them there.</p>
<table id="removed"><thead><tr><th>Person</th><th>Computers</th><th>Removed</th><th>By</th><th></th></tr></thead><tbody></tbody></table></div></div>
<div class="card hidden" id="sharecard"><h3>Team totals for members</h3><p class="muted">Members can see the team\u2019s weekly totals next to their own in <code>/pro week</code>: only weeks in which 5 or more people worked, so nobody can work out a colleague\u2019s numbers.</p>
<p><label class="small"><input type="checkbox" id="sharetotals" style="width:auto"> Share team totals with members</label> <span id="sharemsg" class="muted small" role="status"></span></p></div>
<div class="card hidden" id="askcard"><h3>Community sharing</h3><p class="muted">ModelMancer can share anonymous weekly counts (no prompts, code, names or file paths) to tune its starting picks for everyone. Turn this on to ask your members to share them. Members are asked once, with your request named; each decides. Nobody's sharing is turned on for them, and nothing is sent until a member says yes. Members need a ModelMancer version that knows team requests; older versions are not asked.</p>
<p><label class="small"><input type="checkbox" id="asksharing" style="width:auto"> Ask members to share anonymous counts</label> <span id="askmsg" class="muted small" role="status"></span></p></div>
<div class="card"><h3>Alerts</h3><p class="muted">Get a message in Slack, Teams or any chat tool when a member keeps hitting limits, devices run out, or costs jump. Paste an incoming-webhook address (https://).</p>
<p><input id="hook" placeholder="https://hooks.slack.com/services/\u2026"></p>
<div id="factorbox" class="hidden"><p class="muted">Cloud contract prices (Enterprise): your contract\u2019s price factor per provider, from ${t} to ${e}. 1 or empty means list price. Members\u2019 <code>/pro cloud</code> uses them too.</p>
<p>${o.map(s=>`<label class="small">${s} <input id="f-${s}" type="number" min="${t}" max="${e}" step="0.01" placeholder="1" style="width:6em"></label>`).join(" ")}</p></div>
<p><button id="save">Save</button> <span id="saved" class="muted small"></span></p></div>
<div class="card"><h3>Your data</h3><p class="muted">Download your organisation\u2019s team rules, budgets, settings and weekly reports, free, whenever you like and for 30 days after your plan ends. Keys, tokens and other secrets are not included; the alert webhook shows its host only.</p>
<p><select id="xformat" aria-label="Export format"><option value="json">JSON</option><option value="csv">CSV</option></select> <button class="quiet" id="xgo">Export data (JSON / CSV)</button> <span id="xmsg" class="muted small" role="status"></span></p></div>
</section>
</main>
<div id="tip" role="status"></div>
<script>
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const money = n => (n < 0 ? '\u2212' : '') + '$' + (Math.abs(n) >= 1000 ? Math.round(Math.abs(n)).toLocaleString('en-US') : Math.abs(n).toFixed(2))
const pct = n => Math.round(n * 100) + '%'
const $ = id => document.getElementById(id)
const show = (id, on) => $(id).classList.toggle('hidden', !on)
const m = location.hash.match(/t=([A-Za-z0-9_-]+)/)
if (m) { sessionStorage.setItem('mm', m[1]); history.replaceState(null, '', location.pathname + location.search) }
const token = sessionStorage.getItem('mm')
const org = new URLSearchParams(location.search).get('org')
const FAM = [['Fable','--s1'],['Opus','--s2'],['Sonnet','--s3'],['Haiku','--s4'],['GPT','--s5'],['Other','--s6']]
const EFF = [['low','--e1'],['medium','--e2'],['high','--e3'],['xhigh','--e4'],['max','--e5']]
const KIND = { coding: 'Writing code', debugging: 'Debugging', review: 'Code review', security: 'Security', architecture: 'Architecture and design', planning: 'Planning', reasoning: 'Analysis', research: 'Research', writing: 'Writing and docs', search: 'Searching the code', exploration: 'Exploring the code', orchestration: 'Coordinating agents', ops: 'Operations', test: 'Tests', testing: 'Tests', refactor: 'Refactoring', chat: 'Questions', other: 'Other', 'small-edit': 'Small edits', read: 'Reading code', terminal: 'Terminal work', 'long-context': 'Long documents', business: 'Business and planning', finance: 'Finance', legal: 'Legal', apps: 'Steps in apps' }
const kindName = k => KIND[k] || (k.charAt(0).toUpperCase() + k.slice(1))
function rows(id, list, f, empty) { $(id).querySelector('tbody').innerHTML = list.length ? list.map(f).join('') : '<tr><td colspan="9" class="muted">' + (empty || 'Nothing yet.') + '</td></tr>' }
function legend(id, items) { $(id).innerHTML = items.map(([name, v]) => '<span><i style="background:var(' + v + ')"></i>' + esc(name) + '</span>').join('') }
function weekLabel(w) {
  const mt = /^(\\d{4})-W(\\d{2})$/.exec(w); if (!mt) return w
  const jan4 = new Date(Date.UTC(+mt[1], 0, 4)); const mon = new Date(jan4.getTime() - ((jan4.getUTCDay() + 6) % 7) * 864e5 + (+mt[2] - 1) * 7 * 864e5)
  return mon.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
}
function niceMax(v) { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); for (const s of [1, 2, 2.5, 5, 10]) if (s * p >= v) return s * p; return 10 * p }
const tickMoney = n => n >= 1000 ? '$' + (n / 1000).toFixed(n % 1000 ? 1 : 0) + 'K' : '$' + (n < 10 && n % 1 ? n.toFixed(1) : Math.round(n))

const tips = []
const tip = $('tip')
function showTip(i, x, y) {
  const t = tips[i]; if (!t) return
  tip.textContent = ''
  const h = document.createElement('div'); h.className = 'muted small'; h.textContent = t.title; tip.appendChild(h)
  for (const r of t.rows) {
    const d = document.createElement('div'); d.className = 'row'
    if (r.color) { const k = document.createElement('i'); k.style.background = 'var(' + r.color + ')'; d.appendChild(k) }
    const b = document.createElement('b'); b.textContent = r.value; d.appendChild(b)
    const s = document.createElement('span'); s.className = 'muted'; s.textContent = r.label; d.appendChild(s)
    tip.appendChild(d)
  }
  tip.style.display = 'block'
  const w = tip.offsetWidth, hh = tip.offsetHeight
  tip.style.left = Math.min(window.innerWidth - w - 8, x + 14) + 'px'; tip.style.top = Math.max(8, y - hh - 10) + 'px'
}
document.addEventListener('pointermove', e => { const h = e.target.closest && e.target.closest('[data-tip]'); if (h) showTip(+h.dataset.tip, e.clientX, e.clientY); else tip.style.display = 'none' })
document.addEventListener('focusin', e => { const h = e.target.closest && e.target.closest('[data-tip]'); if (h) { const r = h.getBoundingClientRect(); showTip(+h.dataset.tip, r.right, r.top) } else tip.style.display = 'none' })
document.addEventListener('focusout', () => { tip.style.display = 'none' })
function addTip(t) { tips.push(t); return tips.length - 1 }

function colPath(x, y, w, h, round) { const r = round ? Math.min(4, h, w / 2) : 0; return 'M' + x + ',' + (y + h) + 'V' + (y + r) + (r ? 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y : '') + 'H' + (x + w - r) + (r ? 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) : '') + 'V' + (y + h) + 'Z' }
function barPath(x, y, w, h) { const r = Math.min(4, w, h / 2); return 'M' + x + ',' + y + 'H' + (x + w - r) + 'Q' + (x + w) + ',' + y + ' ' + (x + w) + ',' + (y + r) + 'V' + (y + h - r) + 'Q' + (x + w) + ',' + (y + h) + ' ' + (x + w - r) + ',' + (y + h) + 'H' + x + 'Z' }

function weekly(weeks) {
  const used = FAM.filter(([f]) => weeks.some(w => w.usd[f] > 0))
  legend('weeklegend', used)
  const W = 900, H = 240, L = 52, B = 26, T = 10, plotH = H - B - T
  const max = niceMax(Math.max(...weeks.map(w => FAM.reduce((n, [f]) => n + w.usd[f], 0))))
  const band = (W - L) / Math.max(weeks.length, 1), bw = Math.min(24, band * 0.5)
  let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cost per week by model">'
  for (let i = 0; i <= 4; i++) { const v = max * i / 4, y = T + plotH - plotH * i / 4; s += '<line x1="' + L + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="var(--grid)" stroke-width="1"/><text x="' + (L - 8) + '" y="' + (y + 4) + '" text-anchor="end">' + tickMoney(v) + '</text>' }
  weeks.forEach((w, i) => {
    const cx = L + band * i + band / 2, x = cx - bw / 2
    let y = T + plotH
    const stack = used.filter(([f]) => w.usd[f] > 0)
    const total = stack.reduce((n, [f]) => n + w.usd[f], 0)
    const ti = addTip({ title: 'Week of ' + weekLabel(w.week) + ' \xB7 ' + w.tasks + ' tasks', rows: [{ value: money(total), label: 'total' }].concat(stack.slice().reverse().map(([f, c]) => ({ value: money(w.usd[f]), label: f, color: c }))) })
    stack.forEach(([f, c], j) => {
      const h = plotH * w.usd[f] / max, gap = j > 0 ? 2 : 0
      if (h - gap > 0.5) s += '<path d="' + colPath(x, y - h + 0, bw, Math.max(0.5, h - gap), j === stack.length - 1) + '" fill="var(' + c + ')"/>'
      y -= h
    })
    s += '<text x="' + cx + '" y="' + (y - 6) + '" text-anchor="middle" style="fill:var(--fg)">' + money(total) + '</text>'
    s += '<text x="' + cx + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(weekLabel(w.week)) + '</text>'
    s += '<rect class="hit" tabindex="0" data-tip="' + ti + '" x="' + (L + band * i) + '" y="' + T + '" width="' + band + '" height="' + plotH + '" fill="transparent" aria-label="Week of ' + esc(weekLabel(w.week)) + ': ' + money(total) + '"/>'
  })
  $('weekly').innerHTML = s + '</svg>'
  $('weektable').querySelector('thead').innerHTML = '<tr><th>Week of</th>' + used.map(([f]) => '<th class="n">' + f + '</th>').join('') + '<th class="n">Total</th><th class="n">Tasks</th></tr>'
  rows('weektable', weeks, w => '<tr><td>' + esc(weekLabel(w.week)) + '</td>' + used.map(([f]) => '<td class="n">' + money(w.usd[f]) + '</td>').join('') + '<td class="n">' + money(FAM.reduce((n, [f]) => n + w.usd[f], 0)) + '</td><td class="n">' + w.tasks + '</td></tr>')
}

function segmented(id, legendId, parts, total, label) {
  const dark = new Set(['--s4', '--e1'])
  $(id).innerHTML = parts.filter(p => p.n > 0).map(p => {
    const share = p.n / total, ti = addTip({ title: label(p.name), rows: [{ value: pct(share), label: p.n + ' tasks', color: p.color }] })
    return '<div class="hit' + (dark.has(p.color) ? ' dark' : '') + '" tabindex="0" data-tip="' + ti + '" style="flex:' + p.n + ' 1 0;background:var(' + p.color + ')" aria-label="' + esc(label(p.name)) + ': ' + pct(share) + '">' + (share >= 0.09 ? pct(share) : '') + '</div>'
  }).join('')
  legend(legendId, parts.filter(p => p.n > 0).map(p => [label(p.name), p.color]))
}

function kinds(list) {
  const top = list.slice(0, 10)
  const W = 900, rowH = 30, L = 190, R = 70, H = top.length * rowH + 4
  const max = Math.max(...top.map(k => k.usd), 0.01)
  let s = '<svg class="chart" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Cost by kind of work">'
  top.forEach((k, i) => {
    const y = i * rowH + 4, w = Math.max(2, (W - L - R) * k.usd / max), bh = 18
    const ti = addTip({ title: kindName(k.kind), rows: [{ value: money(k.usd), label: 'cost' }, { value: String(k.tasks), label: 'tasks' }, { value: k.goodRate == null ? 'not judged' : pct(k.goodRate), label: 'went well' }, { value: String(k.escalated), label: 'needed a stronger model' }] })
    s += '<text x="' + (L - 10) + '" y="' + (y + 13) + '" text-anchor="end" style="fill:var(--fg)">' + esc(kindName(k.kind)) + '</text>'
    s += '<path d="' + barPath(L, y + (rowH - bh) / 2 - 4, w, bh) + '" fill="var(--s1)"/>'
    s += '<text x="' + (L + w + 8) + '" y="' + (y + 13) + '">' + money(k.usd) + '</text>'
    s += '<rect class="hit" tabindex="0" data-tip="' + ti + '" x="0" y="' + (y - 4) + '" width="' + W + '" height="' + rowH + '" fill="transparent" aria-label="' + esc(kindName(k.kind)) + ': ' + money(k.usd) + '"/>'
  })
  $('kinds').innerHTML = s + '</svg>' + (list.length > 10 ? '<p class="muted small">Top 10 of ' + list.length + '; the table lists all.</p>' : '')
  rows('kindtable', list, k => '<tr><td>' + esc(kindName(k.kind)) + '</td><td class="n">' + k.tasks + '</td><td class="n">' + money(k.usd) + '</td><td class="n">' + (k.goodRate == null ? '\u2013' : pct(k.goodRate)) + '</td><td class="n">' + k.escalated + '</td></tr>')
}

const PAID = [['plan', 'Included in plans', '--s1'], ['credits', 'Usage credits', '--s2'], ['api', 'API and cloud', '--s3'], ['unknown', 'Not reported', '--s6']]
function paid(o) {
  const p = o.paid, total = o.totals.tasks
  const usdTotal = PAID.reduce((n, [k]) => n + p[k].usd, 0) || 1
  const dark = new Set(['--s4'])
  $('paidseg').innerHTML = PAID.filter(([k]) => p[k].usd > 0).map(([k, name, c]) => {
    const share = p[k].usd / usdTotal, ti = addTip({ title: name, rows: [{ value: money(p[k].usd), label: 'at API prices', color: c }, { value: String(p[k].tasks), label: 'tasks' }, { value: pct(share), label: 'of the total' }] })
    return '<div class="hit" tabindex="0" data-tip="' + ti + '" style="flex:' + p[k].usd + ' 1 0;background:var(' + c + ')" aria-label="' + esc(name) + ': ' + money(p[k].usd) + '">' + (share >= 0.09 ? money(p[k].usd) : '') + '</div>'
  }).join('')
  legend('paidlegend', PAID.filter(([k]) => p[k].usd > 0).map(([, name, c]) => [name, c]))
  const out = p.credits.usd + p.api.usd
  $('paidnote').textContent = 'Paid on top of seats: ' + money(out) + ' (' + money(p.credits.usd) + ' usage credits, ' + money(p.api.usd) + ' API and cloud).' + (o.paidEstimated ? ' ' + o.paidEstimated + ' tasks came from an older version and are estimated from the members\u2019 plans and weekly limits.' : '') + (p.unknown.tasks ? ' ' + p.unknown.tasks + ' tasks came from an older version that did not report how they were paid, and could not be estimated.' : '')
  rows('paidtable', PAID.filter(([k]) => p[k].tasks > 0), ([k, name]) => '<tr><td>' + esc(name) + '</td><td class="n">' + p[k].tasks + '</td><td class="n">' + money(p[k].usd) + '</td><td class="n">' + pct(p[k].usd / usdTotal) + '</td></tr>')
}

const CO = { 'Anthropic (Claude)': '--s1', 'OpenAI': '--s5', 'Google': '--s3', 'Not reported': '--s6' }
function companies(o) {
  const list = o.companies || [], total = list.reduce((n, c) => n + c.usd, 0) || 1
  const color = c => CO[c] || '--s4'
  $('coseg').innerHTML = list.filter(c => c.usd > 0).map(c => {
    const share = c.usd / total, ti = addTip({ title: c.company, rows: [{ value: money(c.usd), label: 'at API prices', color: color(c.company) }, { value: String(c.tasks), label: 'tasks' }, { value: pct(share), label: 'of the total' }] })
    return '<div class="hit" tabindex="0" data-tip="' + ti + '" style="flex:' + c.usd + ' 1 0;background:var(' + color(c.company) + ')" aria-label="' + esc(c.company) + ': ' + money(c.usd) + '">' + (share >= 0.09 ? money(c.usd) : '') + '</div>'
  }).join('')
  legend('colegend', list.filter(c => c.usd > 0).map(c => [c.company, color(c.company)]))
  const lines = []
  for (const c of list) c.via.forEach((v, i) => lines.push({ c, v, first: i === 0 }))
  rows('cotable', lines, ({ c, v, first }) => '<tr><td>' + (first ? esc(c.company) : '') + '</td><td>' + esc(v.via) + '</td><td class="n">' + v.tasks + '</td><td class="n">' + money(v.usd) + '</td><td class="n">' + (first && c.goodRate !== null ? pct(c.goodRate) : '') + '</td></tr>')
}

function tiles(r) {
  const t = r.overview.totals, d = r.devices, p = r.overview.paid
  const saved = t.withBaseline ? money(t.saved) : '\u2013'
  const savedNote = t.withBaseline ? (t.saved >= 0 ? 'vs each member\u2019s own model and effort' : 'more care on hard tasks than your default') : 'counted from the next weekly upload'
  const unlabelled = p.unknown.tasks === t.tasks
  const paidTile = unlabelled ? ['Spent at API prices', money(t.usd), t.tasks + ' tasks; how they were paid shows from the next plugin update'] : null
  const own = r.personal, peak = own && r.limits && r.limits.length ? r.limits[r.limits.length - 1].peak : null
  const list = own ? [
    paidTile || ['Paid on top of your plan', money(p.credits.usd + p.api.usd), money(p.plan.usd) + ' more was included in your plan (at API prices)'],
    ['Saved by ModelMancer', saved, t.withBaseline ? (t.saved >= 0 ? 'vs your own model and effort' : 'more care on hard tasks than your default') : 'no comparison yet'],
    ['Tasks that went well', t.goodRate == null ? '\u2013' : pct(t.goodRate), t.judged ? 'of ' + t.judged + ' with a known outcome' : 'no outcomes yet'],
    ['Weekly limit this week', peak == null ? '\u2013' : Math.round(peak) + '%', peak == null ? 'needs a Claude subscription' : (r.limits.filter(l => l.peak >= 99.5).length + ' of the last ' + (r.limits.length === 1 ? 'week' : r.limits.length + ' weeks') + ' at the limit')],
  ] : [
    paidTile || ['Paid on top of seats', money(p.credits.usd + p.api.usd), money(p.plan.usd) + ' more was included in plans (at API prices)'],
    ['Saved by ModelMancer', saved, savedNote],
    ['Tasks that went well', t.goodRate == null ? '\u2013' : pct(t.goodRate), t.judged ? 'of ' + t.judged + ' with a known outcome' : 'no outcomes yet'],
    ['Devices active', d ? d.active + ' of ' + d.limit : '\u2013', d ? d.seats + ' seats, 2 devices each' : ''],
  ]
  $('tiles').innerHTML = list.map(([k, v, n]) => '<div class="tile"><span class="k">' + esc(k) + '</span><span class="v">' + esc(v) + '</span><span class="muted small">' + esc(n) + '</span></div>').join('')
}

const ADVICE = { keep: 'Fits', upgrade: 'Needs a bigger seat', downgrade: 'Could use a smaller seat' }
const SEAT = { 'pro': 'Pro', 'max-5x': 'Max', 'max-20x': 'Ultra', 'ultra': 'Ultra', 'team-standard': 'Team Standard', 'team-premium': 'Team Premium', 'api': 'API or cloud', 'unknown': 'Not detected' }

function signedOut(text) {
  $('sub').textContent = text
  show('main', false); show('login', true)
  if (org) { $('ssolink').href = '/sso/start?org=' + encodeURIComponent(org); show('sso', true) }
}
$('send').addEventListener('click', async () => {
  const email = $('email').value.trim(), out = $('sent')
  if (!email) { out.textContent = 'Enter your email address.'; return }
  const res = await fetch('/v1/team/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email }) })
  const j = await res.json().catch(() => ({}))
  out.textContent = res.ok ? 'If ' + email + ' is an admin, a sign-in link is on its way. Check your inbox.' : res.status === 429 ? 'Too many tries. Wait a minute and try again.' : (j.error || 'Could not send the link.')
})
let lastYou = ''
const PROVIDERS = ${JSON.stringify(o)}
let enterprise = false
function admins(a) {
  rows('admins', a.list, e => '<tr><td>' + esc(e) + (e === a.you ? ' <span class="muted">(you)</span>' : '') + '</td><td class="n">' + (a.list.length > 1 ? '<button class="quiet rm" data-email="' + esc(e) + '">Remove</button>' : '') + '</td></tr>')
}
async function changeAdmins(body) {
  const res = await fetch('/v1/team/admins', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify(body) })
  const j = await res.json().catch(() => ({}))
  $('adminmsg').textContent = res.ok ? (body.add ? 'Added. We emailed them where to sign in.' : 'Removed.') : (j.error || 'Could not change admins.')
  if (res.ok) { $('newadmin').value = ''; admins({ list: j.admins, you: lastYou }) }
}
$('add').addEventListener('click', () => { const e = $('newadmin').value.trim(); if (e) changeAdmins({ add: e }) })
$('admins').addEventListener('click', ev => { const b = ev.target.closest('.rm'); if (b && confirm('Remove ' + b.dataset.email + ' as an admin?')) changeAdmins({ remove: b.dataset.email }) })

async function load() {
  const embedded = document.getElementById('data')
  if (embedded) { render(JSON.parse(embedded.textContent)); return }
  if (!token) { signedOut('Sign in to see how your team uses Claude Code with ModelMancer.'); return }
  const res = await fetch('/v1/team/report', { headers: { authorization: 'Bearer ' + token } })
  if (res.status === 401) { const j = await res.json().catch(() => ({})); sessionStorage.removeItem('mm'); signedOut(j.sso ? 'Your organization signs in with single sign-on only.' : 'Your sign-in link has expired. Enter your email for a new one.'); if (j.sso) { $('ssolink').href = j.sso; show('sso', true) } return }
  if (!res.ok) { $('sub').textContent = 'The dashboard could not load its numbers (error ' + res.status + '). Reload the page in a minute; if it keeps happening, email hello@modelmancer.dev.'; return }
  render(await res.json())
}

function render(r) {
  tips.length = 0
  show('login', false); show('main', true)
  if (r.personal) {
    $('title').textContent = 'ModelMancer Pro: your usage'
    document.title = 'ModelMancer Pro: your usage'
    show('managebox', false); show('limitsbox', (r.limits || []).length > 0)
    show('diffnote', false)
    $('empty').innerHTML = '<h3>No tasks in the last 31 days</h3><p class="muted">ModelMancer writes a receipt for each finished task in Claude Code, and for tasks other tools run through the ModelMancer proxy. Work a little and run <code>/pro report</code> again.</p>'
    rows('limits', r.limits || [], l => '<tr><td>' + esc(weekLabel(l.week)) + '</td><td><div style="display:flex;align-items:center;gap:8px"><div class="meter" style="flex:1"><b class="' + (l.peak >= 90 ? 'hot' : '') + '" style="width:' + Math.max(0, Math.min(100, l.peak)) + '%"></b></div><span class="small">' + Math.round(l.peak) + '%</span></div></td><td class="n">' + money(l.usd) + '</td></tr>')
  }
  $('sub').textContent = r.personal ? 'How your own Claude Code work went in the last 31 days, on this computer: what it cost, what ModelMancer\u2019s choices saved you, and how close you came to your limits. Made from this computer\u2019s receipts; nothing was uploaded to build it. Made ' + new Date(r.made).toLocaleString() + '.' : 'How your team\u2019s Claude Code work went in the last 31 days: what it cost, what ModelMancer\u2019s model and effort choices saved, and where tasks struggle. Only numbers are collected, never prompts, code or file names.'
  const o = r.overview, has = o.totals.tasks > 0
  tiles(r)
  show('empty', !has); show('charts', has); show('diffbox', has && r.difficulty.length > 0); show('simbox', has)
  if (r.devices) $('devicesline').textContent = r.devices.active + ' of ' + r.devices.limit + ' devices are active on your license.'
  if (has) {
    paid(o)
    companies(o)
    weekly(o.weeks)
    const mt = o.totals.tasks
    segmented('modelseg', 'modellegend', FAM.map(([f, c]) => ({ name: f, color: c, n: (o.models.find(x => x.family === f) || { tasks: 0 }).tasks })), mt, n => n)
    rows('modeltable', o.models, x => '<tr><td>' + esc(x.family) + '</td><td class="n">' + x.tasks + '</td><td class="n">' + pct(x.tasks / mt) + '</td><td class="n">' + money(x.usd) + '</td></tr>')
    segmented('effortseg', 'effortlegend', EFF.map(([e, c]) => ({ name: e, color: c, n: (o.efforts.find(x => x.effort === e) || { tasks: 0 }).tasks })), mt, n => n.charAt(0).toUpperCase() + n.slice(1))
    rows('efforttable', o.efforts, x => '<tr><td>' + esc(x.effort) + '</td><td class="n">' + x.tasks + '</td><td class="n">' + pct(x.tasks / mt) + '</td></tr>')
    kinds(o.kinds)
  }
  show('seatsbox', r.seats.length > 0)
  rows('seats', r.seats, s => {
    const peak = Math.max(0, Math.min(100, Number(s.peak ?? s.weeklyPeak ?? 0)))
    return '<tr><td><code>' + esc(String(s.member).slice(0, 6)) + '</code></td><td>' + esc(SEAT[s.current] || s.current) + '</td><td>' + (s.peak != null || s.weeklyPeak != null ? '<div style="display:flex;align-items:center;gap:8px"><div class="meter" style="flex:1"><b class="' + (peak >= 90 ? 'hot' : '') + '" style="width:' + peak + '%"></b></div><span class="small">' + Math.round(peak) + '%</span></div>' : '<span class="muted small">' + esc(s.why) + '</span>') + '</td><td class="' + (s.advice === 'upgrade' ? 'status-up' : s.advice === 'downgrade' ? 'status-down' : '') + '">' + esc((ADVICE[s.advice] || s.advice) + (s.to ? ': ' + (SEAT[s.to] || s.to) : '')) + (!s.monthlyDelta ? '' : ' <span class="muted small">(' + (s.monthlyDelta > 0 ? '+' : '') + money(s.monthlyDelta) + '/month)</span>') + '<div class="muted small">' + esc(s.why) + '</div></td></tr>'
  })
  rows('difficulty', r.difficulty, d => '<tr><td>' + (d.name ? esc(d.name) : '<code>' + esc(String(d.area).slice(0, 6)) + '</code>') + '</td><td class="n">' + d.tasks + '</td><td class="n">' + pct(d.escalationRate) + '</td><td class="n">' + pct(d.badRate) + '</td><td class="n">' + money(d.usdPerTask) + '</td><td><div style="display:flex;align-items:center;gap:8px"><div class="meter" style="flex:1"><b class="' + (d.score >= 60 ? 'hot' : '') + '" style="width:' + d.score + '%"></b></div><span class="small">' + d.score + '</span></div></td></tr>')
  rows('sim', [['Never go above high effort', r.simulations.capHigh], ['Don\u2019t use Fable', r.simulations.noFable]], ([k, s]) => '<tr><td>' + esc(k) + '</td><td class="n">' + s.affected + ' of ' + s.tasks + '</td><td class="n">' + money(s.usdBefore) + '</td><td class="n">' + money(s.usdAfter) + '</td><td class="small">' + esc(s.note) + '</td></tr>')
  const declared = (r.clients || []).filter(c => c.client !== 'Unassigned')
  show('clientbox', declared.length > 0)
  rows('clients', r.clients || [], c => '<tr><td>' + esc(c.client) + '</td><td>' + esc(c.project) + '</td><td class="n">' + c.tasks + '</td><td class="n">' + money(c.usd) + '</td><td class="n">' + pct(c.share) + '</td></tr>')
  const cands = (r.impact && r.impact.candidates) || []
  show('impactbox', cands.length > 0)
  rows('impact', cands, c => '<tr><td>' + esc(c.model) + '</td><td>' + esc(c.switchable.map(kindName).join(', ') || '\u2013') + '</td><td class="n">' + (c.switchable.length ? c.savingsPct + '%' : '\u2013') + '</td><td class="small">' + esc(c.text) + '</td></tr>')
  enterprise = r.plan === 'enterprise'
  show('cloudbox', !!(r.cloud && r.cloud.length)); show('factorbox', enterprise)
  if (r.cloud) {
    const k = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n)
    rows('cloud', r.cloud, l => '<tr><td>' + esc(l.month) + '</td><td>' + esc(l.provider) + '</td><td>' + esc(l.model) + '</td><td class="n">' + l.tasks + '</td><td class="n">' + k(l.tokens.input) + '</td><td class="n">' + k(l.tokens.output) + '</td><td class="n">' + k(l.tokens.cacheRead) + '</td><td class="n">' + k(l.tokens.cacheWrite) + '</td><td class="n">' + money(l.billed) + '</td></tr>')
  }
  $('hook').placeholder = r.settings && r.settings.webhook ? 'Set: ' + r.settings.webhook + ' (leave empty to keep, type off to remove)' : 'https://hooks.slack.com/services/\u2026'
  if (r.billingUrl) $('billing').href = r.billingUrl
  if (r.admins) { lastYou = r.admins.you; admins(r.admins) }
  $('sharetotals').checked = !!(r.settings && r.settings.shareTotals)
  show('sharecard', !!r.admins && !r.personal)
  $('asksharing').checked = !!(r.settings && r.settings.askSharing)
  show('askcard', !!r.admins && !r.personal)
  if (r.admins && !r.personal) peopleLoad()
  const factors = (r.settings && r.settings.factors) || {}
  for (const p of PROVIDERS) $('f-' + p).value = factors[p] == null ? '' : String(factors[p])
  show('outcomebox', has && !!r.outcomes && r.outcomes.length > 0)
  if (r.outcomes) outcomes(r.outcomes)
  show('peoplebox', !!r.people)
  if (r.people) peopleView(r.people)
  show('weeklybox', !!r.weekly && r.weekly.weeks.length > 0)
  if (r.weekly) weeklyView(r.weekly)
  show('rulesbox', !!r.policy)
  if (r.policy) rulesSetup(r)
  verdictData = r.verdicts || null
  show('verdictbox', !!r.policy && !!verdictData && verdictData.candidates.length > 0)
  if (r.policy && verdictData) verdictView()
}
const repoLabel = (code, name) => name ? esc(name) : '<code>' + esc(String(code).slice(0, 6)) + '</code>'
const rateText = r => r == null ? '\u2013' : pct(r)
function outcomeBar(o) {
  const n = o.good + o.bad + o.unknown
  if (!n) return ''
  const part = (v, c) => v ? '<i style="width:' + (100 * v / n) + '%;background:var(' + c + ')"></i>' : ''
  const ti = addTip({ title: o.tasks + ' tasks', rows: [{ value: String(o.good), label: 'went well', color: '--good' }, { value: String(o.bad), label: 'went wrong' + (o.later ? ' (' + o.later + ' later)' : ''), color: '--warn' }, { value: String(o.unknown), label: 'not judged', color: '--s6' }] })
  return '<div class="bar3 hit" tabindex="0" data-tip="' + ti + '" aria-label="' + o.good + ' went well, ' + o.bad + ' went wrong, ' + o.unknown + ' not judged">' + part(o.good, '--good') + part(o.bad, '--warn') + part(o.unknown, '--s6') + '</div>'
}
function outcomes(list) {
  const weeks = [...new Set(list.map(o => o.week))].sort().slice(-4)
  const by = new Map()
  for (const o of list) if (weeks.includes(o.week)) { if (!by.has(o.repo)) by.set(o.repo, []); by.get(o.repo).push(o) }
  const cost = xs => xs.reduce((n, o) => n + o.usd, 0)
  const groups = [...by.values()].sort((a, b) => cost(b) - cost(a))
  const body = groups.map(xs => xs.sort((a, b) => b.week.localeCompare(a.week)).map((o, i) => '<tr' + (i === 0 ? ' class="sep"' : '') + '><td>' + (i === 0 ? repoLabel(o.repo, o.name) : '') + '</td><td>' + esc(weekLabel(o.week)) + '</td><td class="n">' + o.tasks + '</td><td>' + outcomeBar(o) + '</td><td class="n">' + o.good + '</td><td class="n">' + o.bad + '</td><td class="n">' + (o.later || '') + '</td><td class="n">' + o.unknown + '</td><td class="n">' + money(o.usd) + '</td></tr>').join('')).join('')
  $('outcomes').querySelector('tbody').innerHTML = body || '<tr><td colspan="9" class="muted">Nothing yet.</td></tr>'
}
function peopleView(list) {
  rows('people', list, p => {
    const peak = p.peak == null ? null : Math.max(0, Math.min(100, p.peak))
    const saved = p.baselineUsd > 0 ? money(p.baselineUsd - p.spentWithBaseline) : '\u2013'
    return '<tr><td><code>' + esc(String(p.member).slice(0, 6)) + '</code></td><td>' + esc(SEAT[p.seat] || p.seat) + '</td><td>' + (peak == null ? '<span class="muted small">no limit readings</span>' : '<div style="display:flex;align-items:center;gap:8px"><div class="meter" style="flex:1"><b class="' + (peak >= 90 ? 'hot' : '') + '" style="width:' + peak + '%"></b></div><span class="small">' + Math.round(peak) + '%</span></div>') + '</td><td class="n">' + p.tasks + '</td><td class="n">' + money(p.usd) + '</td><td class="n">' + saved + '</td><td class="n">' + rateText(p.goodRate) + '</td><td class="n">' + (p.later || '') + '</td><td>' + esc(p.family || '\u2013') + '</td></tr>'
  }, 'No member has chosen to be shown individually. Everyone appears only in the Seats table; their cost and outcomes count only in the team\u2019s totals.')
}
function weeklyView(w) {
  const list = (w.weeks || []).slice().reverse()
  rows('weeklytotals', list, x => '<tr><td>' + esc(weekLabel(x.week)) + '</td><td class="n">' + x.tasks + '</td><td class="n">' + money(x.usd) + '</td><td class="n">' + (x.withBaseline ? money(x.baselineUsd) + ' <span class="muted small">(' + x.withBaseline + ' tasks)</span>' : '\u2013') + '</td><td class="n">' + (x.withBaseline ? money(x.saved) : '\u2013') + '</td><td class="n">' + rateText(x.goodRate) + '</td><td class="n">' + (x.later || '') + '</td><td class="n">' + x.members + '</td></tr>')
  const t = w.trend, parts = []
  if (t && t.usdChange != null) parts.push('cost ' + (t.usdChange >= 0 ? 'up ' : 'down ') + pct(Math.abs(t.usdChange)))
  if (t && t.goodRateChange != null) parts.push('tasks that went well ' + (t.goodRateChange >= 0 ? 'up ' : 'down ') + Math.round(Math.abs(t.goodRateChange) * 100) + ' points')
  $('trend').textContent = parts.length ? 'Week of ' + weekLabel(t.week) + ' against the week before: ' + parts.join(', ') + '.' : ''
}

let policy = { version: 1, rules: [], effortFloor: {} }, policyVersion = 0, repoNames = {}
let savedPolicy = { version: 1, rules: [], effortFloor: {} }
const clone = x => JSON.parse(JSON.stringify(x))
const dirty = () => JSON.stringify(policy) !== JSON.stringify(savedPolicy)
const MAKER = { anthropic: 'Anthropic (Claude)', openai: 'OpenAI', google: 'Google', xai: 'xAI', mistral: 'Mistral', deepseek: 'DeepSeek', qwen: 'Qwen' }
const MODEL = { haiku: 'Haiku', sonnet: 'Sonnet', opus: 'Opus', fable: 'Fable' }
const CATS = ['coding', 'small-edit', 'debugging', 'review', 'security', 'architecture', 'reasoning', 'research', 'writing', 'read', 'orchestration', 'terminal', 'long-context', 'business', 'finance', 'legal', 'apps']
function needs(r) {
  const out = []
  if (r.model || r.effort) out.push('at least ' + [r.model ? MODEL[r.model] : '', r.effort ? (r.model ? r.effort : r.effort + ' effort') : ''].filter(Boolean).join(' '))
  if (r.risk) out.push('treated as ' + r.risk)
  if (r.review) out.push('review before commit')
  return out.join(', ')
}
function rulesView() {
  rows('rules', policy.rules.map((r, i) => [r, i]), ([r, i]) => '<tr><td><code>' + esc(r.path) + '</code></td><td>' + (r.repo ? repoLabel(r.repo, repoNames[r.repo]) : 'All') + '</td><td>' + esc(needs(r)) + '</td><td class="n"><button class="quiet rrm" data-i="' + i + '">Remove</button></td></tr>', 'No team rules yet.')
  const floors = Object.entries(policy.effortFloor)
  rows('floors', floors, ([k, e]) => '<tr><td>' + esc(kindName(k)) + '</td><td>at least ' + esc(e) + '</td><td class="n"><button class="quiet frm" data-k="' + esc(k) + '">Remove</button></td></tr>', 'None.')
  const picks = []
  for (const [k, byMaker] of Object.entries(policy.modelFor || {})) for (const [mk, id] of Object.entries(byMaker || {})) picks.push([k, mk, id])
  $('mon').checked = policy.modelsOn === true
  rows('tmodels', picks, ([k, mk, id]) => '<tr><td>' + esc(kindName(k)) + '</td><td><code>' + esc(id) + '</code>' + (mk === 'anthropic' ? '' : ' <span class="muted small">(in tools that run ' + esc(MAKER[mk] || mk) + ' models)</span>') + (policy.modelsOn ? '' : ' <span class="muted small">(off)</span>') + '</td><td class="n"><button class="quiet mrm" data-k="' + esc(k) + '" data-m="' + esc(mk) + '">Remove</button></td></tr>', 'None. Adopt one from New models above.')
}
function rulesSetup(r) {
  policy = clone(r.policy.rules); savedPolicy = clone(r.policy.rules); policyVersion = r.policy.version
  repoNames = {}
  for (const x of r.repos || []) repoNames[x.repo] = x.name
  $('rrepo').innerHTML = '<option value="">All repositories</option>' + (r.repos || []).map(x => '<option value="' + esc(x.repo) + '">' + esc(x.name || x.repo.slice(0, 6)) + '</option>').join('')
  $('fkind').innerHTML = CATS.map(c => '<option value="' + c + '">' + esc(kindName(c)) + '</option>').join('')
  $('rmeta').textContent = r.policy.updatedAt ? 'Version ' + r.policy.version + ', saved ' + new Date(r.policy.updatedAt).toLocaleString() + (r.policy.updatedBy ? ' by ' + r.policy.updatedBy : '') + '.' : ''
  rulesView()
}
$('radd').addEventListener('click', () => {
  const r = { path: $('rpath').value.trim() }
  if ($('rrepo').value) r.repo = $('rrepo').value
  if ($('rmodel').value) r.model = $('rmodel').value
  if ($('reffort').value) r.effort = $('reffort').value
  if ($('rrisk').value) r.risk = $('rrisk').value
  if ($('rreview').checked) r.review = 'always'
  if (!r.path) { $('rmsg').textContent = 'Enter a folder, for example payments/.'; return }
  if (!r.model && !r.effort && !r.risk && !r.review) { $('rmsg').textContent = 'Choose what the folder needs: a model, an effort, a risk or review before commit.'; return }
  policy.rules.push(r); $('rpath').value = ''; $('rmodel').value = ''; $('reffort').value = ''; $('rrisk').value = ''; $('rreview').checked = false
  $('rmsg').textContent = 'Added. Save to apply.'; rulesView()
})
$('rules').addEventListener('click', ev => { const b = ev.target.closest('.rrm'); if (b) { policy.rules.splice(+b.dataset.i, 1); $('rmsg').textContent = 'Removed. Save to apply.'; rulesView() } })
$('fadd').addEventListener('click', () => { policy.effortFloor[$('fkind').value] = $('feffort').value; $('rmsg').textContent = 'Added. Save to apply.'; rulesView() })
$('floors').addEventListener('click', ev => { const b = ev.target.closest('.frm'); if (b) { delete policy.effortFloor[b.dataset.k]; $('rmsg').textContent = 'Removed. Save to apply.'; rulesView() } })
$('tmodels').addEventListener('click', ev => {
  const b = ev.target.closest('.mrm'); if (!b || !policy.modelFor || !policy.modelFor[b.dataset.k]) return
  delete policy.modelFor[b.dataset.k][b.dataset.m]
  if (!Object.keys(policy.modelFor[b.dataset.k]).length) delete policy.modelFor[b.dataset.k]
  if (!Object.keys(policy.modelFor).length) delete policy.modelFor
  $('rmsg').textContent = 'Removed. Save to apply.'; rulesView()
})
$('mon').addEventListener('change', () => { if ($('mon').checked) policy.modelsOn = true; else delete policy.modelsOn; $('rmsg').textContent = ($('mon').checked ? 'Turned on.' : 'Turned off.') + ' Save to apply.'; rulesView() })

let verdictData = null, adopting = null
const ACTION = { switch: ['Switch', 'status-down'], keep: ['Keep', ''], 'no-data': ['No verdict yet', 'muted'] }
const SURE = { high: 'High', medium: 'Medium', none: '\u2013' }
function inForce(d) { return savedPolicy.modelsOn === true && !!savedPolicy.modelFor && !!savedPolicy.modelFor[d.category] && savedPolicy.modelFor[d.category][d.maker] === d.model }
function verdictView() {
  $('vcurrent').innerHTML = '<code>' + esc(verdictData.current) + '</code>'
  $('verdicts').innerHTML = verdictData.candidates.map((c, i) => {
    const v = c.verdict, drafted = new Set(c.draft.map(d => d.category))
    const body = v.kinds.map(k => {
      const [label, cls] = ACTION[k.action] || [k.action, '']
      const floor = k.action === 'switch' && !drafted.has(k.category)
      const what = k.action === 'keep' ? 'Keep ' + v.oldModel : floor ? 'Better, but keeps ModelMancer\u2019s own choice (a safety floor)' : label
      return '<tr><td>' + esc(kindName(k.category)) + '</td><td class="' + (floor ? '' : cls) + '">' + esc(what) + '<div class="muted small">' + esc(k.why) + '</div></td><td>' + esc(SURE[k.confidence] || k.confidence) + '</td><td class="small">' + k.sources.map(s => esc(s.text)).join('<br>') + '</td></tr>'
    }).join('')
    const open = c.draft.filter(d => !inForce(d))
    const action = !c.draft.length ? '' : !open.length ? '<p class="muted small">In force: the team\u2019s model for ' + esc(c.draft.map(d => kindName(d.category)).join(', ')) + '.</p>' : '<p><button class="vadopt" data-i="' + i + '">Use ' + esc(v.newModel) + ' for ' + esc(open.map(d => kindName(d.category)).join(', ')) + '\u2026</button> <span class="muted small">shows the rule first</span></p>'
    return '<div class="card"><h3><code>' + esc(v.newModel) + '</code> <span class="muted small">compared with ' + esc(v.oldModel) + '</span></h3><p class="small">' + esc(verdictSummary(v, drafted)) + '</p><table><thead><tr><th>Kind of work</th><th style="width:28%">Verdict</th><th>How sure</th><th>Evidence</th></tr></thead><tbody>' + (body || '<tr><td colspan="4" class="muted">No evidence yet.</td></tr>') + '</tbody></table>' + action + '</div>'
  }).join('')
}
function verdictSummary(v, drafted) {
  const names = ks => ks.map(k => kindName(k.category)).join(', ')
  const move = v.kinds.filter(k => k.action === 'switch' && drafted.has(k.category))
  const floor = v.kinds.filter(k => k.action === 'switch' && !drafted.has(k.category))
  const keep = v.kinds.filter(k => k.action === 'keep'), open = v.kinds.filter(k => k.action === 'no-data')
  const parts = []
  if (move.length) parts.push('Move ' + names(move) + ' to ' + v.newModel + '.')
  if (floor.length) parts.push(names(floor) + ': better on it too, but ' + (floor.length === 1 ? 'it keeps' : 'they keep') + ' ModelMancer\u2019s own choice (a safety floor).')
  if (keep.length) parts.push('Keep ' + v.oldModel + ' for ' + names(keep) + '.')
  if (open.length) parts.push('No verdict yet for ' + names(open) + '.')
  return parts.join(' ') || 'No evidence on ' + v.newModel + ' yet.'
}
function adoptedPolicy(drafts) {
  const next = clone(savedPolicy)
  next.modelFor = next.modelFor || {}
  for (const d of drafts) next.modelFor[d.category] = Object.assign({}, next.modelFor[d.category] || {}, { [d.maker]: d.model })
  next.modelsOn = true
  return next
}
$('verdicts').addEventListener('click', ev => {
  const b = ev.target.closest('.vadopt'); if (!b) return
  const c = verdictData.candidates[+b.dataset.i]; if (!c) return
  const drafts = c.draft.filter(d => !inForce(d))
  adopting = { drafts, next: adoptedPolicy(drafts) }
  const lines = []
  if (savedPolicy.modelsOn !== true) lines.push('<p><b>Turns on the team\u2019s model per kind of work.</b> It is off now' + (savedPolicy.modelFor ? '; the models already listed under Team rules apply too once it is on.' : '.') + '</p>')
  lines.push('<table><thead><tr><th>Kind of work</th><th>Members\u2019 ModelMancer uses</th><th>Evidence</th></tr></thead><tbody>' + drafts.map(d => {
    const before = savedPolicy.modelFor && savedPolicy.modelFor[d.category] && savedPolicy.modelFor[d.category][d.maker]
    return '<tr><td>' + esc(kindName(d.category)) + '</td><td><code>' + esc(d.model) + '</code><div class="muted small">in place of ' + esc(before ? 'the team\u2019s ' + before : d.from) + (d.maker === 'anthropic' ? '' : '; only in tools that run ' + esc(MAKER[d.maker] || d.maker) + ' models') + '</div></td><td class="small">' + d.evidence.map(esc).join('<br>') + '</td></tr>'
  }).join('') + '</tbody></table>')
  lines.push('<p class="muted small">Safeguards: never for security, debugging, architecture, analysis or coordinating agents. Folder rules and effort floors still raise it; on risky files it is never weaker than ModelMancer\u2019s own choice; a check that keeps failing steps up to a stronger model; a member\u2019s own model choice for a task comes first. Members pick it up within six hours; ModelMancer 0.3.0 and older keep their own choice and apply the other rules. You can turn it off or remove a model under Team rules at any time.</p>')
  if (dirty()) lines.push('<p class="status-up small">You have unsaved changes under Team rules. Save or undo them first: this rule is saved on its own.</p>')
  $('vpbody').innerHTML = lines.join('')
  $('vpsave').disabled = dirty()
  $('vpmsg').textContent = ''
  show('vpreview', true); $('vpreview').focus()
})
$('vpcancel').addEventListener('click', () => { adopting = null; show('vpreview', false) })
$('vpsave').addEventListener('click', async () => {
  if (!adopting || dirty()) return
  $('vpsave').disabled = true
  const res = await fetch('/v1/team/policy', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify({ rules: adopting.next, base: policyVersion }) })
  const j = await res.json().catch(() => ({}))
  if (res.ok) {
    policy = clone(j.rules); savedPolicy = clone(j.rules); policyVersion = j.version; adopting = null
    rulesView(); verdictView(); show('vpreview', false)
    $('rmsg').textContent = 'Saved as version ' + j.version + '. Members pick the rules up within six hours.'; $('rmeta').textContent = 'Version ' + j.version + '.'
  } else {
    $('vpsave').disabled = false
    $('vpmsg').textContent = res.status === 409 ? 'Another admin changed the team rules meanwhile. Reload the page to see them, then adopt the verdict again.' : (j.error || 'Could not save the rule.')
  }
})
$('rsave').addEventListener('click', async () => {
  const res = await fetch('/v1/team/policy', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify({ rules: policy, base: policyVersion }) })
  const j = await res.json().catch(() => ({}))
  if (res.ok) { policy = clone(j.rules); savedPolicy = clone(j.rules); policyVersion = j.version; rulesView(); if (verdictData) verdictView(); $('rmsg').textContent = 'Saved. Members pick the rules up within six hours.'; $('rmeta').textContent = 'Version ' + j.version + '.' }
  else $('rmsg').textContent = res.status === 409 ? 'Another admin changed the rules meanwhile. Reload the page to see them, then make your change again.' : (j.error || 'Could not save the rules.')
})
const SINCE = t => t ? new Date(t).toLocaleDateString() : '\u2013'
function teamPeople(j) {
  rows('team', j.people || [], p => '<tr><td><code>' + esc(p.code) + '</code> <span class="muted small">' + (p.kind === 'person' ? 'person' : 'computer') + '</span></td><td>' + p.computers.length + (p.computers.length ? ' <span class="muted small">' + esc(p.computers.join(', ')) + '</span>' : '') + '</td><td>' + esc(SEAT[p.seat] || p.seat) + '</td><td>' + esc(SINCE(p.lastSeen)) + '</td><td class="n">' + (p.removed ? '<span class="muted">Removed</span>' : '<button class="quiet prm" data-id="' + esc(p.id) + '" data-code="' + esc(p.code) + '">Remove</button>') + '</td></tr>', 'No computer has activated your team key yet.')
  const gone = j.removals || []
  show('removedbox', gone.length > 0)
  rows('removed', gone, r => '<tr><td>' + (r.code ? '<code>' + esc(r.code) + '</code> <span class="muted small">' + (r.kind === 'person' ? 'person' : 'computer') + '</span>' : '<span class="muted">no computer</span>') + '</td><td>' + r.computers + '</td><td>' + esc(SINCE(r.at)) + '</td><td>' + (r.by === 'idp' ? 'by your identity provider' : 'by an admin') + '</td><td class="n">' + (r.restorable ? '<button class="quiet prs" data-id="' + esc(r.id) + '" data-code="' + esc(r.code || 'this removal') + '">Restore</button>' : '<span class="muted small">Re-activate them in your identity provider</span>') + '</td></tr>')
  const k = j.activationKey
  $('keyline').textContent = k && k.replacedAt ? 'Key replaced on ' + SINCE(k.replacedAt) + ' (ends \u2026' + k.hint + '). Make a new key if you no longer have it.' : 'New members use the key from your purchase email.'
}
async function peopleLoad() {
  const res = await fetch('/v1/team/people', { headers: { authorization: 'Bearer ' + token } })
  show('peoplecard', res.ok)
  if (res.ok) teamPeople(await res.json())
}
async function changePeople(body, done) {
  const res = await fetch('/v1/team/people', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify(body) })
  const j = await res.json().catch(() => ({}))
  if (res.ok) {
    teamPeople(j)
    if (j.key) { $('newkeyval').textContent = j.key; show('keyshow', true) }
    $('peoplemsg').textContent = done(j)
  } else $('peoplemsg').textContent = res.status === 429 ? 'Too many tries. Wait a minute and try again.' : (j.error || 'Could not change people.')
  return res.ok
}
$('team').addEventListener('click', ev => {
  const b = ev.target.closest('.prm')
  if (b && confirm('Remove ' + b.dataset.code + ' from the team? Their computers stop at their next check-in, and a new key is made for new members.')) changePeople({ remove: b.dataset.id }, j => 'Removed ' + j.removed + ' (' + j.computers + ' computer' + (j.computers === 1 ? '' : 's') + '). Copy the new key below now: it is shown once.')
})
$('removed').addEventListener('click', ev => {
  const b = ev.target.closest('.prs')
  if (b && confirm('Restore ' + b.dataset.code + '? They can activate again with the current key; the old key stays replaced.')) changePeople({ restore: b.dataset.id }, j => 'Restored ' + (j.restored || 'the removal') + ' (' + j.computers + ' computer' + (j.computers === 1 ? '' : 's') + '). They activate again with the current key.')
})
$('rmemailgo').addEventListener('click', async () => {
  const e = $('rmemail').value.trim()
  if (!e) { $('peoplemsg').textContent = 'Enter the email of the person who left.'; return }
  if (!confirm('Remove the person whose computer sent this email? A new key is made for new members.')) return
  if (await changePeople({ removeEmail: e }, j => 'Removed ' + j.removed + ' (' + j.computers + ' computer' + (j.computers === 1 ? '' : 's') + '). Copy the new key below now: it is shown once.')) $('rmemail').value = ''
})
$('newkey').addEventListener('click', () => {
  if (confirm('Make a new key? The current key stops adding computers; computers already on the team keep working.')) changePeople({ newKey: true }, () => 'New key made. Copy it now: it is shown once.')
})
$('sharetotals').addEventListener('change', async () => {
  const on = $('sharetotals').checked
  const res = await fetch('/v1/team/settings', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify({ shareTotals: on }) })
  const j = await res.json().catch(() => ({}))
  if (!res.ok) $('sharetotals').checked = !on
  $('sharemsg').textContent = res.ok ? (on ? 'Shared: members see the team\u2019s weekly totals (weeks with 5 or more people).' : 'Not shared.') : (j.error || 'Could not save.')
})
$('asksharing').addEventListener('change', async () => {
  const on = $('asksharing').checked
  const res = await fetch('/v1/team/settings', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify({ askSharing: on }) })
  const j = await res.json().catch(() => ({}))
  if (!res.ok) $('asksharing').checked = !on
  $('askmsg').textContent = res.ok ? (on ? 'Asked: members are asked once, with your request named; each decides.' : 'Not asked. Members who already answered keep their own answer.') : (j.error || 'Could not save.')
})
$('save').addEventListener('click', async () => {
  const hook = $('hook').value.trim(), body = {}
  if (hook) body.webhook = hook === 'off' ? null : hook
  if (enterprise) {
    body.factors = {}
    for (const p of PROVIDERS) {
      const v = $('f-' + p).value.trim()
      if (!v) continue
      const n = Number(v)
      if (!(n >= ${t} && n <= ${e})) { $('saved').textContent = 'The price factor for ' + p + ' must be a number from ${t} to ${e}.'; return }
      body.factors[p] = n
    }
  }
  const res = await fetch('/v1/team/settings', { method: 'POST', headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: JSON.stringify(body) })
  const j = await res.json().catch(() => ({}))
  $('saved').textContent = res.ok ? 'Saved.' : (j.error || 'Could not save.')
  if (res.ok) { $('hook').value = ''; load() }
})
$('xgo').addEventListener('click', async () => {
  const format = $('xformat').value === 'csv' ? 'csv' : 'json'
  $('xmsg').textContent = ''
  const res = await fetch('/v1/team/export?format=' + format, { headers: { authorization: 'Bearer ' + token } })
  if (!res.ok) { const j = await res.json().catch(() => ({})); $('xmsg').textContent = j.error || 'Could not export.'; return }
  const name = ((res.headers.get('content-disposition') || '').match(/filename="([^"]+)"/) || [])[1] || 'modelmancer-team-data.' + format
  const href = URL.createObjectURL(await res.blob())
  const a = document.createElement('a'); a.href = href; a.download = name; document.body.append(a); a.click(); a.remove()
  setTimeout(() => URL.revokeObjectURL(href), 10000)
  $('xmsg').textContent = 'Downloaded.'
})
load()
<\/script></body></html>`;export{i as DASHBOARD_HTML};
