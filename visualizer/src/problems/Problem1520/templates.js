// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is interval selection: close each group's span, then pick the earliest finishing spans.

const SIMILAR = [
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort by end and keep the earliest-finishing interval' },
  { number: 452, title: 'Minimum Number of Arrows to Burst Balloons', relation: 'similar_to', pattern: 'greedy by right end on intervals' },
  { number: 763, title: 'Partition Labels', relation: 'variation_of', pattern: 'a letter span must close before a cut is allowed' },
];

const CODE = `def max_non_overlapping(s):
    first, last = {}, {}
    for i, c in enumerate(s):
        first.setdefault(c, i)
        last[c] = i
    spans = []
    for c in first:
        l, r = first[c], last[c]
        ok = True
        for i in range(l, r + 1):          # expand until every letter inside fits
            if first[s[i]] < l:
                ok = False
                break
            r = max(r, last[s[i]])
        if ok:
            spans.append((r, l))
    spans.sort()                          # earliest right end first
    chosen, end = [], -1
    for r, l in spans:
        if l > end:
            chosen.append(s[l])
            end = r
    return chosen
`;

export const template = {
  category: 'Greedy',
  pattern: 'Earliest-ending non-overlapping spans',
  templateName: 'earliest-end-interval-select',
  title: 'Maximum non-overlapping substring spans',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Span rule', text: 'If a span must hold a letter, expand it with the same first and last positions.' },
    { name: 'Tie break', text: 'Sort equal right ends by the shorter span to keep more options open.' },
    { name: 'Weight', text: 'With weights, switch from greedy selection to a DP over sorted spans.' },
  ],
  patterns: [
    { name: 'Close the span', text: 'A span is valid only when every letter inside it keeps its occurrences inside.' },
    { name: 'Earliest end first', text: 'Choosing the span that ends first leaves the most room for the rest.' },
    { name: 'Overlap test', text: 'Two spans are separate when the next start is past the last chosen end.' },
  ],
};
