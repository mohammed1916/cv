# Research: can one template scene serve a whole pattern family?

Status: research only. No app code, data, or tests were changed. The per-family table is in [pattern-family-appendix.md](pattern-family-appendix.md).

## Question

Can a shared template (one scene per pattern family) show the code-to-state correspondence for every problem in that family, or do we need a different method?

## What was surveyed

- **Pattern labels**: `patterns.json` across 4,073 problems. There are 6,857 distinct top-level names, but most are one-offs. The enrichment script added generic fallbacks ("Direct case analysis on the input" on 1,467 problems, "Single pass with a running state" on 726, and 26 more of the same kind; 28 names in total). They carry no pattern signal, so they were excluded.
- **Specific families**: after merging spelling variants (for example "Binary search on answer" and "Binary search on the answer"), 255 families have at least 3 solved problems. Together they cover 3,825 solved problems.
- **Solutions**: each problem's `algorithm.js`, the actual visual logic.

## How code similarity was measured

Two passes:

1. **Feature vector** (survey pass 1): counts of loops, branches, Map/Set use, push/pop, sorting, memo tables, trace frames, and recursion. Cosine over the vectors.
2. **Token bigrams, boilerplate removed, TF-IDF weighted** (survey pass 2): the shared scaffold (`parseInput`, `frames.push({...})` literals, messages, and the Python template string) is stripped first. What remains is control flow and API tokens (for, while, Map, push, Math.floor, and so on), turned into bigrams and weighted so common tokens count for little.

Pass 1 was not usable. Same-family nearest peers averaged 0.94 cosine, but cross-family "twins" averaged 0.99. The scaffold dominated the vectors and hid the algorithm.

## Results (pass 2)

| Measure | Value |
|---|---|
| Same-family pairs, mean cosine | 0.203 (median 0.167) |
| Random pairs, mean cosine | 0.146 |
| Random pairs, 90th percentile | 0.25 |
| Families whose nearest-peer average is at least 0.4 | 48 of 255 |
| Near-identical pairs (cosine above 0.99) | 20 |

Interpretation: a same-family pair is only modestly more similar than a random pair. Pattern labels carry a weak structural signal. Code shape does not reliably follow the label.

## Findings with problem numbers

**Structurally coherent families** (the ones where a shared template is plausible):
- **Count** (4038, 4035, 4044, 4048, 4049): near-identical token sequences. They count values with a specific occurrence structure, so one counting template fits.
- **Gaps and islands** (1454, 1285, 2752): nearest-peer score about 0.95. One scan-and-run-length template fits.
- **Conditional aggregation** (578, 2853, 3220) and **Conditional average** (262, 1173, 1174): consistent scan-and-accumulate shape.
- **Range difference** (3869, 3791, 3966) and **Leading zeros** (3869, 3791, 3966): one scan template, but 3869 is listed under two different labels.

**SQL is its own cluster**, with a different shape from the rest: 182 (duplicate emails, GROUP BY with HAVING), 183 (customers who never order, LEFT JOIN with IS NULL), and 1045 and 1083 (SQL walkthroughs). These have `export const sql` strings and no `frames`, so they need a separate SQL track rather than the algorithm template.

**Labels that don't match the code** (low coherence, so a template would be wrong):
- **Digit DP** (233, 788, 2376, 2801) and **Digit DP with tight flag** (2999, 2827, 3519) describe the same idea but score low against each other, so the label split is probably wrong.
- **Quickselect** (215, 462, 973) scores about 0.10. The solutions don't share a partition structure, so the label is suspect.
- **Parity argument** (810, 754, 877), **Contribution counting** (828, 2818, 3426), and **Date arithmetic** (197, 3716, 2777) score between 0.02 and 0.11.

**Near-identical solutions across problems** (cosine above 0.99): 3719 and 3721, 1076 and 2669, 1607 and 2084, 1083 and 2990 and 3051. Some of these are probably copies, and they should be checked before anything is built on them.

## What this means for presentation

Similarity can be presented in three ways, and they don't all work equally well:

1. **Family template scene.** Feasible only for the coherent families (about 48). The template should be a named scan, run-length, or accumulate shape, not a pattern label.
2. **Explicit shape metadata.** Each solution declares a shape (for example "prefix-state scan", "interval merge", "pointer window", "tree recursion", "SQL join") with a short invariant sentence. This is authored data rather than inferred, and it can be checked. It is the most promising option for the rest.
3. **Semantic cards.** Show the shared invariant text and the nearest problems side by side, with the key lines that differ. This works without any shape inference, but it doesn't show code-to-state correspondence on its own.

## Verdict

- **Template scenes are feasible for a minority of families** (about 48 of 255, plus the count and gap families above). They are not feasible as a general mechanism. Pattern labels are too noisy to drive templates automatically.
- **A new method is needed for the rest**: explicit, reviewed shape metadata per solution, with the template chosen from that metadata. SQL needs its own track.
- **Next step before building**: review the 20 near-identical pairs and the low-coherence labels (Digit DP, Quickselect, Parity, Contribution, Date arithmetic) against their statements. The labels are title-inferred and unverified, so this review decides which families exist.

## Limits of this research

- Similarity is token-based. It doesn't capture semantics, so 4038 and 4035 can look alike while solving different questions.
- Pattern labels are title-inferred, not verified against official solutions.
- Scores were computed over solved problems only. The 200-pattern goal is met by family count (255), but many families have only 3 to 5 members.
- Nothing was run in a browser. The findings come from reading the solution files and the scores.
