// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a segment tree keyed by a small value, so each range query counts the values in one class.

const SIMILAR = [
  { number: 307, title: 'Range Sum Query - Mutable', relation: 'similar_to', pattern: 'segment tree answers range queries after point updates' },
  { number: 315, title: 'Count of Smaller Numbers After Self', relation: 'similar_to', pattern: 'a Fenwick or segment tree counts values in a range' },
];

const CODE = `class Fenwick:
    def __init__(self, n):
        self.t = [0] * (n + 1)

    def add(self, i, delta):
        i += 1
        while i < len(self.t):
            self.t[i] += delta
            i += i & -i

    def prefix(self, i):                 # sum of indices 0..i
        total, i = 0, i + 1
        while i > 0:
            total += self.t[i]
            i -= i & -i
        return total

def solve(nums, queries, depth_of):
    trees = [Fenwick(len(nums)) for _ in range(6)]  # one tree per depth class
    depths = [depth_of(v) for v in nums]
    for i, d in enumerate(depths):
        trees[d].add(i, 1)
    answers = []
    for q in queries:
        if q[0] == 1:
            _, l, r, k = q
            t = trees[k]                 # the tree for depth k
            answers.append(t.prefix(r) - (t.prefix(l - 1) if l else 0))
        else:
            _, idx, v = q
            trees[depths[idx]].add(idx, -1)
            depths[idx] = depth_of(v)
            trees[depths[idx]].add(idx, 1)
    return answers
`;

export const template = {
  category: 'Bit Manipulation',
  pattern: 'Range counts per class with point updates',
  templateName: 'class-fenwick-range-count',
  title: 'Count integers with popcount-depth equal to k, with updates',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Class count', text: 'Each class gets its own tree, so the number of trees matches the number of classes.' },
    { name: 'Update', text: 'A point update removes the value from its old class and adds it to the new one.' },
  ],
  patterns: [
    { name: 'One tree per class', text: 'A range query then reads only the tree for the wanted class.' },
    { name: 'Move on update', text: 'A point change is a remove and an add, which keeps the trees correct.' },
  ],
};
