import { treeFromLevelOrder } from '../../components/shared/treeLayout.js'

export function parseInput(text) {
  const arr = JSON.parse(text)
  if (!Array.isArray(arr) || arr.length < 1 || arr.length > 15 || arr[0] === null) throw new Error('Use a level-order array of 1 to 15 entries with a non-null root.')
  if (arr.some(v => v !== null && (!Number.isInteger(v) || v < 0 || v > 25))) throw new Error('Values are integers from 0 to 25 (letters a to z), or null.')
  return arr
}

const letter = v => String.fromCharCode(97 + v)

export function buildTrace(arr) {
  const root = treeFromLevelOrder(arr)
  let best = null
  const frames = [{ phase: 'start', activeLine: L('set best to nothing'), pythonLine: P('best = None'), node: null, path: '', best: null, compare: null,
    why: 'We walk from the root down to every leaf. Each leaf gives one word, read from the leaf up to the root, and the smallest word wins.',
    message: 'Walk down from the root. At each leaf, the string reads from the leaf up to the root.' }]
  const visit = (node, path) => {
    if (!node) return
    // path holds the letters from the root down to this node; each leaf reads them in reverse.
    const next = path + letter(node.value)
    if (!node.left && !node.right) {
      const word = [...next].reverse().join('')
      const prevBest = best
      if (best === null || word < best) best = word
      frames.push({ phase: 'leaf', activeLine: L('if best is unset'), pythonLine: P('if best is None or word < best'), node: node.id, path: next, best,
        compare: { left: { label: 'This word', value: word }, right: { label: 'Best before', value: prevBest ?? 'none' }, op: prevBest === null || word < prevBest ? '<' : '>=', verdict: prevBest === null ? 'There is no best yet, so this word becomes the best.' : word < prevBest ? 'It is smaller, so it replaces the best.' : 'It is not smaller, so the best stays.' },
        why: `The leaf ${node.value} gives the word ${word}, read from the leaf up to the root. ${prevBest === null ? 'There is no best yet, so it becomes the best.' : word < prevBest ? `It is smaller than ${prevBest}, so it replaces the best.` : `It is not smaller than ${prevBest}, so the best stays ${prevBest}.`}`,
        message: `Leaf ${node.value} reads ${word}. Best so far: ${best}.` })
      return
    }
    frames.push({ phase: 'visit', activeLine: L('for each child'), pythonLine: P('path = path + chr'), node: node.id, path: next, best, compare: null,
      why: `Extend the path with ${letter(node.value)}: the letters so far, from the root down, are ${next}. The children are checked next, one after the other.`,
      message: `Extend the path with ${letter(node.value)}.` })
    visit(node.left, next)
    visit(node.right, next)
  }
  visit(root, '')
  frames.push({ phase: 'done', activeLine: L('return best'), pythonLine: P('return best'), node: null, path: '', best, compare: null,
    why: `The loop stops here because every path from the root to a leaf has been read, so no word is left to compare. The smallest word is ${best}.`,
    message: `Smallest string: ${best}.` })
  return { input: arr, root: treeFromLevelOrder(arr), result: best, frames }
}

export const code = `smallest string starting from a leaf (root):
  set best to nothing
  call visit on the root with an empty path
  return best

visit(node, path):
  if node is empty then stop
  add the letter of this node to the end of path
  if this node is a leaf then
    read path backwards, from the leaf up to the root, to get a word
    if best is unset or the word is smaller than best then
      set best to the word
  otherwise
    for each child of this node, call visit on that child with path`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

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

def smallest_from_leaf(arr):
    best = None
    def visit(node, path):
        nonlocal best
        if node is None:
            return
        path = path + chr(97 + node.val)
        if node.left is None and node.right is None:
            word = path[::-1]
            if best is None or word < best:
                best = word
            return
        for child in (node.left, node.right):
            visit(child, path)
    visit(build(arr), '')
    return best
`
