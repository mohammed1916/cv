# Latest user direction: adaptive tutorials — 2026-11-13

Read [the adaptive scene planner contract](docs/tutorials/ADAPTIVE-SCENE-PLANNER.md). Reuse registered normal-view components across tutorial modes; new state visuals can join through a stable ID and selector. Explicitly declare reads and explanations where snapshots cannot provide them. Problems 1105 and 1971 are the first integrations; do not claim unregistered visualizers are automatically migrated. Preserve unrelated working-tree changes.

# Latest user direction: directed tutorial stories — 2026-11-10

Read [the directed tutorial implementation and handoff](docs/tutorials/DIRECTED-TUTORIAL-HANDOFF.md). The user wants one relevant scene at a time: code, its visual effect, then the next operation; reason-first adds a separate causal explanation. Problems 1606 and 100 are the reference integrations. Input and Story must be movable dock panels with footer restore controls. Home/problem View menus combine zoom and layout width. Preserve concurrent workspace edits and verify actual code-to-state correspondence before expanding this pattern.

# Latest user direction: problem-specific teaching visuals — 2026-11-07

Read [the 1882 reference repair and concrete continuation instructions](docs/reviews/2026-11-07-unique-teaching-visuals.md). Improve visuals that hide the unique problem mechanics. Reuse, compose, or introduce shared components as appropriate. Start with 1834, 1871, and 1879; preserve their different selection rules. This instruction supersedes older requirements-only restrictions for this task.

# Latest user direction: finish functional coverage; paste inbox available

Read [the paste inbox and completion handoff](docs/requirements/CLAUDE-PASTE-HANDOFF.md). The user accepts basic visual presentation and wants all problems finished. New statement copies go in `local-reference/leetcode/user-pastes-326/<ID>.txt`; its README links all 326 pages. Read nonempty files immediately and continue ready work without waiting for every paste. Earlier requirements-only instructions describe the previous task; visual polish is no longer a completion blocker. The current inbox-creation task itself does not change implementations.

# Current priority: requirements only — 2026-11-03

The user's latest instruction is to provide proper problem requirements and help Claude proceed, without unrelated tests, builds, browser checks, implementation changes or cleanup. Read [the answers and continuation](docs/requirements/CLAUDE-ANSWERS.md), then [the original questions](docs/requirements/CLAUDE-QUESTIONS.md). The 19 concrete questions have sourced clarifications; the 326 category-based rows still need individual draft review. Preserve source-confidence labels and user reference text. The implementation review below is deferred during this requirements task.

# Latest manual-run review — 2026-11-03

Read [the latest review and continuation](docs/reviews/2026-11-03-manual-run-review.md). The reviewed commit range contains 223 changed folders, 1,071 passing tests and 612 passing preset/line checks. Browser access works on port 3010; only targeted 3616 interactions were checked. Its selected-student identity bug is fixed. Duplicate catalogue React keys and full browser acceptance remain open. The five loose files were identical 3616 duplicates and are preserved outside src. SQL/API/Promise/concurrency/design work remains in scope.

# Assistant-owned requirement drafting

The user explicitly asked the assistant to fill missing requirement files itself. Use known algorithm knowledge for clearly labelled original drafts, then verify uncertain details; do not delegate the whole backlog to the user. Read [draft coverage and continuation](docs/requirements/drafts/README.md): all 1,089 numbered inbox files now contain text (569 added in the latest pass). These comprise 854 drafts, 234 source-note renderings and one preserved user paste; text presence is not verification. There are no empty files to ask the user to transcribe wholesale. Resolve the per-ID rule gaps and verification gates next. Run `python3 scripts/audit-manual-statement-inbox.py` for per-ID status. Never overwrite non-empty user pastes, and never count unverified drafts as recovered official statements.

# Website content rule — user instruction

**Do not publish LeetCode statement text or its examples on our website.** Cached material is for local reference. Use independently authored explanations, example inputs, walkthroughs, diagrams and narration. Audit existing presets as well as new work. Read [the reference/public-content boundary](docs/statement-sources/WEBSITE-CONTENT-RULES.md). This overrides older instructions to preserve examples when those examples were copied from LeetCode.

# Full statement archive recovered — read this first

The repository previously contained full statements. They were deleted in September, but **2,984 non-empty statements have now been recovered locally**. Read [recovery evidence and access instructions](docs/statement-sources/RECOVERY.md), then use [the local full-text index](local-reference/leetcode/README.md) before attempting web fetches. The summary index is not the complete inventory of locally available requirements.

# Current task: complete every LeetCode visualizer

Start with [the authoritative completion contract](docs/CATALOG-COMPLETION-CONTRACT.md). It defines full per-problem requirements, proper visual teaching, completion gates, continuous execution, source fallbacks, held-work preservation and session checkpoints. All legacy conversion, partial repair, missing implementations and browser acceptance are already in scope.

Then read [the latest nine-problem review](docs/reviews/2026-11-02-latest-visualization-review.md): 38 solver tests pass, but 9/25 routed presets fail parsing or frame-line checks. Problem 3880 has an official-domain error and an invalid default. The review provides concrete visual designs and acceptance cases for all nine; fix these issues before copying their patterns.

Read [source/held-work evidence](docs/reviews/2026-11-02-claude-unblock.md), [statement sourcing workflow](docs/statement-sources/README.md), and [the historical detailed handoff](docs/CLAUDE-CATALOG-HANDOFF.md) for prior repairs and the original acceptance queue. Historical counts and HEADs must be reconciled with current code. The new contract supersedes historical skip-tests or legacy-out-of-scope guidance.

Preserve the dirty working tree. The 36 held tracked files are in 12 folders, with 12 test files; compare and merge rather than blanket restore. A blocked source blocks that entry, not all work. Continue the next ready queue without repeatedly asking whether to proceed. At a session limit, checkpoint exact remaining work for resumption; never claim unrun verification or full completion.

Before modifying shared views, consult [the October 27 review](docs/reviews/2026-10-27-recent-commits.md) and retain its regression checks. Recheck old findings against current source rather than assuming they remain open.

# Precomputed data: run by hand, never on dev or build

Nothing is generated by `npm run dev` or `npm run build`. Every generated file below is committed. Run the matching script only when its inputs change, then commit the output with the change that caused it.

| Output | Script | Recompute when |
|---|---|---|
| `src/generated/problem-meta.json`, `public/problem-data/<N>.json` | `npm run gen:problem-data` | any problem `meta.js`, `similar.json`, `patterns.json` or `algorithm.js` changes, or a problem folder is added or removed |
| `src/problemData/pattern-hierarchy.json` | `node scripts/build-pattern-hierarchy.mjs` (also run by `gen:prerequisites`) | `src/problemData/prerequisite-map.json` changes, or family names change |
| `public/prerequisites/` (hierarchy, groups, family heads and pages) | `npm run gen:prerequisites` | `prerequisite-map.json` or the hierarchy rules change |
| `src/problemData/prerequisite-map.json` | `node scripts/build-prerequisite-map.mjs` | a problem's `patterns.json`, `similar.json` or mastery data changes |
| `src/data/problemCatalog.*.generated.js`, `src/data/loaders/`, `src/data/slugBuckets/`, `definitionGroups/` | `npm run gen:catalog` | a problem folder is added, removed or renamed, or a definition source changes |
| `public/problems/*`, `public/sitemap.xml` (SEO pages) | `npm run gen:seo` | before a deploy, or when catalogue or page metadata changes |
| `public/generated/solution-steps.json`, `public/generated/comparisons.json` | `python3 scripts/extract-solution-steps.py`, then `scripts/compare-solutions.py` | any `algorithm.js` or `alternate.js` solution changes |

Still computed in the browser, on purpose:
- `buildLearningIndex` (learning map and the topic picker). It works on the full problem objects the UI passes around, so moving it into a static file means changing those consumers first. Candidate for a later step.
- `buildGuidedTutorial` and the guided step builder. They run per render from each problem's definition, which contains functions and cannot be stored as JSON.

Rules for new generators:
- Do not add a generator to `predev`, `prebuild`, a watcher or any build hook.
- Add a `gen:*` script, add a row to the table above, and say when to run it.
