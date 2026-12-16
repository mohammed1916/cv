# Concept sub-screen: sample review (3 problems)

Written for: the reviewer deciding the wording and visual style before we generate for all migrated folders.
Rule: short narration, original wording (no statement text), each concept has a visual that shows what the words say.

## Problem149 · Max Points on a Line (hash slopes per anchor)

| Concept | Narration (short) | Visual that carries it | Gap |
| --- | --- | --- | --- |
| Goal | Find the line that passes through the most points. | Scatter of points; the best line drawn through its group | none |
| Next step | Fix one anchor, group every other point by slope, keep the largest group. | Anchor highlighted; rays to each point coloured by slope bucket | needs a slope-bucket view |
| Decision boundary | Same slope from the anchor means the same line. | Two points on one ray share a bucket; a third off the ray does not | none (use the bucket view) |
| Input rule | Points are distinct integer pairs. | Points listed as pairs; a duplicate pair is struck through | source check: the storyGuide rule is kept |

## Problem1105 · Bookshelf partition (DP over prefixes)

| Concept | Narration (short) | Visual that carries it | Gap |
| --- | --- | --- | --- |
| Goal | The cheapest total height for the first n books. | Prefix row dp[0..n] with dp[n] highlighted | none |
| Next step | For the current book, try each shelf that ends here and keep the cheapest. | Arrows from earlier cells into the current cell | none (DPDependencyView) |
| Decision boundary | Once a shelf is too wide, stop extending it backward. | Width bar filling up to the limit, then a stop marker | needs a width-bar view |
| Input rule | Each book must fit on one shelf. | Book widths as bars with the shelf width line | source check: the storyGuide rule is generic; take it from parseInput |

## Problem1971 · BFS reachability

| Concept | Narration (short) | Visual that carries it | Gap |
| --- | --- | --- | --- |
| Goal | Decide whether the destination can be reached from the source. | Graph with source and destination marked | none |
| Next step | Expand the oldest discovered vertex first. | Queue strip with the front highlighted | none (queue visual exists) |
| Decision boundary | A visited vertex is skipped. | Edge into a visited vertex dims and is crossed out | none |
| Input rule | Vertices are numbered from 0; edges are pairs of vertices. | Vertex labels 0..n-1 and an edge list | source check: the storyGuide rule is generic |

## Findings for the full run

1. The storyGuide rules are often generic ("the parser enforces…"). Input rules should come from parseInput, not from the storyGuide text.
2. Three concepts need views that don't exist yet: slope buckets, a width bar, and a dimmed-edge overlay for BFS. Reuse existing views where they fit (DPDependencyView, GraphTraversalView, IndexedSequence, AnswerRangeBar).
3. Wording per concept stays to one sentence. Narration is spoken; the on-screen text is the same sentence, not a paragraph.
