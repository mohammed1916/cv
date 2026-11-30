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

  push({ phase: 'choose_root', activeLine: 1, why: 'The answer is every tree on 1..n, built one root at a time so each shape is produced once.',
    message: `generate(1, ${n}): build every structurally unique binary search tree that stores the values 1..${n}.` })

  for (let root = 1; root <= n; root++) {
    push({ phase: 'choose_root', activeLine: 4, root, why: 'Trying each value as the root covers every shape, since the root fixes how the range splits.',
    message: `Choose root = ${root}. Values below it form the left range, values above it form the right range.` })
    if (root === 1) {
      push({ phase: 'base', activeLine: 2, root, why: 'With the root at the lowest value, the left range has no values, so it has one empty shape.',
      message: 'The left range is empty, so its only shape is the empty tree.' })
    }
    const leftTrees = generate(1, root - 1)
    const rightTrees = generate(root + 1, n)
    if (root === n) {
      push({ phase: 'base', activeLine: 2, root, why: 'With the root at the highest value, the right range has no values, so it has one empty shape.',
      message: 'The right range is empty, so its only shape is the empty tree.' })
    }
    push({ phase: 'build_subtrees', activeLine: 5, root, leftCount: leftTrees.length, rightCount: rightTrees.length,
      why: 'Each left shape pairs with each right shape, so the number of new trees is their product.',
      message: `Left range has ${leftTrees.length} shape(s) and right range has ${rightTrees.length}. Each pair gives one tree rooted at ${root}.` })

    const rootTrees = []
    for (const left of leftTrees) {
      for (const right of rightTrees) {
        rootTrees.push({ val: root, left, right })
      }
    }
    trees = trees.concat(rootTrees)
    push({ phase: 'combine', activeLine: 9, root, leftCount: leftTrees.length, rightCount: rightTrees.length, newCount: rootTrees.length,
      why: 'These new trees all share this root, and they are added to the running list.',
      message: `Add ${rootTrees.length} tree(s) with root ${root}. Running total: ${trees.length}.` })
  }

  push({ phase: 'done', activeLine: 11, why: 'Every root has been tried, so the collected list holds all unique shapes.',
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
