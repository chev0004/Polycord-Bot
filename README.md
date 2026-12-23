# Polycord-Bot

Discord bot for Polycord.

## Stack

| Layer         | Tech                           |
| ------------- | ------------------------------ |
| Runtime       | Node 24                        |
| Language      | TypeScript                     |
| Discord       | discord.js 14                  |
| Lint / format | Biome                          |
| Git hooks     | Husky, commitlint, lint-staged |
| Build         | tsc                            |

## Features

Public features work in every server and user install:

- `/profile` (optionally pick another member with `user`)
- `/bump`
- Supporter subscription reports, for subscriptions bought in the app's store

In-house features only run in Polycord's own server, `GUILD_ID`. Their slash commands are registered as guild commands for that server alone, so they never show up in other servers or user installs, and their buttons, modals and listeners ignore every other server:

- `/giveaway`
- The ticket panel and ticket buttons
- Ticket logging to mod-log (switched off)
- Supporter tier role and purchase reports
- The Partners stat channel

Staff commands are in-house too. Pass `inHouse: true` to `createCommand` for an in-house command, set `inHouse: true` on an in-house button or modal, and fetch an in-house listener's channel with `homeChannel`.

## Setup

1. **Clone and install**

   ```bash
   git clone https://github.com/chev0004/Polycord-Bot.git
   cd Polycord-Bot
   npm install
   ```

2. **Environment**

   ```bash
   cp .env.example .env
   ```

   Set `OWNER_ID`, `TOKEN`, `CLIENT_ID` and `GUILD_ID`. `TEST_GUILD_ID` is optional.

   `PARTNERS_CHANNEL_ID` is optional. Set it to a voice channel's ID and the bot renames that channel to `Partners: N` with Polycord's partner count on startup and every hour. The bot needs Manage Channels on it.

   `TICKETS_CHANNEL_ID` is optional. Set it to a text channel's ID and the bot keeps a support ticket panel there. Each ticket is a private thread in that channel. The bot needs View Channel, Read Message History, Send Messages, Create Private Threads, Send Messages in Threads and Manage Threads on it. `TICKET_ROLE_IDS` is a comma-separated list of roles to ping when a ticket opens. Closing a ticket locks and archives its thread and posts a Delete ticket button that only members with Manage Threads can use.

   <!-- `MOD_LOG_CHANNEL_ID` is optional. Set it to a text channel's ID and the bot posts an embed there when a ticket is opened, closed or deleted. The bot needs View Channel, Send Messages and Embed Links on it. -->

   `GIVEAWAYS_CHANNEL_ID` is optional. Set it to a text channel's ID to turn on `/giveaway` (administrators only). `/giveaway start` posts there with a prize, duration, winner count, optional description, optional minimum entries and an optional public Polycord profile requirement (on by default). Members enter by reacting with 🎉. The bot checks the channel every minute, ends giveaways on time, and picks and announces winners. `/giveaway end` ends one early and `/giveaway reroll` picks new winners. Entries live only in the message's reactions. The bot needs View Channel, Send Messages, Add Reactions and Read Message History there.

   `MEMBER_ROLE_ID` is optional. Set it to a role in `GUILD_ID` and the bot gives it to everyone who joins, and on startup to anyone missing it. It needs the Server Members intent, Manage Roles, and a bot role above that one.

   `SUPPORTER_ROLE_ID` is optional. Set it to the ID of the Supporter tier role in `GUILD_ID` and the bot reports that tier to Polycord. On startup it sends everyone holding the role, which replaces what Polycord has stored, then sends each role change, departure and purchase message as it happens. It also reads the last 32 days of the system channel and sends any purchase messages it missed while offline. It needs the Server Members intent switched on in the Developer Portal, View Channel and Read Message History on the system channel where Discord posts purchase messages, and those messages left on in the server settings. It logs no Discord IDs.

   `SUPPORTER_SKU_ID` is optional. Set it to the Polycord Supporter subscription SKU's ID and the bot reports that plan's subscriptions to Polycord, which turns them into Supporter. On startup it sends every active subscription, which replaces what Polycord has stored, then sends each start, change, end and refund as Discord reports it. It logs no Discord IDs.

   `PROFILE_FAST` is optional. Set it to `true` and `/profile` draws the card inside the bot instead of asking the website for an image. It needs `CARD_DATABASE_URL`, the connection string of the restricted card login described in Polycord's `docs/security/DATABASE_SECURITY.md`. That login can only run `bot_card.profile_card`; never give the bot the website's database password. The bot checks the login on startup, warms the renderer (about three seconds on a fast desktop, roughly four times that on the 50% CPU host), and exits if either fails. Cards are drawn one at a time and a card gets 30 seconds before the worker is replaced; nothing is sent to a worker that is still warming. If the lookup or the draw fails, that request is answered by the old website path. Leave `PROFILE_FAST` unset to use the old path for every request, which is also the rollback.

   Fast cards use PNG for stills and animated WebP at 25 fps for motion. The first frame and ordinary transitions are lossless. Now Playing uses quality 85 for the moving regions and keeps the original spinning avatar. Unchanged frames hold for their original duration. The worker encodes up to 32 patches at once in memory and discards the card after sending it.

   `PROFILE_TIMING_LOG` is optional. Set it to a file path and the bot appends one JSON line per `/profile` with phase timings in milliseconds, the layout, the file type, the byte size and the outcome. It records no IDs, names, avatar URLs or tokens. The owner can run `/trace on:true` to get the same timings as a private message after their own `/profile` runs, and `/trace on:false` to stop both. Trace starts on only when `PROFILE_TIMING_LOG` is set.

   Fast cards are also saved to disk, in `cache/cards` unless `PROFILE_CACHE_DIR` says otherwise, one file per member, up to `PROFILE_CACHE_BYTES` (5 GB by default) with the least recently used removed first. A saved card is reused until the profile or avatar changes, and in a later minute only its clock is redrawn. Every minute the bot also asks `bot_card.changed_profiles` which public profiles changed and draws those cards one at a time while the renderer is idle, so nobody has to run `/profile` first. A card drawn this way counts as last used 30 days earlier until `/profile` uses it. On startup and every 10 minutes it removes the saved cards of profiles that were deleted, made private, hidden or banned. The function needs Polycord migration 0053; without it the bot logs the failure and draws on request only. The owner can turn this off and on with `/cache`, and set the animation frame rate to 25 or 60 for everyone with `/fps`. Both settings survive restarts. At 60 fps the heaviest Now Playing cards can pass the 10 MB upload limit, and those are not posted.

3. **Build and run**

   ```bash
   npm run build
   npm run start
   ```

## Development

- **Watch build and run:** `npm run dev` (tsc -w + node --watch)
- **Lint:** `npm run lint` (Biome check --write)
- **Format:** `npm run format` (Biome format --write)
- **Type-check only:** `npm run type-check` (tsc --noEmit)

**Git hooks (Husky):**

- **pre-commit:** lint-staged (Biome check on `.ts`, format on `.json`)
- **commit-msg:** commitlint (conventional commits, no scope)
- **pre-push:** `npm run lint` then `npm run type-check`

## Scripts

| Script     | Command              | Description                               |
| ---------- | -------------------- | ----------------------------------------- |
| build      | `npm run build`      | Incremental compile TypeScript to `dist/` |
| start      | `npm run start`      | Run `node dist/index.js`                  |
| dev        | `npm run dev`        | Watch build and run                       |
| dev:pm2    | `npm run dev:pm2`    | Build, run under pm2 and watch            |
| lint       | `npm run lint`       | Biome check --write                       |
| format     | `npm run format`     | Biome format --write                      |
| type-check | `npm run type-check` | tsc --noEmit                              |

## Deployment

The host runs `startup.sh` when the container starts. It expects `cd /home/container` and uses `REPO_URL` and `BRANCH` (default: `develop`).

1. **Clone or pull:** if `.git` exists, `git fetch` + `git reset --hard origin/develop`. Otherwise it removes everything except `startup.sh` and `.env`, then clones the repo.
2. **Install:** `npm install --production`.
3. **Start:** `pm2-runtime start dist/index.js --name polycord-bot`.

There is no build step on the host, so build locally (`npm run build`) and commit `dist/` with each change. Override the entry with env `BOT_JS_FILE` (default `dist/index.js`).

## Project structure

```
src/
  index.ts         # Entry
  config/          # Env and app config
  constants/       # Colors, strings
  commands/        # Slash and context menu commands, built with createCommand and createMenuCommand
  listeners/       # Event listeners, built with createListener
  interactions/    # Buttons, select menus and modals
  handlers/        # commandHandler, interactionHandler, listenerHandler
  utils/           # Builders and validators
  profile/         # Fast /profile path: lookup, worker renderer, reply
    card/          # Fonts, rasteriser and the generated website renderer bundle
```

Output: `dist/` (from `tsc --incremental`, `rootDir: src`).

## Fast profile cards

`src/profile/card/renderer.generated.ts` and `dash.generated.ts` are the website's card renderer, bundled with esbuild. Do not edit them. Regenerate them from a Polycord checkout with `bun scripts/build-bot-card.mjs <this checkout>`; the same command refreshes `assets/card` (Noto subsets, the database CA and `manifest.json` with the source commit). Biome ignores generated files and `assets`.

`npm test` builds and runs `tests/*.test.mjs`: layout rendering, avatar handling, reply flow and the timing log. `npm run type-check` and `npm test` call `scripts/guard-no-bun.sh`, which needs `sh`, so on Windows run `sh scripts/guard-no-bun.sh`, `npx tsc` and `node --test "tests/*.test.mjs"` directly.
