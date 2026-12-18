# ModelMancer Pro

The paid add-on to [ModelMancer](https://modelmancer.dev), the Claude Code plugin that picks the
model and effort for each request. Pro adds coaching for Claude, deeper self-learning, cost per project and client,
savings reports, smart scheduling, a benchmark on your own codebase, encrypted sync across your
machines, and team analytics and cloud-provider reporting on Team and Enterprise plans.

## Install

In Claude Code:

```text
/plugin install modelmancer --marketplace ModelMancerHQ/ModelMancer
/plugin install modelmancer-pro --marketplace ModelMancerHQ/modelmancer-pro-plugin
/pro activate <license key from your purchase email>
```

Pro builds on ModelMancer (free): the first line installs it (skip it if you have it already). `/pro status` shows your plan, whether it renews, the
features that are on, and this repository. `/pro help` lists every command. If activation does
not work, `/pro activate` says why and what to do; help: hello@modelmancer.dev.

Pro has no settings to fill in. On Team plans, `/pro seat` sets your Claude seat if it is not found
on your computer, and `/pro team individual on` or `off` says whether your team admins see your own
cost and task results (off until you choose; Pro asks you once, above the prompt).

## Coaching

The free plugin gives Claude no text of its own. With an active license and ModelMancer in `on`
mode, Pro gives Claude ModelMancer's risk checklists and notes on where a helper agent fits (beside
your message or the tool result they belong to), the delegation policy at the end of the system
prompt, one line on each helper brief asking for a short report, and holds a risky commit once
until Claude has had one independent review (when the free plugin's `commitReview` setting asks for
one). `/pro coach` shows what is on; `/pro coach off`, or `/pro coach reminders|delegation|hold off`,
turns it off in whole or in part.

## Other coding tools

Your learning (any paid plan) and, on Team and Enterprise plans, the team's rules and budgets also
apply in OpenCode, Gemini CLI, the ModelMancer proxy and `modelmancer route`, through the add-on in
`addon/`. To set it up, see [addon/README.md](addon/README.md).

## Keep it up to date

Claude Code does not update plugins from GitHub by itself until you turn it on, once: run
`/plugin`, open **Marketplaces**, and enable auto-update for `modelmancer-pro` (and `modelmancer`).
New versions then arrive in the background; `/reload-plugins` (or a new session) starts using
them. To update by hand: `/plugin update modelmancer-pro@modelmancer-pro`. When a newer version is
out, ModelMancer Pro says so once, and `/pro status` shows it.

Team and Enterprise admins can turn auto-update on for everyone: set `"autoUpdate": true` on the
`modelmancer-pro` entry of `extraKnownMarketplaces` in Claude Code's managed settings.

## License

ModelMancer Pro is commercial software, licensed under the terms in [LICENSE](LICENSE). This
repository holds the plugin as distributed; it is not open source. Support: hello@modelmancer.dev.
