// Post-order check: a subtree is univalue when both child subtrees are univalue and every
// existing child has the same value as its parent. Each node is visited once.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start the count at zero and check the root subtree.' },
  { id: 'visit', label: 'Visit', description: 'Enter a node. An empty slot is univalue by definition.' },
  { id: 'mismatch', label: 'Not univalue', description: 'A child subtree is not univalue, or a child value differs from this node.' },
  { id: 'count', label: 'Count', description: 'Both child subtrees are univalue and match this node, so this subtree is counted.' },
  { id: 'done', label: 'Complete', description: 'Return the number of univalue subtrees.' },
]

// The tree is given as a level-order array in heap layout: node i has children 2i+1 and 2i+2.
// null marks an empty slot. Visual limit: the values must be integers, and a present node
// may not sit under an empty slot. Official node-count and value limits are not enforced here
// (unverified against a local statement).
export function parseInput(text) {
  let values
  try {
    values = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of integers and nulls, for example [5,1,5,null,5].')
  }
  if (!Array.isArray(values)) throw new Error('Input must be a JSON array.')
  values.forEach((value, index) => {
    if (value !== null && !Number.isInteger(value)) throw new Error(`Entry ${index} must be an integer or null.`)
    if (value !== null && index > 0 && values[(index - 1) >> 1] === null) {
      throw new Error(`Entry ${index} has an empty parent slot.`)
    }
  })
  return values
}

export function buildTrace(values) {
  const n = values.length
  const exists = i => i < n && values[i] !== null
  const status = values.map(value => (value === null ? 'empty' : 'pending'))
  const frames = []
  let count = 0
  const push = fields => frames.push({ node: null, activeLine: 2, ...fields, count, status: [...status] })

  push({ phase: 'init', activeLine: 2, why: `We do this check on each node and repeat it until the root has been checked. Each univalue subtree adds one to the count. Start with count 0 for ${values.filter(v => v !== null).length} node(s).`, compare: null, message: `Start with count 0 for ${values.filter(v => v !== null).length} node(s).` })

  function check(i) {
    if (!exists(i)) return true
    status[i] = 'visiting'
    push({ phase: 'visit', node: i, activeLine: 4, why: `Node ${i} holds ${values[i]}. Its own answer depends on its children, so we check the left and right subtrees before judging it.`, compare: null, message: `Enter node ${i} (value ${values[i]}).` })
    const leftUni = check(2 * i + 1)
    const rightUni = check(2 * i + 2)
    if (!leftUni || !rightUni) {
      status[i] = 'mixed'
      push({ phase: 'mismatch', node: i, activeLine: 7, why: `The check stops here for node ${i}, because a child subtree already failed. A subtree containing a mixed value cannot be univalue, so node ${i} is not counted and returns false.`, compare: null, message:`Node ${i} has a child subtree that is not univalue, so it is not counted.` })
      return false
    }
    const left = 2 * i + 1
    const right = 2 * i + 2
    if (exists(left) && values[left] !== values[i]) {
      status[i] = 'mixed'
      push({ phase: 'mismatch', node: i, activeLine: 8, why: `The check stops here, because the left child ${values[left]} differs from node ${i} (${values[i]}). This subtree is not univalue, so it returns false.`, compare: { left: { label: 'Left child', value: values[left] }, right: { label: 'Node', value: values[i] }, op: '!=', verdict: 'Different, so the subtree is not univalue.' }, message:`Left child ${values[left]} differs from node ${i} (${values[i]}), so it is not univalue.` })
      return false
    }
    if (exists(right) && values[right] !== values[i]) {
      status[i] = 'mixed'
      push({ phase: 'mismatch', node: i, activeLine: 9, why: `The check stops here, because the right child ${values[right]} differs from node ${i} (${values[i]}). This subtree is not univalue, so it returns false.`, compare: { left: { label: 'Right child', value: values[right] }, right: { label: 'Node', value: values[i] }, op: '!=', verdict: 'Different, so the subtree is not univalue.' }, message:`Right child ${values[right]} differs from node ${i} (${values[i]}), so it is not univalue.` })
      return false
    }
    status[i] = 'uni'
    count += 1
    const compared = exists(left) ? left : exists(right) ? right : null
    const compare = compared === null ? null : { left: { label: compared === left ? 'Left child' : 'Right child', value: values[compared] }, right: { label: 'Node', value: values[i] }, op: '==', verdict: 'Same value, so this child does not break the subtree.' }
    push({ phase: 'count', node: i, activeLine: 10, why: `Both child subtrees are univalue and every child matches node ${i}. The subtree is univalue, so the count rises to ${count}.`, compare, message:`Subtree at node ${i} is univalue (${values[i]}). Count is now ${count}.` })
    return true
  }

  check(0)
  push({ phase: 'done', activeLine: 12, why: `The loop stops here because the root has been fully checked, so every node was visited once. The count of univalue subtrees is ${count}.`, compare: null, message:`Done: ${count} univalue subtree(s).` })
  return { input: values, result: count, frames }
}

export const code = [
  'FUNCTION countUnivalueSubtrees(root)',
  '  count ← 0',
  '  FUNCTION check(node) RETURNS boolean',
  '    IF node is empty THEN RETURN true',
  '    leftUni ← check(node.left)',
  '    rightUni ← check(node.right)',
  '    IF NOT leftUni OR NOT rightUni THEN RETURN false',
  '    IF node.left exists AND node.left.val ≠ node.val THEN RETURN false',
  '    IF node.right exists AND node.right.val ≠ node.val THEN RETURN false',
  '    count ← count + 1; RETURN true',
  '  check(root)',
  '  RETURN count',
]

export const python = `def count_univalue_subtrees(root):
    count = 0
    def check(node):
        nonlocal count
        if node is None:
            return True
        left_uni = check(node.left)
        right_uni = check(node.right)
        if not left_uni or not right_uni:
            return False
        if node.left and node.left.val != node.val:
            return False
        if node.right and node.right.val != node.val:
            return False
        count += 1
        return True
    check(root)
    return count
`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 7, 6: 8, 7: 9, 8: 11, 9: 13, 10: 15, 11: 17, 12: 18 }
