// Root-by-root recursion: every value v in a range can be the root, and the left and right ranges are built recursively.
export const phases = [
  { id: 'choose_root', label: 'Choose root', description: 'Try each value in the range as the root of the next tree.' },
  { id: 'base', label: 'Empty range', description: 'An empty range of values gives the single empty tree.' },
  { id: 'build_subtrees', label: 'Build subtrees', description: 'Build every left subtree and every right subtree for this root.' },
  { id: 'combine', label: 'Combine', description: 'Pair each left shape with each right shape under this root to make new trees.' },
  { id: 'done', label: 'Complete', description: 'Every structurally unique binary search tree on values 1..n has been produced.' },
]

// Official constraint: 1 <= n <= 8.
export function parseInput(text) {
  const s = String(text ?? '').trim()
  if (s === '') throw new Error('Enter n, an integer from 1 to 8.')
  if (!/^\d+$/.test(s)) throw new Error('Enter n as a whole number.')
  const n = Number(s)
  if (n < 1 || n > 8) throw new Error('The problem allows n from 1 to 8.')
  return n
}

// The recursive generator. An empty range returns [null], the single empty tree.
export function generate(start, end) {
  if (start > end) return [null]
  const trees = []
  for (let root = start; root <= end; root++) {
    const leftTrees = generate(start, root - 1)
    const rightTrees = generate(root + 1, end)
    for (const left of leftTrees) {
      for (const right of rightTrees) {
        trees.push({ val: root, left, right })
      }
    }
  }
  return trees
}

export function buildTrace(n) {
  const frames = []
  let trees = []
  const push = fields => frames.push({
    n, root: null, leftCount: null, rightCount: null, newCount: 0, why: null, compare: null,
    count: trees.length, trees: trees.slice(), ...fields,
  })

  push({ phase: 'choose_root', activeLine: 1, why: `Trying each value as the root covers every shape for n = ${n}, since the root decides how the other values split.`,
    message: `generate(1, ${n}): build every structurally unique binary search tree that stores the values 1..${n}.` })

  for (let root = 1; root <= n; root++) {
    push({ phase: 'choose_root', activeLine: 4, root,
      why: `Root ${root} is at most ${n}, so it is tried. Values 1..${root - 1} go left and ${root + 1}..${n} go right.`,
      compare: { left: { label: 'Root', value: root }, right: { label: 'Last value n', value: n }, op: '<=', verdict: `${root} is still in range, so root ${root} is tried.` },
      message: `Choose root = ${root}. Values below it form the left range, values above it form the right range.` })
    if (root === 1) {
      push({ phase: 'base', activeLine: 2, root, why: 'With root 1 there are no values below it, so the left side has one empty shape.',
      message: 'The left range is empty, so its only shape is the empty tree.' })
    }
    const leftTrees = generate(1, root - 1)
    const rightTrees = generate(root + 1, n)
    if (root === n) {
      push({ phase: 'base', activeLine: 2, root, why: `With root ${n} there are no values above it, so the right side has one empty shape.`,
      message: 'The right range is empty, so its only shape is the empty tree.' })
    }
    push({ phase: 'build_subtrees', activeLine: 5, root, leftCount: leftTrees.length, rightCount: rightTrees.length,
      why: `The left range 1..${root - 1} has ${leftTrees.length} shape(s) and the right range ${root + 1}..${n} has ${rightTrees.length}. Each pair makes one tree, so the new count is ${leftTrees.length} × ${rightTrees.length}.`,
      message: `Left range has ${leftTrees.length} shape(s) and right range has ${rightTrees.length}. Each pair gives one tree rooted at ${root}.` })

    const rootTrees = []
    for (const left of leftTrees) {
      for (const right of rightTrees) {
        rootTrees.push({ val: root, left, right })
      }
    }
    trees = trees.concat(rootTrees)
    push({ phase: 'combine', activeLine: 9, root, leftCount: leftTrees.length, rightCount: rightTrees.length, newCount: rootTrees.length,
      why: `These ${rootTrees.length} new trees all have root ${root}. Adding them keeps every shape for this root, and no other root produces them.`,
      message: `Add ${rootTrees.length} tree(s) with root ${root}. Running total: ${trees.length}.` })
  }

  push({ phase: 'done', activeLine: 11, why: `The loop stops here because root has passed ${n}, so every root from 1 to ${n} has been tried.`,
    message: `Done. ${trees.length} structurally unique tree(s) store the values 1..${n}.` })
  return { input: n, result: trees, frames }
}

export const code = [
  'FUNCTION generate(start, end)',
  '  IF start > end THEN RETURN [the empty tree]',
  '  trees ← empty list',
  '  FOR root ← start TO end',
  '    leftTrees ← generate(start, root - 1)',
  '    rightTrees ← generate(root + 1, end)',
  '    FOR EACH l IN leftTrees',
  '      FOR EACH r IN rightTrees',
  '        ADD node(root, l, r) TO trees',
  '  RETURN trees',
  '  generateTrees(n) = RETURN generate(1, n)',
]

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right
class Solution:
    def generateTrees(self, n):
        def generate(start, end):
            if start > end:
                return [None]
            trees = []
            for root in range(start, end + 1):
                left_trees = generate(start, root - 1)
                right_trees = generate(root + 1, end)
                for l in left_trees:
                    for r in right_trees:
                        trees.append(TreeNode(root, l, r))
            return trees
        return generate(1, n)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 8, 2: 9, 3: 11, 4: 12, 5: 13, 6: 14, 7: 15, 8: 16, 9: 17, 10: 18, 11: 19 }
