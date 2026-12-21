# Publishing the AI field guide

Run `npm run check:quick` to build and validate the site. Run `node scripts/editions.mjs` after the build to exercise every page and section copy in Chromium with an in-memory clipboard. This also runs in `npm run check`. The build uses https://ai.ooer.com/ for citations and canonical links on every host. Page navigation and downloads stay on the current host.

## Updating the changelog

For changes readers would want to revisit, add a short note to `content/changelog.json`. Group changes under one ISO date per day, newest first. Use a page key from the build (for example `Working10`, `mod-working-with-ai` or `Models`) and a descriptive link title. The same entries supply the website and Markdown editions.

## Reading routes

Edit `content/reading-paths.json` to add a route. Give it a stable `id`, a title, a puffin pose, an introduction and an ordered list of stages. Set `group` to the heading it belongs under. Set `quickStart` to the slug of the matching reader label in the Suggested routes table. Keep the pairing unique so each three-step activity finishes with a link to the right guide. Each stage contains lessons in reading order. For each lesson use its key, a short `focus` for this audience and the section IDs from `content/section-previews.json`. Set `include` to an array of IDs or `"all"`. Add `optional` IDs for extra reading. Other sections stay out of the route unless the reader follows a direct link. Glossaries and sources remain available.

Put shared prerequisites under `requires`, keyed by lesson and then section ID. Dependencies must come earlier in the same lesson. The build includes them recursively, keeps the original numbering and estimates time from the selected share of each lesson’s text. Check that examples make sense in isolation. The `workflows` list uses the IDs of the originating sections on Skills + Workflows.

Open `/guide/?reading=engineer` to preview a route and `/guide/?reading=all` to leave it. The reader saves progress per role in local storage. Each route also produces `/guide/routes/<id>.md` with links to the selected section files. After building, run `node scripts/reading-paths.mjs` to exercise the browser journeys.

## Navigation and workflows

The Guide and lesson navigation use the same six areas in `src/navigation.mjs`. The Guide gives each module its own card. When adding a module, include its prefix in one area and add its illustration and description to `moduleCards`. The homepage links to three-step Quick starts in `content/Introduction.md` by the slug of the reader label. Each route has three linked steps, separated by arrows. Link to a lesson heading or a workflow using the IDs in `src/inline.mjs`. Pair each row with three activities in `content/activities.json` under its exact reader label. Each activity has a title, an idea, a task (`try`) and an example. For a copyable prompt, put the message in `try` and add an `instruction` telling the reader where to paste it. The website, search and Markdown edition share these activities. Keep published links such as `#new-to-ai-step-1` stable.

Add one takeaway of up to 175 characters for every numbered section in `content/section-previews.json`. Use the lesson key and the heading ID. Quick read, lesson section indexes and site search share these sentences. Changing a heading may require updating its ID and any route links. Preserve published anchors wherever possible.

The homepage reference skill lives in `skills/consult-ai-field-guide/SKILL.md`. The build publishes it separately from the workflow skills and links it from the homepage, its Markdown edition and `llms.txt`.

The Skills + Workflows directory takes each brief from its lesson. In `src/navigation.mjs`, choose the lesson key, numbered section, skill folder, optional display title and short description. Add a matching `preparation` entry using the slug of the workflow title. This slug supplies the public URL under `/skills/`, so preserve it when editing. The directory keeps the lesson section ID for existing bookmarks. The workflow page uses the lesson blocks from the first to the last assignment and the checks that follow them. Keep any prerequisites in the preparation text. In `src/skills.mjs`, add a reusable brief with bracketed inputs and an independent check keyed by the workflow slug. Keep scenario details in the practice exercise. The description, heading and copyable instructions come from the downloadable skill itself. Register new skill files in `PAGE_FILES` in `src/inline.mjs`. Run the editions check to verify the lesson links, skill downloads and copy actions.

### External workflows

The External section uses `src/external-workflows.mjs`. Check the [all-time leaderboard](https://www.skills.sh/) and each publisher’s instructions before updating the selection and its date. Use the owner, repository and skill name from the listing. Write an original exercise with observable checks, identify any extra services and link dependencies. The site links to these skills at source. Only the guide’s own skills have local downloads.

### Skill metadata

Use the [Agent Skills format](https://agentskills.io/specification) with a folder-matching `name`, a `description` explaining when to activate the skill and a flat `metadata` map. Quote each metadata value as a string. The site reads these fields directly from the distributed file.

- Supply `author`, `version` (three numeric parts), `category`, `source` (GitHub repository URL), `homepage` and `language`.
- Describe `requirements`, `inputs` and `result`. Keep essential instructions in the body for agents that ignore metadata.
- Set `recommended-model-size` to `small`, `medium` or `large`. Explain the judgement in `model-size-reason`. This is a relative suggestion for the language assistant, including when it directs a separate media tool. Use small for focused tasks, medium for several interacting constraints and large for complex reasoning across steps or projects.
- Set `workflow` to the main workflow URL and `lesson` to its originating section URL. Put additional workflow URLs in one space-separated `related-workflows` string. The category follows the main workflow. The reference skill points to the homepage prompt and the lesson on skills.
- Reserve explicit invocation for opt-in coaching and workflows that take over a repair, start remote work or coordinate writes across repositories. Set the top-level boolean `disable-model-invocation: true` for [Claude Code](https://code.claude.com/docs/en/skills) and [VS Code](https://code.visualstudio.com/docs/agent-customization/agent-skills). Add `policy.allow_implicit_invocation` set to `false` in a matching [Codex](https://learn.chatgpt.com/docs/build-skills) file at `agents/openai.yaml` inside the skill folder. Keep permission checks in the instructions regardless of invocation settings.
- Update the version when publishing changes. Run `npm run check:quick` and `node scripts/editions.mjs` to check the metadata, links, previews and downloads.

## Editing a lesson

- Keep the full lesson in its Markdown file. Add its one-paragraph introduction to `content/summaries.json` using the part key, for example `Practical8`.
- Keep the original quoted misconception in the Markdown. The heading ID it generates is the key for a self-contained question in `content/questions.json`. Editing the question leaves existing links intact. When editing an original claim, check the old anchor before changing it.
- Record completed lesson reviews in `content/reviews.json`, keyed by lesson (for example `Practical1`). Use `factual` for the ISO date when claims and sources were checked, and `editorial` for the date of a wording or presentation edit. Leave missing dates unrecorded; never infer a review from a commit or build. The lesson and Markdown edition show factual review status separately from editorial edits.
- A lesson byline records when it was written. The directories record when their facts or links were checked. The sitemap omits modification dates because the repository has no consistent editorial revision field.
- Check the source links and summary when revising a claim. Review new diagrams in both editions. The HTML and text descriptions use the same entries in `src/diagrams.mjs`.

## Discovery and downloads

The root sitemap lists published HTML only. The crawler policy allows all crawlers, including model training crawlers. The Markdown files and complete download use a noindex response header to keep duplicate downloads out of search results. The Markdown links serve plain text for direct browser viewing.

The build writes `search.json` and verifies that every search result points to a published page or an existing anchor. The browser requests the index when someone first opens search. Queries stay on the device. Run `node scripts/search.mjs` after building to exercise search on phone and desktop layouts.

Each page has an `index.md`. Each lesson also publishes a `sections.md` index linking to one `sections/<heading-id>.md` file per section. Standalone sections retain the original heading link and finish with “End of section.” so readers can spot a truncated response. Each module has a `module.md` containing its overview and lessons. The guide index is `llms.txt` and the full text is `llms-full.txt`. All include public links. A copied lesson section includes its permanent heading link and a link to the lesson’s sources when available.

## Verifying a release

1. Run `npm run dev` and, in a second terminal, `npm run visibility -- http://127.0.0.1:5190/`. Check Copy or download at a phone width. In Practical AI lesson 3, copy the project instruction file section. The example’s Commands and Done means headings should be included and the following section excluded.
2. After a production deploy, run `npm run visibility` from the matching build. It checks the homepage, a lesson, the discovery files and sample downloads over HTTP. A preview can be checked by passing its root URL with a trailing slash.
3. In the verified Google Search Console and Bing Webmaster Tools properties, submit `https://ai.ooer.com/sitemap.xml` and inspect a sample lesson. Check citation activity in Bing AI Performance when data is available.
4. For each release, try the questions below in web-enabled assistants. Record the date, assistant, query, cited URL and any incorrect claim. Test once without mentioning the guide and once asking for the answer from ai.ooer.com. The second test checks retrieval when the source is already known.

| Question                                                           | Expected evidence                                                                                       |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- |
| Does RAG eliminate hallucinations?                                 | Practical AI lesson 8 explains that retrieval can reduce errors and a model can still misread a source. |
| Can an instruction file stop an agent running a forbidden command? | Practical AI lesson 3 distinguishes instructions from enforced permissions.                             |
| Why might halving coding time barely change release time?          | AI in the organisation lesson 1 explains time spent in other stages.                                    |

## Measuring traffic

With an existing combined-format web access log, run `node scripts/traffic.mjs < access.log` locally. The report counts requests and HTTP errors by declared crawler name or AI referrer domain. It skips unrecognised lines and prints no visitor identifiers. Compare equivalent time periods. Agent names can be spoofed, referrals may be absent, and request counts do not measure citations. No visitor tracking script is installed.
