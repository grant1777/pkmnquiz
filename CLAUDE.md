# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

**Kanto Recall** is a **mobile-first**, static, single-page study tool for memorizing the names of the original 151 Pokémon. It's hosted on **GitHub Pages**, with no build step, no framework and no backend. The only external resources are Google Fonts and Pokémon sprite images from the PokéAPI sprites repo (see "Sprites"). It began as a single-file Claude artifact. The original is kept untouched in `reference/Kanto Recall.html` (with a text dump in `reference/Kanto Recall.md`). Treat it as history, not as something to edit.

## Files

| Path | Role |
| --- | --- |
| `index.html` | Markup for all four views, header + tab bar, record sheet and toast. Loads `css/style.css`, then `js/sprites.js` and `js/app.js` (both deferred, in that order). |
| `css/style.css` | All styles, mobile first. The comment at the top is the design brief. |
| `js/app.js` | Everything else: data, state, persistence, routing, all view logic. Wrapped in one `{ … }` block so nothing leaks to `window`. |
| `js/sprites.js` | **Generated**: the sprite index (`window.KANTO_SPRITES`). Don't edit by hand. |
| `scripts/build-sprites.mjs` | Node 18+ script that calls PokéAPI for #1–151 and writes `js/sprites.js`. |
| `favicon.svg` | Blue lens on red, matching the header lens. |
| `.nojekyll` | Makes GitHub Pages serve files as-is. Keep it. |
| `reference/` | The original artifact. Not linked from the site. |

## Commands

- Run locally: `python -m http.server 8000`, then open http://localhost:8000 (opening `index.html` directly also works).
- JS syntax check: `node -e "new Function(require('fs').readFileSync('js/app.js','utf8'))"`
- Rebuild the sprite index: `node scripts/build-sprites.mjs` (one PokéAPI request per Pokémon, so 151 in total). Run it only when the index needs to change, and commit the output.
- There is no test suite or linter. Verify changes in a browser, **phone width first** (about 390×844 with touch emulation), then tablet (600px+) and desktop (860px+). Check each view in light and dark mode.
- Deploy: push to `main`. Pages serves from branch `main`, folder `/ (root)`. Keep all asset paths **relative** (no leading `/`) so the site works under `https://<user>.github.io/<repo>/`.

## Views and routing

Hash routing: `#home`, `#quiz`, `#ranks`, `#stats` → `section#v-<name>` gets `.on`, and the matching `#nav a` gets `.on`. Home is the Name all 151 game, and an empty or unknown hash (including old `#log` links) falls back to `home`. Arriving at `#home`, or leaving it mid-round, always shows the menu (`showGame(false)`). `route()` handles navigation. `renderAll()` re-renders every view after state changes.

- **Home** (`#home`, section `#v-home`) is Name all 151, in two screens.
  - **Menu** (`#l-menu`, `renderMenu()`): title, the type chip row, a big green **Play** button (reads **Resume** when that type's round is in progress, with progress and time under it), KPIs over the saved round history (rounds played, accuracy = named ÷ total, best round, missed), **Recent rounds** (last 10: type, date, x/N with an accuracy bar, time, and a collapsible list of missed Pokémon) and **Missed most often** (top 16 across the history).
  - **Game** (`#l-game`, `showGame(true)`): the timed recall round, "pkmnquiz style". It has a Menu button; leaving pauses the timer, and the timer only runs while the game screen is showing (`playing`). Play after a finished round starts a fresh one. The results panel offers Quiz my misses, Play again and Menu.
  - The chip row (`#l-type`, on the menu, one horizontal scrolling row on phones) picks **All 151** or one of the 17 types (`LT`; a dual-type Pokémon is in both pools, `ofType(t)`/`pool()`/`inPool(n)`). In a type round all 151 tiles stay in place but the ones outside the type are blacked out (`div.off`), the count reads x/N for that type, and a real name of another type is turned away ("X isn't Fire-type."). Each type keeps its own saved round and timer; switching type pauses the current one (`setLT()`).
  - The grid is 9 per row (max 640px wide), one small round bubble per Pokémon drawn as an empty greyed-out ball (`.bub.ball`, pure CSS), or showing its dex number when the "Show numbers" switch is on. Naming a Pokémon replaces its bubble with its sprite. Names are never shown in the grid; they appear only in the tile's tooltip and aria-label. The "Reveal shadows" switch shows each unnamed Pokémon's dark silhouette (`div.sh`) instead of its ball. After Give Up, missed Pokémon show as faded grey sprites.
- **Quiz** (`#quiz`): setup → run → done. Setup picks Order, Length and Clue over all 151 (type drilling lives in Name all 151). The run shows a dex number and type chips (plus a silhouette if Clue = "Add silhouette"), and the user types the name. The sprite is revealed after answering. On phones the preview and Start button (`.startbar`) stay pinned above the tab bar. "Quiz my misses" from a recall round starts a forgot-list quiz.
- **Rankings** (`#ranks`): table of all 151 with search, sort and tier filter. Clicking a row opens the record sheet.
- **Stats** (`#stats`): KPIs, mastery stack bar, last 14 days, most forgotten, recent activity, backup/restore/reset.

## Data

- `RAW` is the 151 entries as `Name:t1 t2|…` in dex order, parsed into `DEX = [{n, name, types}]`. `DEX[n-1]` is dex number `n`.
- `TY` maps two-letter type codes to `[label, color]` (`no` Normal, `fi` Fire, `wa` Water, `gr` Grass, `el` Electric, `ic` Ice, `fg` Fighting, `po` Poison, `gd` Ground, `fl` Flying, `ps` Psychic, `bu` Bug, `ro` Rock, `gh` Ghost, `dr` Dragon, `st` Steel, `fa` Fairy).
- Types follow **current** typings (e.g. Clefairy is Fairy, Magnemite is Electric/Steel), not Gen 1 originals.

## Sprites

- The site **never calls PokéAPI at runtime.** `scripts/build-sprites.mjs` calls `https://pokeapi.co/api/v2/pokemon/{1..151}` once and stores two URLs per Pokémon in `js/sprites.js`: `sprites.front_default` (96px pixel sprite) and `sprites.other["official-artwork"].front_default`. They're stored relative to `base` (`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/`). PokéAPI's fair-use policy asks clients to cache rather than re-request, which this does.
- In `app.js`: `spr(n)` gives the pixel sprite URL, `art(n)` the official artwork, and `sprImg(n)` a small lazy `<img class="spr-s">`. If `sprites.js` is missing, both helpers fall back to the known URL pattern. A capture-phase `error` listener adds `.noimg` to any image that fails to load, which hides it.
- Where sprites appear: the recall grid (replacing a ball once that Pokémon is named or missed, or as a silhouette with "Reveal shadows" on), the quiz screen, rankings rows, the record sheet (official artwork), the quiz "still shaky" list and Stats "most forgotten".
- **The quiz must not leak the answer.** With Clue = "Number & types" the sprite is `display:none` (`.hid`) until answered. With Clue = "Add silhouette" it's blacked out (`.sil`). `showCard()` sets the class without a transition so the next card never flashes; only `.rev` (the reveal) animates. Image URLs contain the dex number, never the name. Keep it that way.
- Pixel sprites have about 25% transparent padding, so they're drawn larger than their box with negative margins and `image-rendering:pixelated`. In the recall grid, `trimSpr()` instead crops each sprite to its content on a canvas (cached in `TRIM` as a data URL) so every Pokémon fills its tile equally; if the image can't be read it falls back to the raw sprite with `.raw`.
- Don't add cries, logos or other official assets beyond these sprites.

## State and persistence

Everything persists in `localStorage`; there is no server. The Claude-artifact cloud sync (`window.claude.use('db')`) was removed for GitHub Pages. The header label "Saved on this device" is now static.

**Progress `S`**, key `kanto-recall-v1`:
```
{ v:1, updated, rounds, quizzes,
  hist: [ { t, g, n, of, ms, m:[dexNo] } ],  // finished recall rounds: when, type ('all' or code), named, out of, time, missed; capped at 30
  p:    { [dexNo]: { pts, ok, miss, last } },
  days: { "YYYY-MM-DD": { r, w } },          // right / wrong per local day
  log:  [ { t, n, k:'ok'|'miss', s:'quiz'|'round'|'manual', d } ]  // capped at 300 }
```
**Settings**, key `kanto-recall-prefs`: `{ m, l, c, g, n, s }`. These are the last chosen quiz order, length and clue, the recall round type (`g`, `all` or a type code), and the recall grid's "Show numbers" and "Reveal shadows" switches. (An old `t` field from the removed quiz type filter is ignored.) They're restored on load.

**Current round `R`**, key `kanto-recall-round` for All 151 and `kanto-recall-round-<type>` (e.g. `kanto-recall-round-fi`) for a type round; `cleanR()` drops dex numbers outside that pool: `{ got:[n], missed:[n], start, done, acc, seg, updated }`. The timer only runs while the page is visible: `acc` is banked milliseconds, `seg` is when the current running stretch began, and `visibilitychange`/`pagehide` pause it.

Rules:
- **All loaded data passes through `clean()` / `cleanR()`**, which whitelist and coerce fields. This covers localStorage reads and backup restores. If you add a field to `S` or `R`, add it there too, or it is silently dropped on the next load.
- Keep the storage keys and the shape backward compatible: users have progress saved under them. If a breaking change is unavoidable, bump `v` and migrate inside `clean()`.
- Every state change goes through `record(n, ok, delta, src)`, then `save()`, then `renderAll()`. `record` updates `p`, `days` and `log` together. `finishRound()` also appends to `hist`.

## Scoring and tiers

| Event | Points |
| --- | --- |
| Quiz correct | +10 (+5 if a hint was used) |
| Quiz missed / "I don't know" | −8, and the card is re-queued 4 cards later (once per card) |
| Recall round: named | +2 |
| Recall round: missed (on finish / Give Up) | −10 |
| Record sheet "I knew it" / "I forgot it" | +5 / −10 |

Tier from points: no answers → `new` (Not seen) · `pts ≤ −10` → `blank` · `< 10` → `shaky` · `< 40` → `learning` · otherwise `locked` (Locked in).

`weakSort` orders by points ascending, then misses descending, then dex number. It drives "Weakest first" and the Rankings order.

## Name matching

- `norm()` lowercases, maps ♀→`f` and ♂→`m`, then strips everything but `a–z` (so `Mr. Mime`→`mrmime`, `Farfetch'd`→`farfetchd`).
- **Quiz** accepts small typos using Levenshtein distance (`lev`): up to 2 edits for names of 9+ letters, 1 edit for 5–8, and an exact match below 5. Plain "nidoran" counts for #029 and #032.
- **Recall round** needs an exact normalized match via the `NAMES` map. "Nidoran" fills #029 first, then #032. Only names in the round's type pool count. If a typed name is a prefix of a longer name not yet found (Mew/Mewtwo, Pidgeot/Pidgeotto, Kabuto/Kabutops), it's still accepted instantly. Once found, typing it again doesn't clear the input or say "Already got" while that longer name is still unfound, so you can keep typing (Enter still shows "Already got").
- Hints: the first press shows the letter shape and count; the second adds the neighboring dex entries. Max 2.

## Code style

- The JS is deliberately compact: short names (`$`, `S`, `R`, `Q`, `pad`, `norm`), dense one-liners, sections marked `// ---------- name ----------`. Match the surrounding style in small edits. Don't reformat the whole file unless asked.
- Plain browser JS (ES2020+), no modules, no build, no npm packages. Keep it that way unless asked.
- Views render by assigning template strings to `innerHTML`. Only interpolate trusted values (`DEX` names, numbers, `TY`/`TIERS` constants). Never interpolate raw user input; use `textContent`.
- Destructive buttons (Give Up, Reset round, Reset all progress) use a two-tap confirm that disarms after 4 s. Follow that pattern rather than `confirm()`.

## Design

From the brief at the top of `style.css`: playful but drill-focused, a study tool that feels like a handheld dex. It has a red header band with a blinking blue lens, dark "screen" panels inside red bezels, and a yellow accent.

- Colors are CSS variables in `:root` using `light-dark()`, and both color schemes must work. `--red #e3350d`, `--yel #ffcb05`, `--blue #3b9cff`. Tier colors: `--t-blank` red, `--t-shaky` orange, `--t-learning` yellow, `--t-locked` green.
- Font: **Rubik** everywhere: 700 weight for headings, big numbers and `.px`, regular for body text. (The pixel font Pixelify Sans was dropped because it was hard to read.)
- **Mobile first.** Base styles are the phone layout. Add larger-screen styles inside `@media(min-width:600px)` (tablet) or `@media(min-width:860px)` (desktop), never the other way round. The only `max-width` query is the `.hide-s` utility. Hover styles live under `@media(hover:hover)`.
- Phone layout: a fixed bottom tab bar with icons (`nav`, which respects `env(safe-area-inset-bottom)`), a compact header, single column, and the record sheet as a bottom sheet. From 600px the nav moves into the header as tabs (icons hidden, `.lg` label text shown) and the sheet becomes a centered dialog. From 860px the Quiz and Stats layouts go two-column.
- Tap targets are at least 44–48px. Inputs are at least 16px so iOS doesn't zoom. Inputs set `enterkeyhint`, `autocapitalize=off`, `autocorrect=off` and `spellcheck=false`. `viewport-fit=cover` is set for notched phones.
- `--hdr` holds the sticky header height. `app.js` keeps it exact with a `ResizeObserver`, and the recall input bar (`.pq-row`) sticks at `top:var(--hdr)`. `--tabbar` sizes the space reserved for the bottom bar.
- `prefers-reduced-motion` disables transitions and animations.

## Legal

This is an unofficial fan study tool. Keep the README disclaimer and the PokéAPI credit, and don't present the site as official or use Pokémon or Nintendo logos or branding.
