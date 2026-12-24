import { treeFromLevelOrder } from '../../components/shared/treeLayout.js'

export function parseInput(text) {
  const values = JSON.parse(text)
  if (!Array.isArray(values) || values.length < 1 || values.length > 3000 || values.some(v => v !== null && (!Number.isInteger(v) || Math.abs(v) > 1000))) throw new Error('Enter a LeetCode level-order array of 1–3,000 items: integers from −1,000 to 1,000 or null.')
  if (values[0] === null) throw new Error('The root cannot be null.')
  return values
}

export function buildTrace(values) {
  const root = treeFromLevelOrder(values)
  const frames = [{ phase: 'start', current: null, text: '', activeLine: 2, message: 'Write the root value, then each child in parentheses; an empty right child is omitted.' }]
  const parts = []
  // Additive fields: depth, slot ('root' | 'left' | 'right'), parent value, leaf, and emptyLeft
  // (the parent has a right child but no left child, so an empty '()' is written for the left group).
  function walk(node, depth, slot, parent) {
    if (!node) return
    parts.push(String(node.value))
    const childCount = (node.left ? 1 : 0) + (node.right ? 1 : 0)
    frames.push({ phase: 'write', current: node.id, text: parts.join(''), activeLine: 4, message: `Write ${node.value}.`, depth, slot, parent, leaf: childCount === 0, emptyLeft: !node.left && !!node.right })
    if (node.left || node.right) {
      parts.push('(')
      walk(node.left, depth + 1, 'left', node.value)
      parts.push(')')
      if (node.right) { parts.push('('); walk(node.right, depth + 1, 'right', node.value); parts.push(')') }
    }
  }
  walk(root, 0, 'root', null)
  const result = parts.join('')
  frames.push({ phase: 'done', current: null, text: result, result, activeLine: 8, message: `String: ${result}` })
  return { input: values, root, result, frames }
}

export const code = `if (!root) return ''
let text = String(root.val)
if (root.left || root.right) {
  text += '(' + tree2str(root.left) + ')'
  if (root.right) text += '(' + tree2str(root.right) + ')'
}
return text`.split('\n').map((text, index) => ({ line: index + 1, text }))

// The tree-family visualizer reports its own step numbers (1 setup, 3 recurse, 4 combine, 5 return).
export const LINE_MAP = { 1: 1, 3: 4, 4: 2, 5: 7 }

export const python = `def tree2str(root):
    def build(values):
        if not values or values[0] is None:
            return None
        top = {'val': values[0], 'left': None, 'right': None}
        queue, i = [top], 1
        while queue and i < len(values):
            current = queue.pop(0)
            if values[i] is not None:
                current['left'] = {'val': values[i], 'left': None, 'right': None}
                queue.append(current['left'])
            i += 1
            if i < len(values) and values[i] is not None:
                current['right'] = {'val': values[i], 'left': None, 'right': None}
                queue.append(current['right'])
            i += 1
        return top

    def visit(subtree):
        if subtree is None:
            return ''
        left = visit(subtree['left'])
        right = visit(subtree['right'])
        text = str(subtree['val'])
        if subtree['left'] is not None or subtree['right'] is not None:
            text += '(' + left + ')'
        if subtree['right'] is not None:
            text += '(' + right + ')'
        return text

    return visit(build(root))`

// Phases for the guided stage list. Each write frame is one node in preorder.
export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with an empty output. The root value is the first thing written.' },
  { id: 'write', label: 'Write node', description: 'Write this node value. If it has children, open a group for each child in left-then-right order, leaving an empty left group when only a right child exists.' },
  { id: 'done', label: 'Result', description: 'Every node has been written and the bracket groups are closed.' },
]
