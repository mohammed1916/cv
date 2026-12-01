import { treeFromLevelOrder } from '../../components/shared/treeLayout.js'

export function parseInput(text) {
  const spec = JSON.parse(text)
  const { arr, voyage } = spec
  if (!Array.isArray(arr) || arr.length < 1 || arr.length > 15 || arr[0] === null) throw new Error('Use a level-order array of 1 to 15 entries with a non-null root.')
  const values = arr.filter(v => v !== null)
  const n = values.length
  if (new Set(values).size !== n || values.some(v => !Number.isInteger(v) || v < 1 || v > n)) throw new Error(`Node values are the distinct integers 1 to ${n}.`)
  if (!Array.isArray(voyage) || voyage.length !== n || new Set(voyage).size !== n || voyage.some(v => !values.includes(v))) {
    throw new Error('voyage must list each node value once.')
  }
  return spec
}

export function buildTrace(spec) {
  const root = treeFromLevelOrder(spec.arr)
  const { voyage } = spec
  const flipped = []
  const frames = [{ phase: 'start', activeLine: L('set res to an empty list'), pythonLine: 26, node: null, position: 0, flipped: [], why: `We do this step and repeat it until every node is matched or a mismatch stops the walk. The walk starts at the root, and voyage position 0 is the value it must match first.`, compare: null, message: `Walk the tree in preorder and match the voyage ${voyage.join(', ')}.` }]
  let position = 0
  let impossible = false
  const visit = node => {
    if (!node || impossible) return
    if (node.value !== voyage[position]) {
      impossible = true
      frames.push({ phase: 'fail', activeLine: L('return false'), pythonLine: 33, node: node.id, position, flipped: [...flipped], why: `The loop stops here because ${node.value} is at this point in the walk, but the voyage expects ${voyage[position]}. Flipping children only swaps subtrees, so no flip can repair this mismatch.`, compare: { left: { label: 'Node value', value: node.value }, right: { label: 'Voyage expects', value: voyage[position] }, op: '!=', verdict: 'Not equal, so the voyage cannot be matched.' }, message: `Expected ${voyage[position]} at position ${position}, found ${node.value}. No flips can fix this.` })
      return
    }
    position++
    if (node.left && node.left.value !== voyage[position]) {
      flipped.push(node.value)
      frames.push({ phase: 'flip', activeLine: L('append node.value to res'), pythonLine: 36, node: node.id, position, flipped: [...flipped], why: `${node.value}'s left child is ${node.left.value}, but the voyage expects ${voyage[position]} next. Swapping the children puts the right subtree first, so the flip is the only way to keep the order. We backtrack from here into the right subtree, then the left.`, compare: { left: { label: 'Left child', value: node.left.value }, right: { label: 'Voyage expects', value: voyage[position] }, op: '!=', verdict: 'Not the next value, so flip node ' + node.value + '.' }, message: `${node.value}'s left child is not next in the voyage, so visit its right subtree first.` })
      visit(node.right)
      visit(node.left)
    } else {
      frames.push({ phase: 'visit', activeLine: L('dfs(left) and then dfs(right)'), pythonLine: 38, node: node.id, position, flipped: [...flipped], why: `${node.value} is the next value in the voyage, so it matches. Its left child is missing or already next, so the walk keeps the order and goes left, then right.`, compare: { left: { label: 'Node value', value: node.value }, right: { label: 'Voyage value', value: voyage[position - 1] }, op: '==', verdict: 'Equal, so the node matches.' }, message: `${node.value} matches the voyage.` })
      visit(node.left)
      visit(node.right)
    }
  }
  visit(root)
  if (impossible) return { input: spec, root, result: [-1], frames: [...frames, { phase: 'done', activeLine: L('otherwise return [-1]'), pythonLine: 39, node: null, position, flipped: [], why: 'The walk stops here because an earlier mismatch could not be fixed by any flip, so the answer is [-1].', compare: null, message: 'The voyage cannot be matched.' }] }
  frames.push({ phase: 'done', activeLine: L('return res,'), pythonLine: 39, node: null, position, flipped: [...flipped], why: `The walk stops here because every node has been visited in preorder and matched. The flipped nodes, in the order they were found, form the answer.`, compare: null, message: `Flip ${flipped.length} node(s): ${flipped.join(', ') || 'none'}.` })
  return { input: spec, root, result: flipped, frames }
}

export const code = `flipMatchVoyage(root, voyage) returns the flipped node values, or [-1] if impossible
  set res to an empty list, and set i to 0
  dfs(node) walks the tree in preorder and matches voyage[i]
    if node is empty, then return true
    if node.value is not voyage[i], then return false
    add 1 to i
    if node.left exists and node.left.value is not voyage[i], then
      append node.value to res, and return dfs(right) and then dfs(left)
    return dfs(left) and then dfs(right)
  if dfs(root) is true, then return res, otherwise return [-1]`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def build(arr):
    if not arr or arr[0] is None:
        return None
    root = TreeNode(arr[0])
    queue = [root]
    cursor = 1
    for node in queue:
        if cursor < len(arr) and arr[cursor] is not None:
            node.left = TreeNode(arr[cursor])
            queue.append(node.left)
        cursor += 1
        if cursor < len(arr) and arr[cursor] is not None:
            node.right = TreeNode(arr[cursor])
            queue.append(node.right)
        cursor += 1
    return root

def flip_match_voyage(arr, voyage):
    root = build(arr)
    res = []
    i = 0
    def dfs(node):
        nonlocal i
        if not node:
            return True
        if node.val != voyage[i]:
            return False
        i += 1
        if node.left and node.left.val != voyage[i]:
            res.append(node.val)
            return dfs(node.right) and dfs(node.left)
        return dfs(node.left) and dfs(node.right)
    return res if dfs(root) else [-1]`
