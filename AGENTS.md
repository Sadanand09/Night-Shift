<!-- Keep the Next.js block that create-next-app wrote at the top of this file, and paste this starter below it. -->

# Night Shift

An AI QA crew for web apps. You paste your app's link and a short brief. A Lead looks around the app and gives each tester a job. Four AI testers (Regular, Skeptic, Accountant, Commuter) test at the same time, each in its own real Browserbase browser, like real users. You watch them live, step in when they need you (an email code, a payment), and get a morning report of every bug with steps, a screenshot and a replay. Set a time, and the crew tests your app every night while you sleep.

This file is the project's memory. It holds every decision that is still true. The features are listed below in build order: a first deploy, then F0 to F9. A prompt like "Implement F3 per AGENTS.md" means: read that feature here, then follow "How we build features". Plans in `prompts/` are the history.

## Stack and who owns what
Each job has one owner. Ask before moving a job to another place.
- **Browsers.** Browserbase owns every browser: testers, the Lead's scout, saved logins. Live View shows them, Session Replay plays them back. A session is at most 15 minutes.
- **We build for the Browserbase Free plan:** 3 browsers at once and 60 browser minutes a month, for the whole build. `BROWSER_POOL_SIZE` defaults to 3. A shift stops at `MAX_SHIFT_BROWSER_MINUTES` (25), counting every browser (scout and testers), and ends with that reason. Only 3 real runs in the whole build: `npm run lead` once in F1, one real shift in F1 (it becomes the Demo in F2), and one final shift at the end. Every other check uses the Demo or a fake crew, never a real browser. Ask me before any other real run. Report the browser minutes each real run used, and the total so far.
- **Seeing and clicking pages.** Stagehand. The testers use `stagehand-middleware` (snapshot / run / screenshot, pinned to an exact version, never `^`). The Lead's scout and the Accountant's receipt use Stagehand `observe` / `extract`.
- **Stagehand's AI.** Browserbase Model Gateway. Give Stagehand a model name (`STAGEHAND_MODEL`, `anthropic/claude-sonnet-4-6`) and never a provider key, or it skips the Gateway.
- **The brain** (testers' decisions, the Lead's plan, the report merge). Vercel AI SDK, OpenAI `gpt-6.2-sol` by default (`OPENAI_API_KEY`), Claude with `BRAIN_PROVIDER`.
- **Identity.** Clerk (from F4).
- **Data.** Postgres with Drizzle (from F5). Migrations in `drizzle/`.
- **Hosting.** Railway, from day one. `web` is live before F0, and every push to `main` deploys it. Postgres joins in F5, the worker in F8 and nightly in F9. See "Railway" below.
- **App.** Next.js (App Router) + TypeScript + Tailwind. React Three Fiber for the 3D office (from F3).
- **The app being tested.** Any web app the user owns and has online (a public link, never `localhost`: Browserbase browsers run in the cloud). Our example is Driftwood, a hotel booking demo with bugs planted on purpose. Its link goes in `EXAMPLE_APP_URL` in `.env.local` (optional, never written in the code). Never change Driftwood's code or fix its bugs: they are there for the testers to find.

## Structure
- `app/`: pages and API routes only, never crew logic.
- `lib/crew/`: all crew code, so a worker can run it later without changes. `session.ts` opens and releases browsers, `tester.ts` the tool loop, `roles.ts` the four roles, `guards.ts` the safety rules, `lead.ts` the Lead, `shift.ts` one shift, `report.ts` the report, `limits.ts` every limit and wait, `config.ts` roles, models and prices.
- `components/`: UI. `components/shift-3d/` the 3D office (from F3).
- `prompts/`: one plan per feature, from `prompts/TEMPLATE.md`. `prompt-assets/`: our designer's designs as HTML (`night-shift-drone.html` the 3D office, `night-shift-pages.html` the pages, with their images and videos) and `design-system.png` (the design system: colors, type, components and states). `docs/stagehand-rules.md`: Browserbase's Stagehand rules.

## Railway
One Railway project holds the whole app. It goes live before we build anything, and every push to `main` updates it. We add each part only when a feature needs it.

| When | What we add on Railway |
|---|---|
| Before F0 | The project and `web`, connected to our GitHub repo, with a public link. No keys |
| F4 | The Clerk keys and the sign-in addresses, on `web` |
| F5 | Postgres, `DATABASE_URL` on `web`, and the migrations before each deploy |
| F8 | `worker` (always on), the Browserbase and OpenAI keys, and the production settings |
| F9 | `nightly` (an hourly cron) |

- **You do the Railway work,** not me in the dashboard. Use the `railway` CLI for every change. Use the Railway MCP only to look, and never its `railway-agent` tool. I only paste secret keys and approve GitHub access.
- **Check the project first.** Before any change, check that this folder is linked to this app's own Railway project. If it isn't, stop and tell me. Never change another project in my account.
- **Add first, push second.** When a feature needs a new variable or a database, add it on Railway before pushing the code that needs it. A new service that runs new code (`worker`, `nightly`) comes after the push.
- **After every push to `main`, check the deploy.** Wait until it finishes, then open the live link. If it failed, read the logs and tell me the true reason in one sentence before you change anything.
- **Secret keys are mine to paste,** in the project's Shared Variables. Tell me the names only. Never print, read back or write a secret value. Services point to them with `${{shared.NAME}}`. You may set values that aren't secret.
- **No Browserbase or OpenAI key on Railway before F8.** Until then, no shift can run on the live link, so nobody can spend our browser minutes. Real shifts run on this computer.
- `NEXT_PUBLIC_` values are baked in at build time: set them before the deploy, and deploy again when they change.
- This computer and Railway use two different databases. `.env.local` never points to the live one.
- Never push while a real shift is running on the live app: a deploy restarts the worker.
- Never write the public link in a file. It stays out of git.

## Night Shift rules
Correctness and safety rest on these. Never break one without asking. Every plan says which ones it touches.
1. **Every browser closes.** On finish, error, a limit, End shift, the cost cap, Ctrl+C and worker stop. Our `release()` runs before Browserbase's own timeout.
2. **Nothing waits forever.** Every wait and every call has a limit in `limits.ts`. When it runs out, the thing ends with a true reason.
3. **Safety lives in code, not in the prompt.** Guards check every action by its label in the latest snapshot. If one action in a batch is blocked, nothing in the batch runs.
4. **The brain never sends code to the browser.** `run` takes snapshot actions only, never `code`.
5. **No social sign-in, and nobody types for the user.** Testers never click "Continue with Google". Sign-in and email codes are typed by the user in Take over.
6. **Never pay without approval.** Paying is one tool behind the AI SDK's `toolApproval`. Stripe test mode is checked in code before asking and again before typing. Only our code types the test card.
7. **Only the user's own app.** A shift starts only after the user ticks "I own this app". Testers stay on that app's own domain (plus its allowed domains, like its sign-in and Stripe test checkout). Links in these categories are refused: Apple domains, entertainment and streaming services, banks and other financial institutions, event ticketing, LinkedIn, email tools and Google services. We never fix Driftwood's bugs, and never tell testers what they are.
8. **Shifts are independent.** One tester failing never stops the others. Each shift has its own state, hands, payments, app and browsers, and ends only its own browsers. No shift blocks, waits for or mixes with another, from the same user or a different user. Never a global lock or wait: the only shared things are the browser pool and, from F5, a per-user start cap.
9. **Not yours looks like not found.** Every page, API and click filters by the signed-in user (from F4).
10. **A budget for every shift.** Turn limits per role and a cost cap (`MAX_SHIFT_COST_USD`, $2). Every AI call reports its cost.

## Features

### Before F0 · First deploy
**What the user gets:** a live link, before we build anything.
- The app is still the Next.js starter page. Don't change its code.
- Create a new Railway project, add one service called `web` from our GitHub repo (branch `main`), and give it a public link. No keys, no database, no other service.
- This is a setup step: no plan file and no question panel.
- **Done when:** the deploy is green, the public link opens the starter page, and a push to `main` starts a new deploy by itself.

### F0 · Design system
**What the user gets:** nothing they can see yet, but every page after this looks like one app, because every color, font and button comes from one place.
- **Principle: one source of truth.** Every value in `prompt-assets/design-system.png` becomes a token in `app/globals.css` (Tailwind theme): colors, fonts, type sizes, spacing, radii, borders, shadows and the glass blur. Pages and components use token names only, never raw hex colors, pixel sizes or font names. `npm run lint` blocks raw values in `app/` and `components/`, and Tailwind's own colors and type sizes are off.
- **The look:** a night-time warehouse. A near-black page, frosted glass panels, paper-white text. Amber is the only accent and means "you're needed" (Take over, Approve, a raised hand); never use it for decoration. Solid amber is only for that; the Paused pill and the MEDIUM tag may use a faint amber tint. Green means working or done, red means bugs and LIVE. Each tester keeps its own color everywhere: Regular, Skeptic, Accountant, Commuter, and the Lead.
- **Fonts** through `next/font`: Fraunces (light) for display, headings, money and the tester's "now" line; Inter for the UI; JetBrains Mono for labels, codes, URLs and timers.
- **Components** in `components/ui/`, each with every state it needs (hover, focus, pressed, disabled): buttons (primary, amber, ghost, small, icon), status pills (Queued, Working, Needs you, Paused, Done), LIVE / replay / ended tags, severity tags, a glass panel, a text input and textarea, a checkbox, segmented tabs, a toast with an action, a tester avatar and crew chip, a keyboard key, a live tile (header, browser frame, "now" line), a bug card, an approval card and the code-from-inbox box.
- **The `/design-system` page** shows every token and component in the same layout as the image, so we can compare them side by side at 1440 and 390 px. It works in development only and returns 404 in production.
- No app pages yet: F1 builds the first real page from these pieces.
- **Done when:** the page matches the image at 1440 and 390 px, nothing scrolls sideways on a phone, and no raw values are found in components.

### F1 · The engine (Lead + crew + live wall)
**What the user gets:** paste your app's link and a brief, press Start, and watch four AI testers use your app at the same time in real browsers, on one page.
- **Page:** `/shift`, built only from the F0 components and tokens. An app link box (prefilled from `EXAMPLE_APP_URL` when it is set), an "I own this app" checkbox, a brief box with an example brief (or "Let the Lead write it"), a Start button, the Lead's plan, a wall of four Live View screens (one per tester, with its name and what it is doing now), and a simple list of bugs as they come in.
- **The Lead** opens its own browser first and scouts: Home, then up to 3 inner pages at the same time, in tabs of that one browser. On each page, Stagehand `observe` and `extract` run at the same time. Only a rate limit (429) makes it go one page at a time. Pages that land on sign-in get no AI call and are marked "needs sign-in". It closes its browser, then the brain writes one job per tester from the brief and the map.
- **Watch the Lead work.** While it scouts, the page shows the Lead's own Live View and short live steps from the real scout, like "Opening Rooms…", "Found Rooms: 16 buttons and fields", "Skipping My bookings: needs sign-in", "Planning the jobs…". Never made-up text.
- **The brief** is kept word for word. If the user leaves it empty, the Lead writes one from what it saw, and shows it before the testers start.
- **Questions.** The Lead never invents values like a promo code: it asks in `questions`, and the user answers on the page before the testers start. That wait has a limit in `limits.ts` and holds no browser. The Lead never asks about sign-in, codes, payment or test cards. Questions and answers reach every tester word for word. No job mentions another tester.
- **The four testers**, each in its own Browserbase browser, all at once:
  The roles are general, so they work on any app. On Driftwood they become a hotel guest.
  - Regular: uses the app's main flow like a normal user, start to finish (on Driftwood: books a room).
  - Skeptic: empty fields, wrong formats, impossible values.
  - Accountant: checks every price, total and number on screen against the math. It reads them with `extract`, and our code does the math (1 cent tolerance).
  - Commuter: a phone-sized browser, always starts with the main menu.
  - Every tester reports any number or total that doesn't add up, even if it might be on purpose (marked low if unsure). Never name exact bugs in their rules.
- **Time.** Built for the 25-minute shift budget: the Lead's scout uses at most `SCOUT_MINUTES` (3), and each tester's browser at most 5 minutes: `TEST_MINUTES` (3) of testing + one hand × `HAND_WAIT_MINUTES` (2). `config.ts` throws if the scout plus four testers add up to more than `MAX_SHIFT_BROWSER_MINUTES`.
- **The tool loop:** snapshot (the page as a list with IDs), run (actions on those IDs), screenshot, report_bug, finish. The system prompt and tools stay the same for the whole run (prompt caching): the job, the map, the questions and the answers go in the first user message, and warnings go in tool results. Turn limits: Regular 50, Skeptic 65, Accountant 40, Commuter 55. Six turns before the end, or 45 seconds before its time runs out (whichever comes first), each tool result says to check, report and finish. A tester that uses all its time shows **Time's up**, with its bugs kept.
- **Honest endings.** A tester that calls `finish` or uses all its turns is Done. One that uses all its time shows **Time's up** in a neutral color (never red), with every bug it reported kept. Red "Stopped" is only for real errors and early ends, always with one true reason, and the first stop reason wins. A reply with no tool call gets one nudge, then "the AI stopped answering". Too many invalid tool calls in a row stop the tester. Brain calls retry with backoff.
- **Browser problems.** If Browserbase can't open a browser, retry once, then only that tester fails. If a browser drops mid-run (like "RPC client is closed"), the tester stops with "browser connection lost", never "Done", and saves Stagehand's warnings in its run folder. If a sign-in or payment check can't read the page, the tester stops.
- **Take over:** at a sign-in or code screen, the tester raises its hand and waits `HAND_WAIT_MINUTES`. The hand pauses inside the tool call: never end the run or change the prompt for it. The user clicks Take over, types in that tester's Live View, clicks Hand back, and the tester takes a fresh snapshot and carries on. Live View is read-only everywhere else.
- **Payments:** in F1 every tester stops before paying (guard). Paying comes in F6.
- **Browser pool:** at most `BROWSER_POOL_SIZE` browsers at once (3 on the free plan). A waiting tester shows "Waiting for a free browser". Every browser (tester or scout) takes a slot first and gives it back the moment it closes, also on errors. Planning and waiting for the user's answers hold no browser.
- **Runs in memory** for now, from the web server. Crew code stays in `lib/crew/` so F5 can move it to a worker.
- **Every run saves** `runs/<time>/` with each tester's steps, screenshots (stamped with step and time), bugs, usage and the Browserbase session id. Brain usage is counted after every step, so a tester stopped early still reports its cost.
- **Before starting:** the app's link must load ("Your app didn't load (why)" if not), must not be `localhost`, and must not be on the banned list. Each tester checks its first page loads too.
- **Lead only:** `npm run lead` runs the scout and the plan with no testers, and prints the map, the jobs and the cost. Use it to check the Lead without a full shift.
- **Done when:** one real shift on Driftwood shows the Lead's live steps while it scouts, its question answered on the page, three live browsers with the fourth tester waiting for a free browser and starting when one closes, at least one Take over, real bugs in the list, no payment, every browser released, cost under the cap.

### F2 · The Demo shift
**What the user gets:** a Watch demo button that replays a real shift for free: same page, same bugs, no browsers, no AI.
- A script turns a saved run from F1 into demo data (steps, plan, scout steps, bugs, screenshots, bug times). Never write demo data by hand.
- `/shift?demo=1` plays it in memory per browser. It opens no browsers, makes no AI calls and touches nothing else.
- Take over in the Demo needs no typing: click Take over, then Hand back.
- From now on, every UI check uses the Demo. Never start a real shift to test UI.

### F3 · The 3D office
**What the user gets:** the shift as a night-time office: four robot testers at desks, a big wall with their live screens, the Lead walking around, and a drone you drag to meet each tester.
- Start from our designer's 3D office in `prompt-assets/night-shift-drone.html` (convert it to React Three Fiber, keep its look). Its panels, cards and buttons use the F0 components. Build and check it on the Demo only.
- The wall shows the four Live Views. The Lead has its own screen beside it only while it scouts. A loading screen shows a dark "Connecting…" standby, never white.
- One card at a time, beside its robot with an arrow, always on screen, never covering the wall. Desk click opens the card, wall screen click opens details.
- The Lead's walk and lines are show only and never send anything to testers. "Nice catch" only after a real new bug.
- Keep it light: merged static meshes, one shared plain material for robots, no real-time shadows on moving things, a fixed camera, a Low graphics mode capped at 30 fps that turns on by itself on weak devices. Change resolution only through one helper (never a changing `dpr` prop, the page blinks).

### F4 · Sign in
**What the user gets:** a landing page and sign in with Clerk. Shifts need an account; the Demo stays open to everyone.
- Follow our designer's pages in `prompt-assets/night-shift-pages.html`: Landing and Sign up. Sign in uses the sign-up look. Build them from the F0 components and tokens; add a new component to `components/ui/` (and the `/design-system` page) when a page needs one.
- `proxy.ts` stays a bare `clerkMiddleware()`. Every page calls `auth.protect()`, every route handler checks the user itself (401). Public: `/`, sign in / up and the Demo.
- Use Clerk test emails (`+clerk_test`, code 424242) for test accounts.
- **On Railway, before the push:** both Clerk keys (I paste them) and the sign-in and sign-up addresses, on `web`. Without them, the build still passes and goes live, but every page breaks, even the home page and the Demo.

### F5 · Your apps, database and worker
**What the user gets:** a "Your apps" page where they add their own app (link + brief + "I own this app") and start its shifts, every run saved, and a shift that keeps going after the tab is closed.
- Follow the Dashboard page in `prompt-assets/night-shift-pages.html` for Your apps.
- Every app and run has an `owner_id` (the Clerk id), and every other row links to one run. Another user's app or run is a 404, never "access denied". Only the owner can stop a shift, and End shift stops only that one shift.
- Tables: apps, runs, testers, bugs, commands, browser_leases (exact columns are decided in the plan, with the user).
- The page only queues a run. `npm run worker` claims queued runs (`FOR UPDATE SKIP LOCKED`), runs the crew and writes progress. The page reads the state every 2 s. Clicks (Take over, Hand back, End shift) go through the `commands` table.
- The web and the worker talk only through the database.
- The worker runs many shifts at once, each on its own. A slow or stuck shift never holds up another.
- The browser pool moves to `browser_leases`, one pool for the whole account, with a heartbeat. Leases expire if a worker dies. Fair order: the shift holding the fewest browsers gets the next free slot, then the oldest wait. A waiting tester shows "Waiting for a free browser, N ahead".
- Two workers must be safe: claim with `FOR UPDATE SKIP LOCKED`, and clean up only your own runs, or runs with no heartbeat for `RUN_STALE_SECONDS`.
- Per-user start cap: at most `MAX_ACTIVE_SHIFTS_PER_USER` active shifts (start with 2). Night runs don't count.
- The Demo stays outside all of this: it never touches the database, the queue or anyone's runs.
- A repeat Start within a few seconds returns the same shift. A database error never crashes the worker.
- The web and the worker will be two machines on Railway, so the web can't read the worker's disk: reports and screenshots go to Postgres.
- `npm run db:migrate` and `npm run worker` also run without a `.env.local` file (`--env-file-if-exists`), because Railway has none.
- **On Railway, before the push:** add Postgres, give `web` its `DATABASE_URL`, and make `web` run the migrations before each deploy (its pre-deploy command). The live database starts empty.
- The worker runs only on this computer until F8. Don't start a shift on the live link: it would wait in the queue with nobody to run it.

### F6 · Safe payments
**What the user gets:** the Regular reaches checkout and asks "Pay $X on Stripe test mode?". Approve, and it pays with the test card and checks the booking. Deny, and nothing is paid.
- Only the Regular pays, set in code, never by the brain. Every other tester stops before payment.
- No answer within `HAND_WAIT_MINUTES` means Denied. One payment ask per run.
- A checkout with no card form usually means the item is no longer available (on Driftwood: the room was just booked). Say so, not "not in test mode".

### F7 · The morning report
**What the user gets:** one page per shift: unique bugs, each with steps, expected vs actual, severity, screenshot, a replay that jumps to the moment it happened, and a "Copy fix prompt" button. Plus the cost.
- One brain call merges bugs by root cause. Our code keeps the highest severity and each original report.
- Replays play on our page through the Session Replay API. The API key stays on the server.
- Cost shows the brain, Stagehand (Model Gateway) and the total.
- Fix prompts never mention Night Shift.

### F8 · Production deploy
**What the user gets:** the whole app live. Shifts run on Railway, even when this computer is off.
- `web` and Postgres are already in our Railway project. Use that same project, never a new one.
- Add `worker`: same repo and branch, always on, no public link. It gets only the variables it needs. I paste the Browserbase and OpenAI keys. `worker` gets both. `web` gets only the Browserbase key, for the replays.
- Create `worker` empty, set its settings and variables, then connect the repo. Its first start then has everything it needs.
- Before the worker starts, check that no old run is waiting in the live queue, or it becomes a real shift.
- Start commands run our program directly with `exec` (like `exec node --import tsx scripts/worker.ts`), never through `npm run`: npm doesn't pass on the stop signal, so the worker couldn't close its browsers.
- Give the worker enough time to close its browsers when it stops. `web` gets a health check. Pin the Node version in `package.json`.
- `docs/deploy.md` records every service, setting and variable name, never a value.
- **Done when:** `web`, `worker` and Postgres are green, sign up, Your apps and the Demo work on the live link, and a restarted worker stops cleanly. No real shift.

### F9 · Night shifts
**What the user gets:** pick a time (like 2 AM in your time zone), and wake up to a report.
- `nightly` is an hourly Railway cron. It only queues one run per app whose time has come, then exits. The worker does the rest.
- Night runs are unattended: nobody can take over, so testers skip what needs sign-in, unless a saved login exists.
- Saved login: one Browserbase Context per app, saved only by our code after a sign-in hand back. Testers load it read-only. Never store cookie values.
- Nobody pays at night unless the user turned on "Pay at night with test cards".
- **On Railway:** push the code first, then add `nightly` with only the variables it needs and no public link. Check that one hourly round runs and exits cleanly.

## Building from designs
- When a feature names a design, match its layout, spacing, type, colors and copy, and map every value to an F0 token. If a value has no token, add the token first, never a raw value.
- If a design shows something we don't have (photos, logos, numbers), ask first, then drop it or use a clearly marked placeholder. Never invent data.
- After building, take Playwright screenshots at 1440 and 390 px, compare both with the design, list the differences, fix them and check again.
- New shared pieces go in `components/ui/` and onto the `/design-system` page.

## Copy
- Say "AI testers" or "a QA crew" that uses real browsers. Use only these words for what the app does.
- Never invent numbers. If a design shows something with no real data, drop it or write honest copy.

## Secrets
- Keys live in `.env.local`, and in Railway's variables for the live app. Never read, print or commit them. `.env.example` lists the keys with empty values.

## How we build features
1. **Understand.** Read the feature here, the code involved, the docs (Browserbase and Stagehand MCPs, the Next.js docs in `node_modules/next/dist/docs/`), and any named asset in `prompt-assets/`.
2. **Ask.** Use the question panel, 2 to 4 options, recommended first, all at once.
3. **Plan.** Copy `prompts/TEMPLATE.md` to `prompts/NN-feature.md`. Start it with the short "On screen" paragraph. Wait for approval. Write no app code before that.
4. **Build** step by step, checking and committing each step.
5. **Check.** Lint, type check, build, Playwright screenshots at 1440 and 390 px, using the Demo. Close Playwright after every check, keep one dev server. Real browsers only as the Free plan line in "Stack" says.
6. **Report** (below).
7. **Close out.** Write the Result in the plan and propose AGENTS.md updates. Ask before saving.
8. **Ship.** When I say it's good: add what Railway needs, merge into `main`, push, and check the deploy as "Railway" says. A feature is finished when it's live and green.

- **Every command you ask me to approve has a short plain-English description, no exceptions.**
- Before any command that needs my permission, write in the chat:
  ### <short headline, e.g. Save the starter files>
  - What it does: one plain sentence.
  - Why we need it now: one plain sentence.
  Then run that command on its own.
- Ask before adding a dependency or service, changing a table that holds data, deleting data or deploying.
- A one-sentence change, or a prompt starting with "Just do it", skips the plan.

## Report
End every change with these, short, and leave out empty ones:
- **Done.** One sentence.
- **What I tested.** Each check with ✅ or ❌ and its proof.
- **You need to.** What only the user can do.
- **Test it yourself.** Numbered steps, ending with "Expected: …".
- **Live.** After a push: is each service green or red, and does the live link open?
- **Notes.** Costs (browser minutes, AI dollars) and follow-ups.

## Known gotchas
- Model Gateway doesn't serve `claude-sonnet-5-5`, so Stagehand uses `anthropic/claude-sonnet-4-6`. Ignore the model in `docs/stagehand-rules.md`, and its example that passes `OPENAI_API_KEY` to Stagehand: that skips the Gateway.
- In `extract`, use `z.url()` for links: `z.string()` returns element IDs.
- Send page checks to the browser as plain strings: compiled functions get a `__name` helper that throws in the page.
- Keep crew packages in `serverExternalPackages` (next.config.ts).
- `keeperPage: false`, so Live View always shows the app.
- Clerk leaves hidden inputs: count sign-in and code screens only when visible. Payment detection counts hidden elements too.
- Never iframe `browserbase.com/sessions/<id>`: it redirects to sign-in. Use the Session Replay API.
- Never give a spacing token and a width token the same name in `app/globals.css`: Tailwind picks the spacing one (`max-w-page` became 28 px).
- Dates are formatted in the browser: the server runs in UTC.
- On Windows, Git Bash turns values that start with `/` (like `/sign-in`) into a folder path before the Railway CLI sees them. Set them from PowerShell and read them back.
- The Railway CLI can report success and save nothing. Read every setting back.
- The Railway trial allows 5 services across all your projects together. The error may only say "An unknown error occurred".

## Commands
- `npm run dev` · `npm run lint` · `npx tsc --noEmit` · `npm run build`
- `npm run tester <role>`: one real tester (added in F1).
- `npm run lead`: the Lead only, scout and plan with no testers (added in F1).
- `npm run worker` (F5) · `npm run nightly` (F9) · `npm run db:generate` / `npm run db:migrate` (F5)
- Driftwood clears paid test bookings by itself, 15 minutes after payment, whenever a guest opens checkout.