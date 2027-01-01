# Night plan, started 2026-12-31 23:30 UTC (Ido asked for 6 to 9 hours, in parts)

Scores, the opening map and the live ride/walk mode stay. Phone cards stay as they are. Nothing is merged or published without Ido.
Each part ends with: build, screenshots looked at, commit, push, PR 5 updated.

| part | about | what | state |
|---|---|---|---|
| 1 | 23:30 to 01:00 | Street card in brief (done, 396-brief.js). Path groups (397-pathgroups.js) | done |
| 2 | 01:00 to 02:30 | Buses and bus lanes: buses per hour drawn on every axis, lanes and gaps, a stop shows its lines and where they go (bring back what the first version had) | done, desktop |
| 3 | 02:30 to 04:00 | Neighbourhood and area cards in the same order as the street; bus and path groups inside them | neighbourhood done; area (map view) not yet |
| 4 | 04:00 to 05:30 | One thing on the map per card point; a clickable thing the card shows wins the click; world example with source next to each fix | |
| 5 | 05:30 to 07:00 | Fewer duplicate buttons and screens; smoke at 390 and 1440; screenshots and a short report for Ido | |
| 6 | if time | The five tools of the cross-session request (read each README first) | |

Ido's notes this night: paths are shown as a few groups per place, never one by one (walk and bike, what is good and bad in the group together).
Bus network and its flow to the centre matter a lot.

Quota: no subagents, commit after each step. 07:30 UTC (10:00 Israel): one morning report with screenshots and one question, publish all together or not.

Added by Ido 23:28: a wider colour ramp (orange around 50, green only from about 70): done in 010-util.js.

## Ido's edits to the new spec doc (read 31.12, "I approve everything")
https://claude.ai/artifact/FfEUEqncCr1r97GpkMK9n9
- [x] A station or a bus stop card: where it is useful for. A reach map by walk, ride and transit: green near, red hard even by transit.
- [x] The search shows in full only on the main screen; inside a card it is a small icon.
- [x] Proposals mode: cards, presses and the map are all about the changes, simple to read and clean.
- [~] Live mode: doors and windows on blank walls (small change). Wide bare sidewalks and open ground are still empty: ask Ido to point at what he means.
- [x] A connection sentence says what lowers it, not only the weak stretch's score.
- [x] Paths that cross or continue one another are one group.
- Ask in the morning: the table row "scores and index: re-examine by the old parameters". No index change until answered.

## From the site's feedback (18 notes of 23-24.12, read 1.1 at Ido's request in the doc)

- A proposal on the map: where it is today in red, where it moves in green, and why exactly there.
- Plain, natural Hebrew. A place's card talks about that place, with its strong and weak points on the map.
- A park or a leisure promenade is not a residential street (Park HaYarkon, Park HaMesila read too low). This is an
  index question: ask him, do not change the index without an answer.
- Liked: an insight he did not know (the gap between two neighbouring neighbourhoods).
- Not read: notes sent from the public site since 22.12 sit in the Vercel store behind `FEEDBACK_KEY`, which this session does not have.

## 1.1, later
- "הרשתות" button removed on a computer; lists, stories and layers behind "עוד" (the spec's table, approved).
