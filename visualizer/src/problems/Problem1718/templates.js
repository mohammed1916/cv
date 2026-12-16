// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is backtracking that fills the largest unused value first and checks the distance rule for repeats.

const SIMILAR = [
  { number: 46, title: 'Permutations', relation: 'similar_to', pattern: 'place values into positions with backtracking' },
  { number: 51, title: 'N-Queens', relation: 'similar_to', pattern: 'try a choice, recurse, and undo it' },
];

const CODE = `def construct_sequence(n):
    size = 2 * n - 1
    seq = [0] * size
    used = [False] * (n + 1)

    def place(i):
        if i == size:
            return True
        if seq[i] != 0:
            return place(i + 1)
        for v in range(n, 0, -1):          # try the largest value first
            if used[v]:
                continue
            if v == 1:
                j = i
                ok = True
            else:
                j = i + v
                ok = j < size and seq[j] == 0
            if not ok:
                continue
            used[v] = True
            seq[i] = v
            if v != 1:
                seq[j] = v
            if place(i + 1):
                return True
            used[v] = False
            seq[i] = 0
            if v != 1:
                seq[j] = 0
        return False

    place(0)
    return seq
`;

export const template = {
  category: 'Backtracking',
  pattern: 'Greedy order with undo',
  templateName: 'backtrack-place-largest-first',
  title: 'Construct the lexicographically largest valid sequence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Gap rule', text: 'Change the offset that a repeated value must keep.' },
    { name: 'Value set', text: 'Change the value range or the number of copies of each value.' },
    { name: 'Order', text: 'Try values in the order that the statement prefers.' },
  ],
  patterns: [
    { name: 'Largest first', text: 'Trying big values first gives the lexicographically largest answer when a solution is found early.' },
    { name: 'Fill the first gap', text: 'Always place a value at the first empty slot to keep the search small.' },
    { name: 'Undo on failure', text: 'Restore every cell that a choice touched before trying the next value.' },
  ],
};
