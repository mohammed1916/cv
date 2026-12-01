import { treeFromLevelOrder } from '../../components/shared/treeLayout.js'

export function parseInput(text) {
  const data = JSON.parse(text)
  const { root, k } = data ?? {}
  if (!Array.isArray(root) || root.length < 1 || root.length > 10000 || root.some(v => v !== null && (!Number.isInteger(v) || Math.abs(v) > 10000))) throw new Error('root must be a level-order array of up to 10,000 items: integers from −10,000 to 10,000 or null.')
  if (root[0] === null) throw new Error('The root cannot be null.')
  if (!Number.isInteger(k) || Math.abs(k) > 100000) throw new Error('k must be an integer from −100,000 to 100,000.')
  return { root, k }
}

// An in-order walk of a BST lists the values in sorted order. Two pointers then search for a pair summing to k.
export function buildTrace({ root, k }) {
  const tree = treeFromLevelOrder(root)
  const sorted = []
  const walk = node => {
    if (!node) return
    walk(node.left)
    sorted.push(node.value)
    walk(node.right)
  }
  walk(tree)
  let l = 0
  let r = sorted.length - 1
  let found = false
  const frames = [{ phase: 'start', sorted, l, r, sum: null, k, found, compare: null, why: `The in-order walk gives sorted values, so the smallest is at l and the largest at r. We repeat the pointer step until l and r meet or a pair sums to ${k}.`, activeLine: L('const sorted = []'), pythonLine: P('values = inorder'), message: `In-order values are sorted: [${sorted.join(', ')}]. Put l on the smallest and r on the largest.` }]
  while (l < r) {
    const sum = sorted[l] + sorted[r]
    if (sum === k) {
      found = true
      frames.push({ phase: 'hit', sorted, l, r, sum, k, found, compare: { left: { label: 'Pair sum', value: sum }, right: { label: 'Target k', value: k }, op: '=', verdict: 'The pair matches, so the loop stops and the answer is true.' }, why: `The loop stops here because ${sorted[l]} + ${sorted[r]} = ${sum} equals the target ${k}. Two different nodes make this pair, so there is no need to keep searching.`, activeLine: L('return true'), pythonLine: P('return True'), message: `${sorted[l]} + ${sorted[r]} = ${k}: a pair exists.` })
      break
    }
    if (sum < k) {
      l++
      frames.push({ phase: 'move', sorted, l, r, sum, k, found, compare: { left: { label: 'Pair sum', value: sum }, right: { label: 'Target k', value: k }, op: '<', verdict: 'Too small, so move l up.' }, why: `${sum} is below ${k}. Because the values are sorted, the left value ${sorted[l - 1]} cannot reach the target with anything at or left of r, so l moves right to ${sorted[l]}.`, activeLine: L('l++'), pythonLine: P('l += 1'), message: `${sum} is below ${k}: move l up to ${sorted[l]}.` })
    } else {
      r--
      frames.push({ phase: 'move', sorted, l, r, sum, k, found, compare: { left: { label: 'Pair sum', value: sum }, right: { label: 'Target k', value: k }, op: '>', verdict: 'Too large, so move r down.' }, why: `${sum} is above ${k}. The right value ${sorted[r + 1]} is too big for any partner at or right of l, so r moves left to ${sorted[r]}.`, activeLine: L('r--'), pythonLine: P('r -= 1'), message: `${sum} is above ${k}: move r down to ${sorted[r]}.` })
    }
  }
  frames.push({ phase: 'done', sorted, l, r, sum: null, k, found, result: found, compare: null, why: found ? 'The search already stopped on a pair, so the answer is true.' : `The loop stops here because the pointers met (l = r) with no pair summing to ${k}. Every candidate pair has been ruled out, so the answer is false.`, activeLine: L('return false'), pythonLine: P('return False'), message: found ? 'Found a pair.' : 'The pointers met without a pair.' })
  return { input: { root, k }, result: found, frames }
}

const SOURCE = `function findTarget(root, k) {
  const sorted = []
  const walk = node => {
    if (!node) return
    walk(node.left)
    sorted.push(node.val)
    walk(node.right)
  }
  walk(root)
  let l = 0
  let r = sorted.length - 1
  while (l < r) {
    const sum = sorted[l] + sorted[r]
    if (sum === k) return true
    if (sum < k) l++
    else r--
  }
  return false
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def find_target(root, k):
    values = inorder(root)
    l, r = 0, len(values) - 1
    while l < r:
        total = values[l] + values[r]
        if total == k:
            return True
        if total < k:
            l += 1
        else:
            r -= 1
    return False`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
