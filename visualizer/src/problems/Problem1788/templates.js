// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Prefix sums of positive values, plus a table of the best left end for each value.

const SIMILAR = [
  { number: 560, title: "Subarray Sum Equals K", relation: "similar_to", pattern: "prefix sums stored in a hash table" },
  { number: 53, title: "Maximum Subarray", relation: "general_pattern", pattern: "a running best over prefix values" },
  { number: 523, title: "Continuous Subarray Sum", relation: "similar_to", pattern: "a hash table of earlier prefix states" },
];

const CODE = `def maximize_beauty(flowers):
    n = len(flowers)
    prefix = [0] * (n + 1)
    for i, v in enumerate(flowers):
        prefix[i + 1] = prefix[i] + max(v, 0)
    best_left = {}
    best = None
    for j, v in enumerate(flowers):
        if v in best_left:
            candidate = best_left[v] + v + prefix[j]
            best = candidate if best is None else max(best, candidate)
        cand = v - prefix[j + 1]
        if v not in best_left or cand > best_left[v]:
            best_left[v] = cand
    return best
`;

export const template = {
  category: "Array",
  pattern: "Prefix sums and a best-left table",
  templateName: "prefix-sum-equal-ends",
  title: "Maximise the beauty of a garden between equal ends",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Length rule", text: "Change the window test when the ends need a gap." },
    { name: "Sign", text: "Positive values only are added; change the sum when negative values count." },
    { name: "Answer type", text: "Return nothing when no equal pair exists." },
  ],
  patterns: [
    { name: "Prefix table", text: "Prefix sums give the total of any range in constant time." },
    { name: "Best left end", text: "Each value keeps the best earlier start for its matching ends." },
    { name: "Scan once", text: "One pass with a table finds every valid pair." },
  ],
};
