// Morris-style flattening: splice each left subtree in front of the right subtree, then walk the new right chain.
export const phases = [
  { id: 'init', label: 'Start', description: 'Keep node identities fixed and change only their pointers.' },
  { id: 'check', label: 'Check node', description: 'If cur has a left child, its subtree must move to the right side.' },
  { id: 'visit', label: 'Find rightmost', description: 'Walk to the rightmost node of the left subtree, or advance cur along the chain.' },
  { id: 'update', label: 'Rewire', description: 'Attach the old right subtree after pre, move the left subtree to cur.right, and clear cur.left.' },
  { id: 'done', label: 'Complete', description: 'Every left pointer is null, and the right chain lists the preorder values.' },
]

// Visual limit: at most 200 level-order slots. Values are integers from -100 to 100, or null for a missing node.
const MAX_SLOTS = 200
export function parseInput(text) {
  let data
  try { data = JSON.parse(text) } catch { throw new Error('Input must be a JSON array in level order, e.g. [1,2,5,3,4,null,6].') }
  const root = Array.isArray(data) ? data : data && typeof data === 'object' && Array.isArray(data.root) ? data.root : null
  if (!root) throw new Error('Input must be a level-order array, or an object with a "root" array.')
  if (root.length > MAX_SLOTS) throw new Error(`Use at most ${MAX_SLOTS} slots for this trace.`)
  if (root.length > 0 && root[0] === null) throw new Error('The root slot cannot be null when the tree is non-empty.')
  for (const v of root) if (v !== null && (!Number.isInteger(v) || v < -100 || v > 100)) throw new Error('Values must be integers from -100 to 100, or null.')
  return { root }
}

// Slot index is the node identity. Children of the k-th present node take the next two slots, null or not.
function levelOrderLinks(root) {
  const n = root.length
  const left = Array(n).fill(null), right = Array(n).fill(null)
  if (n === 0) return { left, right }
  const queue = [0]
  let next = 1
  for (let head = 0; head < queue.length; head++) {
    const i = queue[head]
    for (const side of ['left', 'right']) {
      const slot = next++
      if (slot < n && root[slot] !== null) { (side === 'left' ? left : right)[i] = slot; queue.push(slot) }
    }
  }
  return { left, right }
}

export function buildTrace(input) {
  const root = input.root
  const { left, right } = levelOrderLinks(root)
  const top = root.length ? 0 : null
  const frames = []
  const settled = []
  let cur = top, pre = null, changed = null

  const chain = () => {
    const ids = []
    const seen = new Set()
    for (let id = top; id !== null && !seen.has(id); id = right[id]) { seen.add(id); ids.push(id) }
    return ids
  }
  // Each frame states its own reason from its own values; compare is set only on the loop and left-child checks.
  const val = id => (id === null || id === undefined ? 'nothing' : root[id])
  const snap = (phase, activeLine, message, compare = null, why = '') => {
    frames.push({
      why: why || message, compare,
      phase, activeLine, message, cur, pre, changed,
      settled: [...settled],
      values: [...root],
      links: left.map((l, i) => ({ left: l, right: right[i] })),
      chain: chain(),
    })
    changed = null
  }

  snap('init', 2, root.length ? `Start at the root ${root[0]}; node identities stay fixed.` : 'Empty tree: nothing to flatten.', null,
    root.length ? `We splice one left subtree at a time and repeat until the cursor runs off the end of the chain. Here the cursor starts at ${root[0]}.` : 'An empty tree has no nodes, so there is nothing to splice.')
  while (cur !== null) {
    snap('check', 3, `cur is node ${root[cur]}, so the loop continues.`, { left: { label: 'cur', value: root[cur] }, right: { label: 'null', value: null }, op: '!==', verdict: 'cur is a real node, so the loop continues.' }, `cur is ${root[cur]}, which is not null, so this round of the loop runs.`)
    snap('check', 4, left[cur] === null ? `Node ${root[cur]} has no left child, so nothing moves.` : `Node ${root[cur]} has a left child to splice in.`, { left: { label: 'left child', value: left[cur] === null ? null : root[left[cur]] }, right: { label: 'null', value: null }, op: '!==', verdict: left[cur] === null ? 'No left child, so nothing moves.' : 'A left child exists, so it is spliced in.' }, left[cur] === null ? `${root[cur]} has no left child, so there is nothing to move and cur simply advances.` : `${root[cur]} has left child ${root[left[cur]]}, so that subtree must move to the right side.`)
    if (left[cur] !== null) {
      pre = left[cur]
      snap('visit', 5, `Start the search at the left child ${root[pre]}.`, null, `The rightmost node of ${root[cur]}'s left subtree is where the old right subtree must hang, so the search starts at ${root[pre]}.`)
      while (right[pre] !== null) {
        pre = right[pre]
        snap('visit', 5, `Follow the right pointer to ${root[pre]}.`, null, `${root[pre]} still has a right child, so the search must keep going right to find the rightmost node.`)
      }
      right[pre] = right[cur]
      changed = { from: pre, side: 'right', to: right[pre] }
      snap('update', 6, `Attach the old right subtree after ${root[pre]}.`, null, `${root[pre]} is the rightmost node on the left side, so the old right subtree ${val(right[pre])} is attached after it.`)
      right[cur] = left[cur]
      changed = { from: cur, side: 'right', to: right[cur] }
      snap('update', 7, `Move the left subtree to the right of ${root[cur]}.`, null, `The left subtree now sits on ${root[cur]}'s right, so the walk continues into it instead of the old right subtree.`)
      left[cur] = null
      changed = { from: cur, side: 'left', to: null }
      snap('update', 8, `Clear the left pointer of ${root[cur]}.`, null, `${root[cur]}'s left pointer is cleared, because the flattened chain may only use right pointers.`)
    }
    settled.push(cur)
    pre = null
    cur = right[cur]
    if (cur === null) {
      snap('visit', 9, 'Reached the end of the chain.', null, 'The loop stops here because cur is null: there is no next node on the right chain to visit.')
    } else {
      snap('visit', 9, `Advance to ${root[cur]} along the right pointer.`, null, `Move cur to ${root[cur]}, the next node on the right chain, and check it again.`)
    }
  }
  const ids = chain()
  const result = ids.map(id => root[id])
  snap('done', 10, 'Every left pointer is null. The right chain lists the values in preorder.', null, `Every left pointer is cleared, so the right chain ${result.join(', ')} is the preorder of the original tree.`)
  return { input, result, frames }
}

export const code = [
  { line: 1, text: 'flatten the tree in place' },
  { line: 2, text: 'cur = root' },
  { line: 3, text: 'while cur is not empty' },
  { line: 4, text: 'if cur has a left child' },
  { line: 5, text: 'find the rightmost node of the left subtree as pre' },
  { line: 6, text: 'attach the old right subtree to pre.right' },
  { line: 7, text: 'move the left subtree to cur.right' },
  { line: 8, text: 'clear cur.left' },
  { line: 9, text: 'cur = cur.right' },
  { line: 10, text: 'return the right chain values in order' },
]

export const python = `def flatten_tree(root):
    n = len(root)
    if n == 0 or root[0] is None:
        return []
    left = [None] * n
    right = [None] * n
    queue = [0]
    nxt = 1
    head = 0
    while head < len(queue):
        i = queue[head]
        head += 1
        for side in ("left", "right"):
            slot = nxt
            nxt += 1
            if slot < n and root[slot] is not None:
                if side == "left":
                    left[i] = slot
                else:
                    right[i] = slot
                queue.append(slot)
    cur = 0
    while cur is not None:
        if left[cur] is not None:
            pre = left[cur]
            while right[pre] is not None:
                pre = right[pre]
            right[pre] = right[cur]
            right[cur] = left[cur]
            left[cur] = None
        cur = right[cur]
    result = []
    cur = 0
    while cur is not None:
        result.append(root[cur])
        cur = right[cur]
    return result`

// Pseudocode line -> Python line of the same operation.
export const pythonLineMap = { 1: 1, 2: 22, 3: 23, 4: 24, 5: 26, 6: 28, 7: 29, 8: 30, 9: 31, 10: 37 }
