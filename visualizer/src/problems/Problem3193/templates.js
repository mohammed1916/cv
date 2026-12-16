// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 629, title: "K Inverse Pairs Array", relation: "similar_to", pattern: "count permutations by number of inversions" },
  { number: 315, title: "Count of Smaller Numbers After Self", relation: "similar_to", pattern: "inversion style counting" },
];

const CODE = `def count_permutations(n, requirements):
    MOD = 1000000007
    need = {}
    for end, cnt in requirements:
        if need.get(end, cnt) != cnt:
            return 0
        need[end] = cnt
    ways = [1]                                  # inversion counts of the empty prefix
    for i in range(n):
        nxt = [0] * (len(ways) + i)
        for j, w in enumerate(ways):
            for t in range(i + 1):              # new element adds t inversions
                nxt[j + t] = (nxt[j + t] + w) % MOD
        if i in need:
            nxt = [v if j == need[i] else 0 for j, v in enumerate(nxt)]
        ways = nxt
    return sum(ways) % MOD
`;

export const template = {
  category: 'Data Structures',
  pattern: 'Fenwick count of greater values',
  templateName: 'fenwick-inversion-count',
  title: 'Count the number of inversions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Prefix constraints", text: "Each requirement fixes the inversion count of one prefix, so zero out other counts at that length." },
    { name: "Window sum", text: "Use prefix sums over the table to make each length step linear instead of quadratic." },
    { name: "Conflict", text: "Two different counts for the same prefix make the answer zero." },
  ],
  patterns: [
    { name: "Insert in order", text: "Placing the next element adds between zero and its length minus one new inversions." },
    { name: "Count table", text: "ways[j] counts prefixes with exactly j inversions." },
    { name: "Filter at constraints", text: "At a constrained prefix keep only the required count." },
  ],
};
