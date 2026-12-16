# ModelMancer Pro in OpenCode, Gemini CLI, the proxy and modelmancer route

On any paid plan, this add-on gives the other tools ModelMancer switches your learning (see
[Your learning in these tools](#your-learning-in-these-tools-any-paid-plan)) and Pro's verdict on
new models in `modelmancer verdict`. On a **Team or Enterprise** plan it also applies the team rules
and the team budgets.

On a **Team or Enterprise** plan, your admins set team rules on the team dashboard: for example
"at least Opus, high effort, in `payments/`", an effort floor per kind of work, and (when an admin
turns it on) the team's model per kind of work. In Claude Code, ModelMancer Pro applies them by
itself. This add-on applies the same rules in the other tools that ModelMancer switches
automatically: **OpenCode**, **Gemini CLI** and the **ModelMancer proxy**.

## What it does

When the tool starts, the add-on:

1. Reads the license this machine activated for these tools and checks it offline (signature,
   device, expiry), as Claude Code's Pro plugin does. It renews it with the license server about
   once a week.
2. On any paid plan, hands these tools your learning (see below). The steps that follow, the team
   rules, run only on a Team or Enterprise license.
3. Fetches the team rules from the license server (`/v1/team/rules`), at most once an hour, and
   checks them as strictly as the dashboard does. Anything malformed is refused whole.
4. Keeps the rules for the repository you are working in (rules that name another repository are
   left out) and hands them to ModelMancer.

OpenCode and the proxy keep running, so they fetch again every hour. Gemini CLI starts a new
process for each hook, several per prompt. Those processes share the last fetch, which is kept for
an hour in `~/.modelmancer/pro-team-rules.json`, so the license server is not asked on every hook.

**What the rules do.** Folder rules and effort floors only add care: they never lower a pick. The
team's model per kind of work can be a cheaper model the team chose. It never applies to security,
debugging, architecture, reasoning and orchestration work, and every folder rule and floor still comes
first. A ModelMancer version that does not know this rule yet (0.3.0 and earlier) gets the floors
without it. Review and risk entries are taken but have no effect outside Claude Code, because
these tools have no commit review. Rules carry no text, so they can never put words into a prompt.

**When something goes wrong, the tool keeps working.** No license, a license that is not valid or
not a team plan, the license server down, malformed rules: in each case the add-on hands over no
team rules and the tool works as it does without them. It tells you once, on the tool's error
output and in `~/.modelmancer/pro-addon.log`. It tells you again only if things went right in
between. After a failed call it waits 10 minutes before asking the server again.

## Your learning in these tools (any paid plan)

On any paid plan (Pro, Team or Enterprise), the add-on also gives these tools what ModelMancer Pro
gives Claude Code, so their picks learn as Claude Code's do:

- **Fresher community defaults.** The license server's weekly pooled defaults, asked at most once a
  day and kept for a day in `~/.modelmancer/pro-defaults.json`. They apply to every model maker.
- **Your other machines' learning.** Once you join this computer with your sync code (below), the
  add-on reads your machines' encrypted snapshots at most once an hour. It keeps only the
  still-encrypted copies, for that hour, in `pro-sync-cache.json`, and opens them in memory. Their
  learning is merged with this computer's for Claude picks and never stored. Claude Code on this
  same computer counts as one of these machines. The add-on only reads: it uploads no snapshot.
- **Your learner's advice.** The add-on has a Pro learner of its own. It learns from the Claude
  tasks finished in OpenCode and the proxy, which ModelMancer writes to `lessons.jsonl`: labels,
  numbers and the request's word features as hashed numbers, never the words. It is merged with the
  Pro learners in your other machines' snapshots, as Claude Code merges its own with them. The result
  is advice for Claude picks: starts, helpers, risk, escalation, splits, stretch and estimates. Its
  commit-review entries apply to every tool that can hold a commit.

On a Pro plan the add-on hands over no team rules and says nothing about them. Without a license, or
with one that has lapsed, the learning is taken back and the tool works on its own learning alone.
ModelMancer checks everything again, and its safety floors still hold. The add-on's learner stays on
this computer: the add-on uploads no snapshot, so your other machines do not see it.

## Pro's verdict in `modelmancer verdict` (any paid plan)

`modelmancer verdict <model id> [vs <model id>]` first shows ModelMancer's own verdict, from your own
recorded results. With this add-on it then shows Pro's, as `/pro verdict` does in Claude Code: per
kind of work, whether to move to the new model. It draws on:

- **your benchmark:** the last `/pro benchmark` run in Claude Code on this computer. The Claude Code
  Pro plugin also keeps its runs in `pro-benchmark.json` for this (benchmark feature);
- **pooled benchmarks** across Pro customers, read from the license server (benchmark feature);
- **your tasks:** the add-on's own learner, merged with your other machines' learners when sync is on
  (learning feature);
- **community results:** the pooled community defaults the add-on keeps (defaults feature).

Without `vs`, it compares with the model that ran most of your tasks, else your benchmark's other
model. On a license with none of these features it adds nothing. It never changes a pick.

## Team budgets in these tools (Team and Enterprise)

When an admin sets a team budget on the dashboard, the add-on reads how much of the budgets for the
repository you are working in has been used (`/v1/team/budget`), at most once an hour. The last answer
is kept in `pro-team-budget.json` for Gemini CLI's short hook processes. As in Claude Code:

- a budget past its warning share is told once per period, on the tool's error output and in
  `pro-addon.log`;
- a budget past its steering share makes Claude picks lean one step cheaper, within ModelMancer's
  quality floors. Security, debugging, architecture, reasoning, orchestration and review work, review
  and decision helpers, and your team's rules are unchanged (the same list as in Claude Code's
  notice and `/pro team`). Stretch is turned off for the steered
  kinds of work, so the two never add up. Nothing is ever stopped.

Steering works through the learner's advice, which ModelMancer uses for Claude picks only: other
model makers' picks are not steered. The add-on only reads the budgets; it reports no spend. Claude
Code's Pro plugin on the same computer already counts these tools' receipts in its own report. On a
computer without it, these tools' spend is not yet counted towards the team's budgets. A failed call
keeps the last answer and is tried again after 10 minutes. The budget counts are ModelMancer's own
estimate at list prices, not your bill.

## Files

All in `~/.modelmancer/` (or `MODELMANCER_HOME`), readable only by you (folder 700, files 600):

| File | Holds |
|---|---|
| `pro-license.json` | the signed license token, this machine's device id, the key **masked** (`MMP-•••••-…-•TVWX`) and the license server address. Never the key itself. |
| `pro-team-rules.json` | the last team rules fetched, for one hour |
| `pro-addon-state.json` | what was last told, and when the server last failed |
| `pro-addon.log` | the notices, with no key or token |
| `pro-defaults.json` | the last community defaults fetched, for one day |
| `pro-sync.json` | your sync key, once you joined this computer (`sync join`); `sync off` deletes it |
| `pro-sync-cache.json` | your other machines' snapshots, still encrypted, for one hour |
| `pro-tools-learner.json` | the add-on's own Pro learner, learned from `lessons.jsonl` (free ModelMancer writes that file) |
| `pro-team-budget.json` | Team plans: the last budget state read for these repositories (shares used, no amounts), for one hour, and which notices were told |
| `pro-benchmark.json` | written by the Claude Code Pro plugin after `/pro benchmark`: models, efforts, kinds of work, passed and cost per run, with commit ids; no code or messages |

## Setup

You need Node 22.18 or later, ModelMancer 0.3.0 or later, set up for the tool (OpenCode plugin,
Gemini CLI extension or `modelmancer proxy`, see ModelMancer's `docs/MIDSESSION.md`), and the
ModelMancer Pro files on your machine. That is the folder Claude Code installed, or a clone of the
install repository `ModelMancerHQ/modelmancer-pro-plugin`. Below, `$MMPRO` is that folder.

### 1. Activate once on this machine

```bash
node "$MMPRO/addon/cli.mjs" activate
```

Paste your license key when asked. It is not shown on screen, and it is not taken from the command
line, so it never ends up in your shell history. The key is traded for a token bound to this
machine, as `/pro activate` does in Claude Code. This uses one place on your license, separate
from Claude Code's. Any paid plan works: a Pro key gives these tools your learning, a Team or
Enterprise key also the team rules. If the activation does not work, the command says why (no
connection, an unknown key, a subscription that is not active, a license on its maximum number of
computers) and what to do. If you have not answered ModelMancer's community sharing question yet,
it also mentions it once; nothing is shared until you say yes (`modelmancer share` shows exactly
what).

```bash
node "$MMPRO/addon/cli.mjs" status
```

`status` shows the plan, seats, whether the license renews (or the date a cancelled subscription
ends), the masked key and the rules cache. `rules`, run in a repository, shows what applies there.
`deactivate` turns Pro off in these tools and deletes the add-on's files; this machine's place is free again
within 14 days. `help` lists the commands.
Every message names the command in full, as you run it.

A different license server (for example for an Enterprise deployment): set
`MODELMANCER_LICENSE_SERVER=https://…` when you activate. It must use HTTPS.

To add your other machines' learning, join with the sync code that `/pro sync code` shows in Claude
Code. You type it once; it is not shown and not taken from the command line:

```bash
node "$MMPRO/addon/cli.mjs" sync join
```

`sync` shows whether sync is on and with how many machines; `sync off` forgets the code and the
copies kept here.

### 2. Point the tool to the add-on

ModelMancer loads the add-on named by the `MODELMANCER_ADDON` environment variable. That variable
must be set in the environment the tool starts from. Add it to your shell profile:

```bash
export MODELMANCER_ADDON="$MMPRO/addon/index.ts"
```

- **OpenCode:** start `opencode` from a shell with the variable set. The rules apply from the
  start and are fetched again every hour while OpenCode runs.
- **Gemini CLI:** start `gemini` from a shell with the variable set. Hooks inherit the
  environment. If you turned on Gemini CLI's environment redaction for hooks, allow
  `MODELMANCER_ADDON`. Each hook applies the rules for the project folder (`GEMINI_PROJECT_DIR`,
  else the folder the hook runs in).
- **Proxy:** start `modelmancer proxy` with the variable set. The rules are for the folder the
  proxy was started in (as its picks are), and fetched again every hour.

To check: `node "$MMPRO/addon/cli.mjs" rules` in the repository shows the rules the add-on hands
over there.

## Privacy

The add-on sends the license server only what Claude Code's Pro plugin sends: the token and the
device id, to renew the license, fetch the rules, the community defaults, the pooled benchmarks
(for `modelmancer verdict`) and, on team plans, the team budgets' state. For the budgets it also
sends the scopes asked about: `team`, a one-way code of the repository's name, and the client and
project the repository's own `.modelmancer.json` declares, as Claude Code's Pro plugin does. To read your other
machines' snapshots it also sends the sync id, a code worked out from your sync key that reveals
nothing about it; the snapshots are encrypted on your machines and the server cannot read them. It sends no prompts, code, file names or
repository names. A rule names a repository only by a code from the dashboard, and the add-on
works out that code on your machine.

On a Team or Enterprise license, the add-on also uploads the team numbers of these tools, at most
once every 7 days: the same weekly upload as Pro's (task counts, costs, token counts, kind of work,
model and provider, hashed repository names), built from `~/.modelmancer/<tool>-receipts.jsonl` and
`proxy-receipts.jsonl`. A marker file, `~/.modelmancer/team-sent.json`, records per receipt file the
last task either Pro or the add-on uploaded, so no task is counted twice. A failed upload is silent
and tried again later.

It reads your Claude account id and login email from `~/.claude.json` on your computer only to make
a one-way code per organisation (`personHash`, `emailHash`); the id and email never leave it. If an
admin removes you from the team, the license server refuses the add-on's license, the add-on deletes
it and says so once. If the admin restores you, run `node "$MMPRO/addon/cli.mjs" activate` again
with the team's current key.

## When your team asks you to share

A team admin can ask members to share ModelMancer's anonymous weekly counts (the team dashboard,
off by default). The add-on hands that request to ModelMancer beside the team rules, never inside
them, and only to a ModelMancer version that knows such requests. ModelMancer then asks you once,
naming your team's request; you decide. The add-on never turns sharing on, and an older ModelMancer
is not asked. Help: hello@modelmancer.dev.
