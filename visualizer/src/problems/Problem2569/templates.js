// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the lazy range flip: a segment tree counts ones, and a flip toggles a whole node without visiting leaves.

const CODE = `def handle_queries(nums1, nums2, queries):
    n = len(nums1)
    cnt = [0] * (4 * n)                # ones in each node
    lazy = [False] * (4 * n)           # node is waiting to be flipped
    def build(node, l, r):
        if l == r:
            cnt[node] = nums1[l]
            return
        m = (l + r) // 2
        build(2 * node, l, m)
        build(2 * node + 1, m + 1, r)
        cnt[node] = cnt[2 * node] + cnt[2 * node + 1]
    def apply(node, l, r):
        cnt[node] = (r - l + 1) - cnt[node]
        lazy[node] = not lazy[node]
    def push(node, l, r):
        if lazy[node]:
            m = (l + r) // 2
            apply(2 * node, l, m)
            apply(2 * node + 1, m + 1, r)
            lazy[node] = False
    def flip(node, l, r, a, b):
        if b < l or r < a:
            return
        if a <= l and r <= b:
            apply(node, l, r)
            return
        push(node, l, r)
        m = (l + r) // 2
        flip(2 * node, l, m, a, b)
        flip(2 * node + 1, m + 1, r, a, b)
        cnt[node] = cnt[2 * node] + cnt[2 * node + 1]
    build(1, 0, n - 1)
    out = []
    for kind, a, b in queries:
        if kind == 1:
            flip(1, 0, n - 1, a, b)
        elif kind == 3:
            out.append(cnt[1])                 # ones now; nums2 totals are built from these counts
    return out
`;

const SIMILAR = [
  { number: 307, title: 'Range Sum Query - Mutable', relation: 'similar_to', pattern: 'segment tree with updates' },
  { number: 995, title: 'Minimum Number of K Consecutive Bit Flips', relation: 'general_pattern', pattern: 'range flips of a binary array' },
];

export const template = {
  category: 'Segment Tree',
  pattern: 'Range flip with a lazy mark',
  templateName: 'lazy-range-flip',
  title: 'Range flips on a binary array with running totals',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operation', text: 'Replace the flip with an add or assign, and change apply to match.' },
    { name: 'Query', text: 'Read a range total instead of the root total by adding a range query.' },
    { name: 'Size', text: 'Allocate four times the length for the node arrays.' },
  ],
  patterns: [
    { name: 'Mark, do not visit', text: 'A fully covered node is updated at once and its children are left alone.' },
    { name: 'Push down on demand', text: 'A mark moves to the children only when a partial overlap needs them.' },
    { name: 'Recombine on the way up', text: 'A node total is always the sum of its children after an update.' },
  ],
};
