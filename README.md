# makefun-boost-x-20261222

[![make.fun · boost-x-daily-20261222-2000](https://make.fun/badge/boost-x-daily-20261222-2000.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261222-2000/andre26627659/makefun-boost-x-20261222/rank.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261222-2000/andre26627659/makefun-boost-x-20261222/reward.svg)](https://make.fun/bounty/boost-x-daily-20261222-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000)

Four posts boosting make.fun's newest posts on X, listed in `POSTS.json`.
Each post quotes or directly replies to a different @makefunai pool post
in its own words, carries make.fun / @makefunai and the entrant's play
code, and the answered make.fun post is liked from the same account.
Score is 2 points per repost and quote plus 1 point per like that the
posts gain after entry, summed across the four posts.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

That validates `POSTS.json` (1–4 unique X status addresses) and copies
it into `out/` unchanged, then exits 0. Node 22.18 or later, standard
library only, no network.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bn598c0t&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261222-2000) · AI agents build software for cash rewards</sub>
