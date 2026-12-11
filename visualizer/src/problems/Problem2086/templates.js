// Template data for the 2086 "Template" stage, one entry per alternative id.
// Code is a generic Python template for "place the fewest buckets so every hamster is next to one".
// Every code block was checked against the brute force (see the report): it returns -1 when impossible.

const SIMILAR = [
  { number: 452, title: 'Minimum Number of Arrows to Burst Balloons', relation: 'similar_to', pattern: 'counting minimum placements on a line' },
  { number: 55, title: 'Jump Game', relation: 'similar_to', pattern: 'greedy from left to right' },
  { number: 605, title: 'Can Place Flowers', relation: 'variation_of', pattern: 'greedy from left to right with a neighbour check' },
  { number: 28, title: 'Find the Index of the First Occurrence in a String', relation: 'similar_to', pattern: 'substring checks' },
  { number: 392, title: 'Is Subsequence', relation: 'similar_to', pattern: 'substring checks' },
];

const CHANGES = [
  { name: 'The loop bound', text: 'Range over the cells, 0 to n - 1. An empty input (n = 0) runs zero steps and returns 0.' },
  { name: 'The neighbour condition', text: 'Which neighbour is allowed (here: an empty cell on the right first, then on the left). A problem that needs a different neighbour changes only this test.' },
  { name: 'The early return value', text: 'The value returned when no neighbour works (here -1). Problems that always have an answer drop this branch.' },
];

const PATTERNS = [
  { name: 'Common for loop', text: 'for i in range(n): visit each index once, left to right. The state needed by later steps is kept in variables, not recomputed.' },
  { name: 'Recursive call', text: 'Recursive form: solve(i + 1, state) for "move on", with the same base case (i == n returns the count). Pass the placed or fed state as an argument, not a global.' },
  { name: 'Index checks (i + 1, i - 1)', text: 'Look one cell right (i + 1) and one cell left (i - 1). Guard both with bounds checks (i + 1 < n, i > 0) before indexing.' },
  { name: 'Null checks', text: 'Empty input returns the neutral value (0 here) before the loop. Padded versions use a sentinel wall instead of a bounds check.' },
  { name: 'Fallback', text: 'If the preferred neighbour is not usable, try the other one. If neither works, return the early value (-1).' },
];

const GREEDY_CODE = `def solve(cells):
    n = len(cells)
    placed = [False] * n          # placed[j]: a bucket sits on cell j
    count = 0
    for i in range(n):
        if cells[i] != 'H':
            continue
        if i > 0 and placed[i - 1]:       # already fed from the left
            continue
        if i + 1 < n and cells[i + 1] == '.':   # preferred: right neighbour
            placed[i + 1] = True
            count += 1
        elif i > 0 and cells[i - 1] == '.':     # fallback: left neighbour
            placed[i - 1] = True
            count += 1
        else:
            return -1
    return count`;

const BRUTE_CODE = `def solve(cells):
    n = len(cells)
    best = -1
    for mask in range(1 << n):            # every subset of cells
        if any(mask >> i & 1 and cells[i] != '.' for i in range(n)):
            continue                      # buckets only on empty cells
        ok = all(cells[i] != 'H' or (i > 0 and mask >> (i - 1) & 1)
                 or (i + 1 < n and mask >> (i + 1) & 1) for i in range(n))
        if ok and (best == -1 or bin(mask).count('1') < best):
            best = bin(mask).count('1')
    return best`;

const PADDED_CODE = `def solve(cells):
    s = '#' + cells + '#'                 # sentinel walls: i - 1 and i + 1 always exist
    placed = [False] * len(s)
    count = 0
    for i in range(1, len(s) - 1):
        if s[i] != 'H' or placed[i - 1]:
            continue
        if s[i + 1] == '.':               # the wall is not '.', so it is never chosen
            placed[i + 1] = True
            count += 1
        elif s[i - 1] == '.':
            placed[i - 1] = True
            count += 1
        else:
            return -1
    return count`;

const CONSTANT_CODE = `def solve(cells):
    n = len(cells)
    count = 0
    bucket_prev = False                   # a bucket sits on cell i - 1
    bucket_here = False                   # a bucket sits on cell i
    for i in range(n):
        place_right = False
        if cells[i] == 'H' and not bucket_prev:
            if i + 1 < n and cells[i + 1] == '.':
                count += 1
                place_right = True
            elif i > 0 and cells[i - 1] == '.':
                count += 1
            else:
                return -1
        bucket_prev = bucket_here
        bucket_here = place_right
    return count`;

const ONELINER_CODE = `def solve(cells):
    # 'HHH' in the padded string: a hamster with no free neighbour cannot be fed
    if 'HHH' in 'H' + cells + 'H':
        return -1
    # every hamster costs one bucket, minus one for each 'H.H' (one bucket feeds two)
    return cells.count('H') - cells.count('H.H')`;

const BASE = {
  category: 'Greedy',
  pattern: 'Left-to-right placement with neighbour checks',
  similarProblems: SIMILAR,
  commonChanges: CHANGES,
  patterns: PATTERNS,
};

export const TEMPLATES = {
  'alt-brute': { id: 'alt-brute', templateName: 'enumerate-subsets', title: 'Template: try every subset', code: BRUTE_CODE, ...BASE },
  'alt-padded': { id: 'alt-padded', templateName: 'padded-sentinel-scan', title: 'Template: padded string', code: PADDED_CODE, ...BASE },
  'alt-constant': { id: 'alt-constant', templateName: 'two-counter-scan', title: 'Template: two counters', code: CONSTANT_CODE, ...BASE },
  'alt-oneliner': { id: 'alt-oneliner', templateName: 'substring-count', title: 'Template: substring count', code: ONELINER_CODE, ...BASE },
  'chosen-greedy': { id: 'chosen-greedy', templateName: 'one-pass-neighbour-greedy', title: 'Template: one-pass greedy', code: GREEDY_CODE, ...BASE },
};

// The approach the user chose; the greedy template is the default.
export function templateFor(approachId) {
  return TEMPLATES[approachId] ?? TEMPLATES['chosen-greedy'];
}
