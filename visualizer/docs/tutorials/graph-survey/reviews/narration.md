# Narration review: story and spoken-script quality (2026-11-27)

Scope: uncommitted `speakable.js`, `tutorialNarration.js`, `tutorialSequence.js`, `Problem1606/tutorial.js`; the playback code in `AlgorithmWorkspace.jsx` and `narrationSpeech.js`; the draft `docs/tutorials/GRAPH-STORY-TEMPLATE.md` and the graph-analysis reports. No repo files were changed.

Evidence produced in this folder:
- `s1606.mjs` → `bisect.txt`, `virtual.txt`: full spoken scripts for `{k:3, arrival:[1..6], load:[5,2,3,3,3,1]}`
- `s1971.mjs`: the 1971 script, which has no `spoken` fields and so uses the fallback path
- `sp.mjs` → `sp.txt`: `speakable()` run on every distinct `message` and code line from 1971, 743, 210 and 1606
- `syn.mjs`: `speakable()` run on synthetic notation

## 0. Measured shape of the 1606 script

| Trace | Beats | Words | Time at ~142 wpm (rate 0.95) | Reason / code / impact words |
|---|---|---|---|---|
| bisect | 215 | 2,760 | about 19 min | 537 / 697 / 1,526 |
| virtual | 173 | 2,156 | about 15 min | 541 / 539 / 1,076 |

That is 19 minutes for six requests. A quarter of the words are code beats that only restate the scene title. Binary-search loop checks alone account for 35 lines.

## 1. Critique of the 1606 script

### 1a. Faithfulness errors (fix first)

| Beat | Current | Problem | Rewrite |
|---|---|---|---|
| virtual `4-reason` | "Every request starts its search at its own index modulo k… begin the search at that preferred server." | This is the bisect reason, but the virtual approach has no search. On screen the reason was overridden to "Check available capacity"; `spokenReasons.preferred` was not. | Virtual: "Before choosing, we check whether any server is free at all. If the free heap is empty, this request has nowhere to go." |
| `46-reason` (busy-pop) | "If it finished **before** this arrival, we take it out" | The code releases when `end ≤ arrival`. The impact one beat earlier says "no later than". | "If it has finished **by** this arrival, we take it out…" |
| `48-impact`, `71`, `75`, `77` | "Left and right have met at index 0, so the search is over." | This is the insertion bisect inside free-insert. Nothing said that a search began, or what it was for. The listener hears a search end that never started. | Announce the purpose once per search: "To find where server 1 belongs in the free list, we search it. The list is empty, so server 1 goes at index 0." |
| `64-impact` → `65` | "4 modulo 3 is 1, so the search starts at server 1." followed by "All 3 servers are busy… dropped." | We announce a search that never runs, because the free list is empty. | "Its turn would start at server 1, but the free list is empty." Branch in `spokenImpact('preferred')` on `step.free.length`. |
| sift reasons (`29`, virtual `7`) | "comparing the moved key **with its parent**" | After a pop, sift-down compares the moved item with its **children**. The impact "entry at index 1 is smaller than its parent at index 0" describes the child, not the moved key. | Pick the reason by direction: up for "with its parent", down for "with its smaller child". |
| 1971 `8-code` (fallback) | "So we **the queue is empty without the destination**." | `So we ${title}` assumes every title is a verb phrase. Titles in 1971 ("The destination is dequeued") are not. | Add `scene.spoken.code`, or a `codeVerb` field, for every scene. Without one, speak no code line. Never glue in a title that is not a verb phrase. |
| `done` (last beat) | "So the busiest servers are servers 1 and 2." | **Never spoken.** `AlgorithmWorkspace` returns `if (position >= total - 1) { setNarrating(false); return }` before speaking, so the answer beat is skipped. See section 4. | Speak it, then stop in `onEnd`. |

### 1b. Redundancy, and where code and effect beats should merge

- **Code beats carry no information.** "Next, we narrow the candidate interval." "Then we check the remaining search interval." These are 98 lines of title plus connective. In reason-first mode the reason sentence already ended with the same intent. Rule: the code beat says **what is being asked, with live values**. The impact beat says **the answer**. Together they make a question and answer, which is the continuity the user wants:
  - code: "Next, we look at the middle of the free list, index 1." / impact: "It holds server 2. That is not below server 1, so the right edge moves down to index 1."
  - code: "Is anything left to search?" / impact: "Yes, indices 0 up to 1." (or "No. Left and right meet at index 0.")
- **arrival + preferred** repeat each other. The arrival impact says "Its preferred server is server 2", and the next line says "2 modulo 3 is 2, so the search starts at server 2". Keep the modulo arithmetic in one place only, in `preferred`, and drop the clause from `arrival`.
- **release loop-check true + busy-pop** repeat. "The top of the busy heap finishes at time 4, which is no later than time 4. So that server is done…" is followed by "Server 1 comes off the top… because its job ended at time 4." Name the server in the check ("Server 1, at the top of the busy heap, finished at time 4, exactly now.") and drop the "because…" clause from the pop.
- **requests loop-check + arrival**. "Request 3 is up next. That is request 4 of 6." followed by "Request 3 arrives at time 4 and needs 3 time units." Merge into one sentence: "Request 3, the fourth of six, arrives at time 4 and runs for 3 time units." The check beat can then say only "Another request remains." or "No requests remain."
- **Reason beats that state the result** (1971 not-found: "…No path exists.", 1606 `done`: "That is the full answer…"). The reason gives away the effect, and then the code and impact beats say it twice more. A reason for a terminal beat should give the cause only: "If the queue runs dry first, the destination was never reachable."

### 1c. Wording and index clarity

- **0-based versus 1-based clash.** "Request 0 is up next. That is request 1 of 6." This sounds contradictory. Use "the first of six" (an ordinal) next to the ID, and never two bare numbers.
- **Positions and IDs in one sentence.** "Index 1 of the free list holds server 1." Say the position as "position" or "slot" and the ID with its noun: "The middle slot, index 1, holds server 2." Avoid sentences where the same number appears in both roles unless the roles are named.
- **"not below server 2" when the value equals the target.** Say "That is server 2 itself, so…" or use "at least".
- **Sift impacts give indices and no values.** "The entry at index 1 is smaller than its parent at index 0." Add the values: "Finish time 4 is earlier than finish time 6 above it, so they swap." The listener cannot see heap slots, but can follow times.
- **Digit at the start of a sentence.** "0 modulo 3 is 0, so…" Reword: "Request 0 starts at server 0 modulo 3, which is server 0." Or better: "With 3 servers, request 3 starts at server 0."
- **Virtual key.** "Server 1 gets key 4. That number places it at its next turn, at or after request 3." Give the arithmetic once: "Server 1's next turn at or after request 3 is request 4, because 4 modulo 3 is 1. So its key is 4."
- **"3 free keys remain"** is said before anything has been removed. Use "3 servers are free" (and "free keys" only after keys have been introduced).
- **Jargon.** "Compare finish times on the sift path", "Represent circular priority", "Select or wrap around". These are titles read aloud and are not natural speech. The spoken versions should be "We fix the heap order", "We give the server a number for its turn", and "We take that server, or wrap around".

### 1d. Monotony

- `NEXT[frameIndex % 4]` cycles "After that / Next / Then / Now" regardless of meaning. In the bisect script, 98 consecutive code beats start with a connective, and 20 lines start with "So". The rotation is mechanical. It does not express how one beat relates to the previous one.
- "Once more" almost never fires in 1606. It requires `previous.scene.title === scene.title`, but the previous beat is always the impact of a *different* frame, and loop checks alternate with bodies. In 1971 it fires and produces "Once more, we discover a neighbour **for the first time**".
- Every reason opens with "Now…", "Here…", or "Before…". Since reasons now appear only once each, that is acceptable.

**Connectives should be chosen by relation, not by rotation.** The recorder already knows the relation:

| Relation to the previous beat | Connective |
|---|---|
| Code directly after its reason | (none; the reason already led in) or "So" |
| The previous condition was true, and this is its body | "So" |
| The previous condition was false or a skip, and this is the alternative | "Instead," / "Otherwise," |
| The same kind as the last iteration | "Again," (at most once in a row; after that, no connective) |
| New outer iteration (new request, new pop) | "Now," + the subject ("Now request 3.") |
| Inner loop over neighbours | "Next," plus the neighbour, or none |
| Phase change (all requests done → counting) | "With every request handled, …" |
| Surprise or failure (drop, stale, cycle) | "But" |

Also allow **no connective**. Roughly half of the beats should start directly with the subject.

### 1e. Length per beat

- Reasons: 15 to 56 words. `start` (56 words, about 24 s) and `busy-pop` (51 words) are long enough to hit Chrome's silent cut-off of long utterances (section 4). Cap reasons at about 35 words, or split them into sentence utterances.
- Impacts: 8 to 26 words, which is good. Keep a cap of 25.
- Code beats: aim for 3 to 10 words with live values, or skip the code beat entirely for a repeated kind after its second occurrence.
- The draft reports run long. 743 frame 15 is 40 words and recites the whole heap. 1192's bridge-true line is 45 words. Recite collections only when they are short (≤ 3 items), and otherwise say the count and the top item.

## 2. Family-level spoken-story grammar for graphs

### 2a. General rules

1. **One sentence, one fact.** An impact has at most two clauses: *observation*, then *consequence* ("X, so Y"). Cap it at 25 words.
2. **Code beat = intent with live values; impact beat = outcome.** Never say the same fact in both.
3. **Nouns before numbers.** Never say a bare number. Say "vertex 4", "course 2", "time 5", "distance 9", "position 0 in the queue", "rank 1". Domain nouns come from `speak.nouns` (`{node: 'course', weight: 'minutes'}`).
4. **IDs versus positions.** An ID is "vertex 4". A position in an ordered structure is "the front of the queue", "the top of the heap", "the second slot". Say "index i" only for real arrays a learner indexes (dist, indegree), and pair it with the owner: "the distance to vertex 4", never "dist at index 4".
5. **Changes are spoken as old → new.** "The distance to vertex 6 drops from 20 to 12." "Course 4 now waits on one course instead of two."
6. **Every condition beat states the comparison and the verdict.** "5 plus 3 is 8, which beats 9" / "8 is not better than 5, so we keep 5."
7. **Ordinals for counts, IDs for identity.** "the third vertex we expand, vertex 2".
8. **Collections**: speak ≤ 3 items in full. Otherwise say "4 vertices, starting with vertex 1".
9. **The first occurrence of a kind** gets the full sentence. Later occurrences get the short form, e.g. "Vertex 5 is new, so we add it." Story mode may summarise runs (`rec.summary`): "Vertices 3, 6 and 7 were already marked, so we skip them."
10. **Reasons explain need, not result.** They never contain the answer.

### 2b. Templates per event kind

`{V}` is the domain noun plus ID ("vertex 3", "course 3"). `{d}` is a value with its unit.

**BFS / state BFS**

| Kind | Code beat | Impact beat |
|---|---|---|
| seed | "We start at the source, {V}." | "{V} is marked and waits at the front of the queue." |
| dequeue | "Now we take the front of the queue." | "{V} leaves the queue. It has {n} neighbours to look at." |
| scan | "Next, the edge from {U} to {V}." | (merge into skip or mark) |
| skip | "Has {V} been seen before?" | "Yes, {V} was marked earlier, so we skip it." |
| mark+enqueue | "Has {V} been seen before?" | "No, so we mark {V} and add it to the back of the queue, at distance {d}." |
| found | "Is {V} the destination?" | "It is, so a path exists and we return true." |
| done (empty) | "Is anything left in the queue?" | "The queue is empty and {T} was never reached, so there is no path." |
| state BFS (1129) | | "We reach {V} by a red edge. {V} by red is new, even though {V} by blue was seen." |

**DFS / backtracking**

| Kind | Code | Impact |
|---|---|---|
| enter / call | "We go deeper, into {V}." | "{V} is now on top of the call stack, above {U}." |
| skip (visited / parent / in-progress) | "Is {V} already on our path?" | "Yes, {V} is still in progress, so this edge closes a cycle." / "{V} is finished, so we skip it." |
| return(value) | "The call for {V} finishes." | "It hands back {x} to {U}, so {U}'s total becomes {old} plus {x}, which is {new}." |
| low-link (1192) | "We compare low values." | "Node 2 can reach time 0, earlier than node 1's time 1, so the edge from 1 to 2 is not critical." |
| finish | | "{V} is finished. We step back to {U}." |
| path record (797) | | "We reached the target, so path 0, 1, 3 joins the answer." |

**Kahn / peeling**

| Kind | Code | Impact |
|---|---|---|
| build edge | "Course {U} must come before course {V}." | "So course {V} now waits on {n} courses." |
| seed | "Which courses wait on nothing?" | "Courses 0 and 3 do, so they join the queue." |
| dequeue | "Now we take course {V} from the front." | "Course {V} goes next in the order, which now has {n} courses." |
| decrement + wait | "Course {V} loses prerequisite {U}." | "It still waits on {n} more, so it stays out of the queue." |
| decrement + ready | (same) | "That was its last one, so course {V} is ready and joins the queue." |
| done ok / cycle | "Is the queue empty?" | "Yes, with all {n} courses taken, so we return the order." / "But only {m} of {n} were taken. Courses 1 and 2 wait on each other, so we return an empty list." |
| layer (310) | | "Leaves 4 and 5 are peeled away. 3 vertices remain." |

**Union-find**

| Kind | Code | Impact |
|---|---|---|
| take edge | "Next, the edge between {A} and {B}." | (merge with the finds) |
| find hop | "Where is the root of {A}?" | "From {A} we step to its parent {P}." / "{R} is its own parent, so {R} is the root." |
| compress | | "We point {A} straight at root {R}, so the next lookup is one step." |
| compare | "Do {A} and {B} share a root?" | "No. The roots are {R1} and {R2}." |
| union | | "So we hang root {R2} under root {R1}. Both groups are now one, of size {s}." |
| rank-up | | "Both trees had rank 1, so root {R1}'s rank grows to 2." |
| same | | "Yes, both lead to root {R}, so this edge closes a loop." (684: "…and it is the answer.") |

**Dijkstra**

| Kind | Code | Impact |
|---|---|---|
| pop | "Now we take the smallest entry in the heap." | "It is {V} at distance {d}." |
| stale | "Is that entry still current?" | "No. {V} was already settled at {d'}, so this older entry is thrown away." |
| settle | | "{V} is settled. No shorter route can appear." |
| edge (relax-test) | "Next, the edge from {U} to {V}, weight {w}." | "{U}'s {d} plus {w} is {c}, which beats {V}'s {old}." / "…which does not beat {old}, so we keep it." |
| improve | | "So the distance to {V} drops from {old} to {c}, and {V} at {c} joins the heap." |
| tie (1976) | | "It equals the best time, {c}, so the number of ways to reach {V} grows from {a} to {a+b}." |
| done | | "The slowest arrival is {V} at {d}, so the answer is {d}." / "But {V} is never reached, so the answer is minus one." |

Fix the draft template line *"so distance of 6 becomes 8"*. A bare number is ambiguous as a vertex or a value. Write "so the distance to vertex 6 drops from 9 to 8".

### 2c. Implementation shape

- `graphTutorial(family, {speak:{nouns, templates}})` should produce `spoken.code` and `spoken.impact` from structured frame fields (`reads`, `writes: [{name, key, old, new}]`, `transfer`, `verdict`). Relying on `message` strings plus `speakable()` is not enough.
- `narrationLine` should use `beat.relation` (from the recorder: `body-of-true`, `alternative`, `same-kind`, `new-iteration`, `phase-change`, `failure`) to choose the connective. It should stop using `frameIndex % 4`.
- Add a test that asserts every spoken line matches `/^[^\[\]{}()=<>^\/]*$/` and contains no bare `S\d`, `R\d` or `v\d`, so notation cannot leak.

## 3. Is `speakable()` a safe fallback?

**It is safe only for the simplest notation. It is not safe as a primary source.** Results from running it on real trace messages (`sp.txt`) and on synthetic strings (`syn.mjs`):

| Input | Spoken output | Problem |
|---|---|---|
| 743 `Push (0, 1) onto the min-heap.` | "Push 0 with 1 onto the min-heap." | The tuple has no meaning when spoken. It should be "distance 0 for node 1". |
| 743 `candidate 8 against dist[2] = ∞` | "…against dist at index 2 equals infinity" | Acceptable, but "dist" is an abbreviation and "index" is wrong for a node ID |
| 743 `Stale entry: 8 > dist[2] = 5` | "8 is greater than dist at index 2 equals 5" | Chained "equals" makes the sentence ambiguous. Should be "dist at index 2, which is 5" |
| 743 `Edge 1→2 (weight 8): …` | "Edge 1 to 2 weight 8: …" | The parenthetical is flattened into a run-on. Replace `(`/`)` with commas |
| 210 `Seed the queue with indegree-0 courses: [0].` | "…indegree-0 courses: 0." | The hyphen is not handled; the voice may say "indegree minus zero" |
| 210 `Return [].` | "Return nothing." | Not faithful. Should be "an empty list" |
| 210 `order is now [0, 1]` | "order is now 0 and 1" | Acceptable |
| 1606 `R0 arrives at 1; … preferred S0.` | "R0 arrives at 1, …preferred S0." | Needs `terms`; read as "R zero" and "S zero" |
| `heap = [(0, 1), (8, 2)]` | "heap equals 0 with 1, 8 and 2" | **Wrong grouping.** The list rule runs before the tuple rule |
| `Edges [[1,2],[3,4]]` | "Edges [1 and 2,3 and 4]" | **Brackets survive** and are read aloud |
| `parent[parent[3]]` | "parentparent at index 3" | **Words fused, one lost** |
| `low[u] = min(low[u], disc[v])` | "…equals minlow at index u with disc at index v" | Function-call parentheses are stripped without a space |
| `Compare (4, 1) with (6, 0).` | "Compare 4 with 1 with 6 with 0." | Ambiguous |
| `O(n log n)` | "O n log n" | Should be "O of n log n" |
| `dp[i-1]`, `n-1`, `a<b`, `5/2`, `2^k`, `i++`, `0..3`, `1–6` | left unchanged | Only digit-minus-digit and spaced `<` are handled |
| any code line (1971) | "if!visited at index v…", "const adj equals Array.from length: n, to nothing" | Code must never reach the voice |

Recommendations:
1. Reorder the rules and iterate innermost-first until a fixpoint: indexing, then tuples, then lists, and only then strip brackets. Convert function calls as `f(x)` → "f of x".
2. Never strip a bracket without inserting a space. As a final guard, if `[]{}` or other notation remains, drop the line and fall back to the structured template, and log in dev.
3. Treat `( … )` asides as commas.
4. Handle `x-1` with identifiers, `<`/`>` without spaces, `/`, `^`, `..`, en dash, and a leading minus.
5. Keep `speakable()` for `terms`-driven renaming, but require graph scenes to supply `spoken.impact`. Treat a fallback hit in a test as a warning.

## 4. Speech-synthesis playback continuity (`AlgorithmWorkspace.jsx`, `narrationSpeech.js`)

1. **The final beat is never spoken.** In the narration effect, `if (position >= total - 1) { setNarrating(false); return }` runs before `speak()`. Reaching the last beat stops playback silently, so the 1606 answer ("So the busiest servers are…") and every `done` line are lost. Fix: speak the last beat, and make `advance` on the last position call `setNarrating(false)` instead of incrementing.
2. **A gap before every beat.** Each beat is its own utterance. The sequence `onend → setStepIndex → React commit → effect cleanup (cancel()) → new effect → speak()` adds engine start-up latency per utterance, which is noticeable on Safari and remote Chrome voices. With 215 beats this is the main "lack of continuity". Options:
   - Pre-queue the next beat's utterance while the current one plays. `speechSynthesis` queues natively, so do not `cancel()` on a natural advance. Cancel only on a seek, pause or mode change.
   - Use the next utterance's `onstart` to advance the visual, or advance on the current utterance's `onend` without cancelling.
3. **`cancel()` immediately followed by `speak()`.** Cleanup calls `speechSynthesis.cancel()` even after a natural end, then the next effect speaks straight away. Chrome sometimes drops an utterance spoken in the same task as a `cancel()`, or fires `onerror('interrupted')`. That error path goes to `timed()`, so a beat is silently replaced by a 2.4 s wait. Cancel only when speech is actually pending (`speechSynthesis.speaking || pending`), or defer `speak()` with `setTimeout(…, 0)` after a cancel.
4. **Utterance garbage collection.** In `speakScene`, no long-lived reference holds `utterance`; the returned closure captures only `cancelled`. This is a known Chrome bug: an unreferenced `SpeechSynthesisUtterance` can be collected before `onend`, and narration then hangs forever. Keep it in a module-level variable or a ref.
5. **Long utterances can be cut off without `onend`.** Chrome's Google network voices stop after about 15 s, and `onend` never fires. The 56-word `start` reason (about 24 s) and the 51-word `busy-pop` reason are at risk. Combined with item 4, playback stalls with no error. Mitigations:
   - split on sentence boundaries into queued utterances, which also fixes pitch variety;
   - add a watchdog that advances at about `words / 2.2 s + 2 s` if `onend` is missing;
   - or prefer a `localService` voice.
6. **No voice or language selection.** `utterance.voice` and `lang` are unset. The default can be a non-English or remote voice, and it varies by machine. Choose once, after `voiceschanged`: prefer `lang` starting with `en` and `localService`, and remember the choice.
7. **A fixed rate ignores the playback speed control.** `rate = 0.95` is hard-coded, while silent playback uses `playback.speed`. Map the speed setting to a rate (0.8 to 1.3).
8. **The clip-missing heuristic is all-or-nothing per preset.** After one 404, all later beats of that preset switch to browser speech. If clips exist for only some beats, the voice alternates between a recorded clip and the browser voice in the first beats, and then the browser voice wins for the rest. Also, the first beat of every preset still waits for a 404 round-trip. Check a preset-level manifest instead, e.g. `/tutorial-audio/<id>/<preset>/index.json`.
9. **Narration exists only for fixed presets.** `presetIndex >= 0` is required, so arbitrary user inputs get no voice at all, even though browser speech needs no clips. When clips cannot exist, allow browser speech for custom inputs.
10. **Effect dependencies omit `sequence` and `beat`.** A mode change that maps to the same `position` keeps speaking the old beat. `changeMode` does not reset `narrating`. Add `sequence` to the dependencies, or stop narration on a mode change.
11. **Empty text.** If a narration line is empty, `speakScene('')` may never fire `onend` in some engines, and playback stalls. Skip to `timed()` when the text is blank.
12. **Speech starts during the scene fade.** The voice starts at the position change, while the Story stage is still fading out and in. A 150 to 250 ms lead-in delay, or advancing the visual on the next utterance's `onstart`, keeps what is said in sync with what is shown.

## 5. Ranked changes

1. **Fix playback correctness**: speak the last beat, hold an utterance reference, add a watchdog or sentence chunking for long text, and do not cancel on a natural advance (pre-queue the next utterance instead). Without these, narration drops the answer or stalls.
2. **Fix faithfulness errors in 1606**: the virtual `preferred` reason, "before" versus "≤", announcing the insertion search, the drop-after-preferred line, and the sift direction. Fix the fallback `So we ${title}` grammar for non-verb titles.
3. **Redefine code and impact beats as question and answer with live values.** Merge the redundant pairs (arrival with preferred, release check with pop, request check with arrival). This removes about 25 % of the words and most of the monotony.
4. **Choose connectives by relation instead of rotation**, using a `relation` field from the recorder. Allow beats with no connective.
5. **Make structured spoken templates primary for graphs** (section 2 grammar: nouns before numbers, old → new, comparison plus verdict, ≤ 25 words). Harden `speakable()` (rule order, no fused words, no surviving brackets) and add a notation-leak test.
