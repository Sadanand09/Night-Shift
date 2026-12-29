# 00 · Design system

Status: approved
<!-- review → approved → done. Only the user approves. -->

## On screen
Before we build any real page, we build the pieces every page is made of. Every color, font and size from our designer's image gets a name, and lives in one file. Buttons, tags, inputs and cards use only those names. So if we change amber once, it changes everywhere. We finish with one page that shows every piece, next to the designer's image.

**Request:** "Implement F0 · Design system per AGENTS.md."

## Goal
Nothing new for a Night Shift user yet, apart from a home page heading in the new look. For us: every later page is put together from ready-made pieces that already match the design and already handle hover, focus, pressed and disabled.

## Out of scope
- Real app pages, the landing page, any crew code.
- The "Time's up", "Stopped" and "Waiting for a free browser" pills (F1).
- A working toast queue, real navigation links, a real Live View. These pieces only show what they are given.
- New dependencies, Railway changes, a light theme.

## Decisions
**Answered**
- **Amber: match the image.** Solid amber means "you're needed" only. The Paused pill and the MEDIUM tag keep the image's faint amber tint, and the hero caption and spacing squares keep their amber. This exception goes into AGENTS.md at close-out.
- **Extra pills: in F1.** Only the five pills F0 lists.
- **Top bar, speech bubble, STEP and CACHED tags: real components.** Links and text are passed in. The links on the design system page are samples and go nowhere.
- **Home page: restyle the heading.** Same words, Fraunces on the night background.

**Defaults**
- **Where values come from:** the image wins. Where it can't give an exact number (glass, borders, shadows, hover colors), we use the designer's own CSS in `night-shift-drone.html`, then `night-shift-pages.html`. The two differ slightly (panel border 17% or 16% white); the office file wins because its glass is the "14→5%" written on the image.
- **Commuter is `#CF8873`.** The image shows "Needs you" in its place; both HTML files agree on this value.
- **The blue STEP 14 tag is the "replay" tag** from the F0 list, showing its step.
- **Tailwind's own colors, type sizes, radii and shadows are switched off,** so a name that isn't ours, like `bg-red-500`, does nothing.
- **A lint rule blocks raw values** in `app/` and `components/`, so the rule holds after F0 too.
- **Icons are small inline SVGs.** No icon package for a handful of icons.
- **Inputs use 16 px text on phones.** Below that, iPhones zoom in when you tap a field.
- **Sample content comes from the image** and appears only on the design system page. No component has sample text inside it.

## Design
- **Principle:** one source of truth. A value is written once, as a token in `app/globals.css`, and everything else uses its name.
- **Flow:** token → Tailwind class → component in `components/ui/` → `/design-system` page. No [browser], [AI call] or [database] steps.

**Tokens**

| Group | Tokens |
|---|---|
| Base colors | night `#0B0A09`, paper `#F7F4EF`, amber `#FFB560`, green `#86D9A9`, red `#FF7F6B`, replay blue `#86B4FF` |
| Text | paper, dim (64%), faint (42%), ink on paper, ink on amber |
| Crew | regular `#8FB59A`, skeptic `#D9A04A`, accountant `#79A6A3`, commuter `#CF8873`, lead `#E3A55C` |
| Glass | panel and strong fills, border, top edge light, shadow, blur 24 |
| Type | Fraunces: hero, display 34/300, now line 19/400. Inter: title 15/600, body 13/400, small sizes for buttons and tags. JetBrains Mono: labels, codes |
| Shape | spacing 8, 16, 24, 32; radii 12, 20, pill, plus the small ones for tags and keys |
| Motion | one easing curve, one pulse; both off when the user asks for reduced motion |

**Components** (`components/ui/`)

| Piece | States |
|---|---|
| Button (primary, amber, ghost; normal, small, large pill), icon button | hover, focus, pressed, disabled |
| Status pill | Queued, Working, Needs you, Paused, Done |
| Tags | LIVE, replay / STEP, ended, CACHED; HIGH, MEDIUM, LOW |
| Input, textarea, checkbox | hover, focus, checked, disabled |
| Segmented tabs | selected, hover, focus, disabled, with a count; arrow keys move between tabs |
| Avatar, crew chip | each tester's color, "needs you" ring |
| Glass panel, live tile, bug card, approval card, code box | their buttons carry the states |
| Toast, speech bubble, keyboard key, top bar | with and without an action; current link |

Only the pieces that need clicks or keys run in the browser as client components (tabs). The rest are plain server components that pass clicks through.

**The page.** `/design-system` follows the image: top bar, hero beside the live tile, colors beside type, then rows of three and four panels. The image is 1600 px wide, so at 1440 the same layout is slightly tighter. On a phone everything stacks in one column. The states the image doesn't show (pressed, disabled inputs) go in one extra "More states" panel at the bottom.

- **Rules touched:** none of the ten. This opens no browser, makes no AI call and stores nothing. The approval card only draws "Approve" and "Deny"; the payment guard is built in F6.
- **If it fails:**
  - Google Fonts can't be reached during a build: the build fails and Railway keeps the last good version live.
  - The page is opened in production: it calls `notFound()`. We check for a real 404 status, not only the 404 text.
  - A raw value slips in: lint fails.

**Known trade-off:** the design's faint text (42% paper) is low contrast for small labels. We match the image, and use it only for secondary text, never for something the user must read to act.

## Cost
0 browser minutes, $0 of AI. All checks use local Playwright.

## Steps
Work happens on a branch, `f0-design-system`, with one commit per step.
- [x] 1. Tokens in `app/globals.css`, the three fonts in `app/layout.tsx`, page title and description, home heading. (check: the home page shows Fraunces on night at both sizes)
- [x] 2. The lint rule for raw values. (check: it fails on a planted `#fff` and `p-[13px]`, passes without them)
- [x] 3. Small pieces: buttons, pills, tags, key, avatar, crew chip, input, textarea, checkbox, tabs. (check: type check and lint)
- [x] 4. Bigger pieces: panel, top bar, live tile, bug card, approval card, code box, toast, speech bubble. (check: type check and lint)
- [x] 5. The `/design-system` page and its production 404. (check: opens in dev; 404 from `next build` + `next start`)
- [x] 6. Compare with the image, list the differences, fix, compare again. (check: the list of what is left)

## Checks
- `npm run lint`, `npx tsc --noEmit`, `npm run build`.
- Playwright screenshots of `/` and `/design-system` at 1440 and 390 px, plus one at 1600 px, the image's own width, for a like-for-like comparison.
- At 390 px, the page is no wider than the screen.
- Keyboard: Tab reaches every control with a visible focus ring; arrow keys move the tabs.
- `/design-system` returns status 404 in a production build, and `/` returns 200.
- **Proves the principle:** change the amber token once, and the button, pill, toast, approval card and code box all change with it. Then put it back.

## Result
**Shipped:** the tokens, the three fonts, the lint rule, every component in the plan, the `/design-system` page (404 in production) and the restyled home heading. 0 browser minutes, $0 of AI.

**Changed from the plan**
- The color codes shown on the page are read from `app/globals.css`, so the page can't show an old value.
- Inputs also have an error state, because F1 needs one for "Your app didn't load".
- `.playwright-mcp/` is in `.gitignore`, because Playwright saves its screenshots there.

**Differences from the image that are left**
- At 1440 px the bug title and the speech bubble wrap to two lines. The image is 1600 px wide.
- The arrow in "14→5%" is longer: our copy of JetBrains Mono has no arrow, so another font draws it.
- The background glow stays with the screen while you scroll. In the image it sits at the bottom of the page.
- The "More states" panel is ours.
