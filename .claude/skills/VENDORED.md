# Vendored skills

Copied unchanged from Anthropic's own public repositories on 20.12.2026. Each folder keeps the
upstream `SKILL.md` and its Apache-2.0 licence. Nothing here runs scripts or fetches code.
To update: copy the newer `SKILL.md` from the same path and record the new commit below.

| Skill | Source repository | Path | Commit | Licence |
|---|---|---|---|---|
| frontend-design | github.com/anthropics/claude-plugins-official | plugins/frontend-design/skills/frontend-design | c9308d8f85c0dd11919e9c9620743e5246980241 | Apache-2.0 (LICENSE.txt) |
| design-critique | github.com/anthropics/knowledge-work-plugins | design/skills/design-critique | cda82fc853026cda5cfac488ea6d931cf5c89859 | Apache-2.0 (LICENSE) |
| design-system | github.com/anthropics/knowledge-work-plugins | design/skills/design-system | cda82fc853026cda5cfac488ea6d931cf5c89859 | Apache-2.0 (LICENSE) |
| accessibility-review | github.com/anthropics/knowledge-work-plugins | design/skills/accessibility-review | cda82fc853026cda5cfac488ea6d931cf5c89859 | Apache-2.0 (LICENSE) |
| validate-data | github.com/anthropics/knowledge-work-plugins | data/skills/validate-data | cda82fc853026cda5cfac488ea6d931cf5c89859 | Apache-2.0 (LICENSE) |

The same frontend-design skill also lives at github.com/anthropics/skills (skills/frontend-design,
commit c82f95bc9d46711013adb11f692bcd915f559ce0); the two copies are identical.

Not vendored, on purpose:
- the plugins' `.mcp.json` files (they would add Slack, Figma, Linear, Notion and other servers);
- ux-copy, design-handoff, user-research, research-synthesis (English-product or Figma workflows);
- data-visualization (matplotlib chart recipes; it also advises against a red/green pair, while the
  spec's red → green ramp is deliberate and handled by a lightness difference);
- community skills without Ido's request.

## Community tools, added 1.1.2027 at Ido's request

Instruction files only, copied at the commit below. **No hooks were installed**, so nothing runs by itself at session start.

| Folder | Source repository | Commit | Licence |
|---|---|---|---|
| ponytail, ponytail-review | github.com/DietrichGebert/ponytail | c01848810e99 | MIT |
| unslop (text files only, without scripts and reference images) | github.com/heydamir/unslop | 86c7e48a902b | CC BY 4.0, Damir Sokolovsky |
| egm* , ../resources, ../docs, ../TESTING.md | github.com/google/elephant-goldfish-model | 74cb79cc3eaf | Apache-2.0 |
| graphify | github.com/Graphify-Labs/graphify | ceb04c798b40 | Apache-2.0 |
| superpowers-systematic-debugging, -verification-before-completion, -writing-plans | github.com/obra/superpowers | 522986dabe61 | MIT |

Left out of Superpowers: brainstorming, TDD, subagent and worktree skills and the start-of-session rule. They require approval gates and
subagents before any work, and the repo has no unit-test harness. Graphify needs `uv tool install graphifyy` when first used
(PyPI, double y); its output folder `graphify-out/` is ignored by git.

The licence files of the knowledge-work-plugins skills are copied from `data/LICENSE` in that repo,
the unmodified Apache-2.0 text.
