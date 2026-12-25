# Status and dates for the model directory

State: built on 24 December 2026.

Agreed by the author on 24 December 2026, with every recommendation under
_Decisions that are yours_ accepted. Drafted on Fable 5.2, attacked by two
reviewers, and revised from their findings on Opus 5.6.

## Context

The directory's status column (current, superseded, retired) is its least
reliable. Two sessions drafted 384 of the same models without seeing each
other's work, and they disagree on the status of 80. The dates makers have
announced, 35 endings and 11 price changes, are written only in prose, where
nothing can list them or notice when they pass. And the Skills size guide names
three models the directory now marks superseded, which the build cannot see.

The outcome: statuses checked wherever there is evidence they are wrong;
announced dates typed, listed and held by the build, so the next update is told
what has gone stale; and a size guide that cannot name a superseded model.

## What a reader and the author get

1. **End of service.** A hosted model can carry `ends`: the date its maker gives
   for the end of its service, as a day, a month or a year. Its details panel
   and Markdown edition say "End of service: 14 January 2027". The page never
   says "last day", since makers do not say whether the day itself is included.
2. **Price changes.** A model whose price names a date carries it as
   `priceChange`. Some prices name the old price's last day and some the new
   price's first, so the field means only "the date the price text names".
3. **A list of announced dates** on `/models/` and in its Markdown edition:
   every model not retired with an `ends` or a `priceChange`, soonest first, 42
   rows today. Draft title: "Dates makers had announced by 24 December 2026",
   the day taken from `checked`. Two kinds of row:
   - 14 January 2027: GPT-4o, end of service.
   - 17 May 2027: MAI-Code-2, price: "$1 / $5 per million tokens from 17 May
     2027, with a lower introductory rate until then".
4. **The build keeps the diary.** Nothing reads a clock. When `checked` moves
   forward, the build stops once, with the whole list of models whose end has
   passed and are not marked retired and prices whose date has passed.
5. **The size guide names current models,** and the build holds it to that.
6. **`npm run models:diff -- <revision>`** sets the directory beside an earlier
   revision of itself, field by field. A report, not a gate.
7. **The disagreements are looked up** (decision 1), and a status changes only
   where a maker's page settles it.

The list ages quickly: 15 of its 42 dates fall by 31 December 2026 and 26 by 31
January 2027. Moving `checked` to 1 January would stop the build on 15 entries.
That is the feature working, and it means an update is due in early January.

## Where it stands now

Measured on 24 December 2026 from the file at 60ce815 and git.

| What                                                       | Figure                                                                       |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Models; hosted; retired and hosted                         | 2,404; 774; 222                                                              |
| The other draft (`98483b9`; base `39858be`)                | 668 models                                                                   |
| Drafted twice, against the merge's first parent, `4a1d55e` | 384; status differs on 80                                                    |
| The 80, as first parent / other draft                      | retired/superseded 26, superseded/current 36, current/superseded 11, 5, 1, 1 |
| The same rule against today's file                         | 443; status differs on 82 (adds Pika 1.0 and Palmyra Large)                  |
| The other draft's names against today's file               | 506 the same, 18 spelled differently, 47 sharing a source, 97 unpaired       |
| Announced dates held only in prose                         | 47: 35 endings, 11 price changes, 1 change of default                        |
| Endings that are a model's own                             | 31                                                                           |
| Price changes                                              | 11: 6 name a day, 5 say "until the end of 2026"                              |
| Prices of the 222 retired hosted models                    | 175 "No longer sold", 46 "Was …", 1 with none                                |
| Open models marked retired                                 | 14, 11 of them because a page refused a fetch                                |
| Size guide's examples marked current                       | 0 of 3                                                                       |
| Unit tests in the repository                               | none                                                                         |

## Decisions that are yours

1. **Who settles the statuses.** Recommended: Claude looks up about 165 entries
   on makers' own pages, with agents on `sonnet`: the 80 disagreements, the 14
   retired open models, the 42 dated claims, and up to 32 hosted models marked
   retired on thin evidence (27 whose notes name no ending, 5 that say only
   "deprecated"). Some overlap. Evidence goes in
   `plans/status-and-dates-evidence.md`. The cheaper course: the tool's report
   only, dates typed from the notes as they stand, and status left to you.
2. **The size guide's three.** Recommended: Claude Haiku 5.5, Claude Sonnet 5.6
   and Claude Opus 5.6, like for like. All are current with no published size,
   so the guide's sentence about parameter counts stays true.
3. **The first unit tests.** Recommended: `node --test`, no dependency, in the
   quick check. A date rule that is wrong passes in silence.
4. **The project file first.** Recommended: add the kit's two missing headings
   to `CLAUDE.md`, _What is not held_ and _How a change lands_, with the kit's
   defaults (a merge commit; nothing pushed or opened without asking; stale
   after 30 days), and otherwise correct only the lines this work touches.

The look of the list was decided on a picture on 24 December 2026: below the
pictures, after _About this directory_, open, with the models grouped under each
date.

## Acceptance criteria

1. `ends` is `YYYY`, `YYYY-MM` or `YYYY-MM-DD`; `priceChange` is `YYYY-MM` or
   `YYYY-MM-DD`. Anything else is refused, a 30 February included.
2. The build stops when `ends` is on open weights; is before the release; is not
   in the notes in words; is wholly before `checked` on a model not retired; or
   is wholly after `checked` on a retired one. A month or a year has passed only
   once all of it has.
3. "In words" matches a whole date: "4 January 2027" is not found inside "14
   January 2027", and a month or year is refused where the notes give that same
   period more exactly. The same holds for `priceChange` and the price.
4. The build stops when `priceChange` is on a retired model, has no price that
   contains it, or is wholly before `checked`; and when a price names a date not
   wholly before `checked` with no `priceChange`. A past date in a price stands.
   The forms read are a day, month and year; a month and year, long or short; a
   quarter; an ISO date; "the end of" a year; and a year after until, from, to
   or by.
5. "No longer sold" needs status retired, and a retired hosted model's price, if
   it has one, is "No longer sold" or starts "Was".
6. Overdue dates are gathered and thrown once, as one list.
7. An unknown top-level key of `models.json`, or a missing title or sentence for
   the list, stops the build.
8. A details panel shows "End of service" first among its facts exactly where
   the file has `ends`. The Markdown edition says the same.
9. The list holds exactly the rows the file gives, ordered by the last day of
   each date, the more exact first on a tie, then by name. With a filter hiding
   the model, its link still shows the list view, clears the filter and lands on
   the row, tried on the first and last links at 1440px and 390px. The list is
   whole without JavaScript, and absent when there are no rows.
10. `models.csv` and `models.json` end with `ends` and `priceChange`.
11. Every status cell and status filter shows what the file says. Nothing holds
    this today.
12. The build stops when a size-guide example is missing, does not chat, is not
    current or has a parameter count.
13. `models:diff 98483b9 --ours 60ce815` reports 506, 18, 47 and 97, and
    `models:diff 98483b9 --ours 4a1d55e --base 39858be` reports 384 and 80 (26,
    36, 11, 5, 1, 1). The same run twice writes the same bytes.
14. Every status changed and every `ends` typed has a row of evidence: address,
    day, and what the page says. A `priceChange` is typed from the price already
    published, since it adds no claim, and is marked confirmed or unconfirmed.
    Pages that refused are listed.

## The look-ups

Agents read pages and download nothing. A request carries a model's name and
nothing about the author or the project.

- **Hosted.** Retired only where its maker says it is no longer served.
  "Deprecated" alone is not retired. Superseded needs its successor named.
- **Open weights.** A model retired only because a page refused goes back to
  superseded, or current if nothing followed it, unless its maker says it
  withdrew the weights. The notes keep the refusal, and copies held by others do
  not decide it.
- **The price follows the status.** A model that stops being retired needs its
  price looked up again, or left out; one that becomes retired takes "Was …" or
  "No longer sold".
- **Dates.** An `ends` that cannot be confirmed stays in the notes and is
  listed. The five "until the end of 2026" prices are reworded with the day.
- **Unpaired names.** Read on 24 December 2026: all 144 are here under another
  name or in a combined entry, and none is missing. As planned, the 47 and the 97 are paired by reading. A model the
  directory lacks is reported, not added.
- **`checked` stays at 24 December,** since 165 of 2,404 is not a check of the
  directory. Statuses are recorded as of that day, and a sentence in `about`
  says which entries were looked up and when.
- **Before anything is applied,** this session reads fifteen rows against their
  pages itself.

## Files and interfaces

- **`src/dates.mjs`, new:** `isDate(iso)`, `period(iso)` (first and last day, as
  text), `dateWords(iso)`. `MONTHS`, `longDate` and `longMonth` move here from
  `src/inline.mjs:237-246`, which re-exports them.
- **`src/models.mjs`:** `checkModels(raw)` split from `parseModels(dir)`, so a
  test needs no file. The two fields join `ALLOWED` (66), the rules join the
  loop (99-138), and `modelFacts` (57) puts "End of service" first.
  `comingDates(dir)` gives rows `{ on, what, model }`. A new top-level
  `dates: { title, about }` is checked as `views` is (89-94) and returned.
- **`src/skills.mjs:187-203`, `src/build.mjs:87-91`:**
  `sizeGuideFaults(examples, models, parameters)` returns a list of messages,
  and the build throws on any. `parameters` is from `src/timeline.mjs:779`.
- **`scripts/models-diff.mjs`, new,** shaped like `scripts/links.mjs`:
  `compare(ours, theirs, base)` exported. Flags `--ours` (default the working
  file), `--base`, `--field`, `--only`, `--mutate status`. "Drafted twice" means
  absent from the base and in both, or changed from the base on both sides.
  Names are matched exactly, then without case or punctuation with the plus
  spelled out, as `modelId` does. `git show` gets the revision as an argument,
  never through a shell. The report goes to `test-results/models-diff.md` and
  gives each model's status in today's file beside the two drafts'.
- **`src/directory.mjs`:** `dates(dir)`, a section after `notes(dir)` (201-207,
  235). Each row is an `li` with `data-what`, one `time[datetime]` and one link
  to `#${modelId(name)}`.
- **`src/editions.mjs:118-131`:** the same rows before the first model, only in
  the models branch, with absolute links.
- **`src/timeline.mjs:836`:** two names at the end of `FIELDS`.
- **`src/styles.mjs`:** `.directory-dates`, from existing tokens, in em.
- **`src/reader.js`:** untouched, since the list does not fold.
- **`scripts/audit.mjs`:** `FACTS` (1360) becomes functions of the model; the
  list and the status cells and boxes are compared with the file by the audit's
  own arithmetic; the downloads check (1744-1756) gains the columns;
  `longestLine` (478) gains `.directory-dates p` and `li`; Mutations `dates` and `modelstatus`.
- **`test/`, new:** `dates`, `models`, `skills` and `models-diff`, sharing a
  `directoryWith(models)` helper that gives the smallest valid file.
  `package.json` gains `test` and `models:diff`; `check:quick` runs `test`
  before the build.
- **Content:** `content/models.json` (statuses, prices, dates, `about`, and the
  slip "September 2509" in Qwen-Image-Edit-2511) and one item in
  `content/changelog.json`.
- **`CLAUDE.md`:** the promise and what holds it, the commands and mutations,
  the code layout, the line saying there are no unit tests, and the two fields
  under "Keeping the model directory up to date".

## Edge cases, by the project's checklist

- **Themes, forced colours:** no new colour, and nothing said by colour alone.
- **Settings and widths:** running text in em, inside the measure, so it
  reflows; `measure`, `reflow` and `spacing` run on it.
- **Keyboard, targets, screen reader:** each link has the usual ring; links
  inside a sentence are let off 44 by 44; a labelled section, a real list, and
  link text that is the model's name.
- **Without JavaScript:** the list whole and open.
- **Decoration:** the page grows by a block, so `decor` runs.
- **The data's own cases,** each a unit test: a day, a month and a year; the end
  of February in a leap year; a date on the checked day; a model with both
  fields; two overdue models at once; no rows.
- **Not reachable:** modules, grids of blocks, saved settings, deep dives, the
  contents spy, code blocks, the calculator, diagrams.

## Performance risk

Small, by estimate: about 12 KB on a 9.1 MB page and 110 KB on the
`models.json` download. `perf` before and after, two runs a side. `check:quick`
is timed before and after the unit tests join it.

## Not in this plan, and not held

- **End dates of the 222 already retired,** 119 of which have one in their
  notes. The field takes them, and they are the natural next step.
- **A date written only in the notes** is not seen by the build. Five stay so:
  Mercury, Mercury Coder, Meshy 7, HeyGen Avatar IV and Whisper large-v3. So do
  15 hosted models called deprecated with no date.
- **A second click on a link to a model since filtered out** does nothing, as
  now (`src/reader.js:917-928`).
- Cutoffs later than releases, adding models, the rest of what `CLAUDE.md` has
  fallen behind on, installing the guardrails kit, and the untracked `output/`.

## Parts

Built in order by the `builder` agent on `sonnet`, one part at a time. This
session judges the look-ups and reads each part before the next starts. Nothing
is committed until asked.

- [x] 0. The plan copied to `plans/`, and the two headings in `CLAUDE.md`.
      _Proved by:_ the state line; the diff; `prettier --check plans`.
- [x] 1. A mock of the list, in two places on the page, folded and open, at
      1440px and 390px. _Proved by:_ pictures put to the author, who chooses.
- [x] 2. `src/dates.mjs` and the test runner. _Proved by:_ `npm test`, each test
      seen failing first; `check:quick` timed.
- [x] 3. The fields and rules, with `dates` typed into `content/models.json` in
      the same part. The rule that a dated price needs a `priceChange` waits for
      part 6, since eleven prices break it today. _Proved by:_ a failing fixture
      for each rule; the build green on today's file.
- [x] 4. The size guide. _Proved by:_ the build seen stopping on Claude Haiku
      4.5, then green; `node scripts/editions.mjs`.
- [x] 5. `scripts/models-diff.mjs`. _Proved by:_ its tests; both runs of
      criterion 13; `--mutate status` moving the count by one.
- [x] 6. The look-ups, the file changed from them, and the rule held back from
      part 3. _Proved by:_ the evidence file; fifteen rows read again here; the
      build seen stopping on the eleven prices, then green.
- [x] 7. The page, the Markdown edition, the downloads and the audit. _Proved
      by:_ the new clauses seen failing first; `npm run audit -- --only
directory,timeline,measure --pages models/index.html --all` green; and
      `--mutate dates`, `modelstatus` and `measure` each failing.
- [x] 8. The pass, once: `check:quick`; the whole audit on the home, Models,
      Skills and changelog pages; `look` and `look-parts` in four themes at
      1440px and 390px, every picture read; `perf`; `node scripts/editions.mjs`
      and `node scripts/search.mjs`; the changelog item; `CLAUDE.md`; and the
      report, criterion by criterion.
