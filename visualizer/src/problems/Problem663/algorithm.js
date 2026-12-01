import { treeFromLevelOrder } from '../../components/shared/treeLayout.js'

export function parseInput(text) {
  const values = JSON.parse(text)
  if (!Array.isArray(values) || values.length < 1 || values.length > 10000 || values.some(v => v !== null && (!Number.isInteger(v) || Math.abs(v) > 100000))) throw new Error('Enter a LeetCode level-order array of up to 10,000 items: integers from −100,000 to 100,000 or null.')
  if (values[0] === null) throw new Error('The root cannot be null.')
  return values
}

// Cutting one edge splits the tree into a subtree and the rest. The whole sum must be even, and some
// non-root subtree must add up to half of it. Subtree sums are gathered bottom-up in one pass.
export function buildTrace(values) {
  const root = treeFromLevelOrder(values)
  const sums = []
  const frames = [{ phase: 'start', node: null, sum: null, sums: [], target: null, activeLine: L('const sums = []'), pythonLine: P('sums = []'), why: 'Idea: cutting one edge leaves two trees with equal sums only if some lower subtree holds exactly half the total. We collect every subtree sum bottom-up, then check. Nothing is cut yet.', message: 'Collect the sum of every subtree, bottom-up.' }]
  const subtree = node => {
    if (!node) return 0
    const left = subtree(node.left)
    const right = subtree(node.right)
    const total = node.value + left + right
    sums.push({ id: node.id, total })
    frames.push({ phase: 'subtree', node: node.id, sum: total, sums: sums.map(s => ({ ...s })), target: null, activeLine: L('sums.push('), pythonLine: P('sums.append('), why: `The subtree at ${node.value} is finished once both children have reported. Its sum is ${node.value} + ${left} + ${right} = ${total}, which is saved as a candidate half.`, message: `Subtree at ${node.value}: ${node.value} + ${left} + ${right} = ${total}.` })
    return total
  }
  const total = subtree(root)
  const rootId = root ? root.id : null
  let result
  if (total % 2 !== 0) {
    result = false
    frames.push({ phase: 'check', node: null, sum: total, sums: sums.map(s => ({ ...s })), target: null, result, compare: { left: { label: 'Total mod 2', value: total % 2 }, right: { label: 'Needed for a cut', value: 0 }, op: '!=', verdict: 'Odd, so the check stops here and returns false.' }, activeLine: L('if (total % 2'), pythonLine: P('if total % 2'), why: `The loop stops here because the total ${total} is odd. Two equal halves need an even total, so no cut can work and we return false without looking at any subtree.`, message: `Total ${total} is odd, so no cut can split it evenly.` })
  } else {
    const target = total / 2
    const candidates = sums.filter(s => s.id !== rootId)
    result = candidates.some(s => s.total === target)
    frames.push({ phase: 'check', node: null, sum: total, sums: sums.map(s => ({ ...s })), target, result, compare: { left: { label: 'Half of total', value: target }, right: { label: 'Non-root subtree sums', value: candidates.map(c => c.total).join(', ') || 'none' }, op: 'in', verdict: result ? 'A subtree matches the half, so a cut works.' : 'No subtree matches the half.' }, activeLine: L('return sums.includes'), pythonLine: P('return total // 2 in sums'), why: `Half of ${total} is ${target}. The root’s own sum is ignored because cutting above the root is not a cut. ${result ? `A lower subtree sums to ${target}, so cutting above it balances the trees.` : `Checking every lower subtree, none sums to ${target}.`}`, message: `Total ${total}: look for a non-root subtree summing to ${target}. ${result ? 'Found one.' : 'None.'}` })
  }
  frames.push({ phase: 'done', node: null, sum: total, sums: sums.map(s => ({ ...s })), target: null, result, activeLine: L(total % 2 !== 0 ? 'return false' : 'return sums.includes'), pythonLine: P(total % 2 !== 0 ? 'return False' : 'return total // 2'), why: `The answer is ${result} because ${result ? 'a lower subtree holds exactly half of the total' : 'no lower subtree holds exactly half the total, or the total is odd'}. The search stops here.`, message: result ? 'Cutting above that subtree gives two equal halves.' : 'No single cut gives two equal halves.' })
  return { input: values, root, result, frames }
}

const SOURCE = `function checkEqualTree(root) {
  const sums = []
  const subtree = node => {
    if (!node) return 0
    const total = node.value + subtree(node.left) + subtree(node.right)
    sums.push(total)
    return total
  }
  const total = subtree(root)
  if (total % 2 !== 0) return false
  sums.pop()
  return sums.includes(total / 2)
}`
export const code = SOURCE.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def check_equal_tree(root):
    sums = []

    def subtree(node):
        if node is None:
            return 0
        total = node["val"] + subtree(node["left"]) + subtree(node["right"])
        sums.append(total)
        return total

    total = subtree(root)
    if total % 2 != 0:
        return False
    sums.pop()
    return total // 2 in sums`
const P = s => python.split('\n').findIndex(t => t.includes(s)) + 1
