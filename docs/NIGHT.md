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
