import { treeFromLevelOrder } from '../../components/shared/treeLayout.js'

export function parseInput(text) {
  const input = JSON.parse(text)
  const values = input?.values
  if (!Array.isArray(values) || values.length < 1 || values.length > 15 || values[0] === null) throw new Error('Use {"values": [...]} with 1 to 15 level-order entries and a non-null root.')
  if (values.some(v => v !== null && (!Number.isInteger(v) || v < -100000 || v > 100000))) throw new Error('Node values are integers from -100000 to 100000, or null for a missing child.')
  return { values }
}

export function buildTrace(input) {
  const root = treeFromLevelOrder(input.values)
  const frames = [{ phase: 'start', pythonLine: 5, activeLine: L('put the root in a queue'), level: 0, ids: [], levelSum: null, bestLevel: null, bestSum: null, why: 'We do this step and repeat it until the queue is empty, keeping the best level seen so far. Level 1 holds only the root, so the root is the first candidate.', message: 'Put the root in a queue. Level 1 holds only the root.' }]
  let frontier = root ? [root] : []
  let level = 1
  let bestLevel = null
  let bestSum = null
  while (frontier.length > 0) {
    const levelSum = frontier.reduce((sum, n) => sum + n.value, 0)
    const ids = frontier.map(n => n.id)
    frames.push({ phase: 'level', pythonLine: 20, activeLine: L('set level sum to'), level, ids, levelSum, bestLevel, bestSum, why: `Level ${level} holds ${ids.length} node${ids.length === 1 ? '' : 's'}. Adding their values gives a level sum of ${levelSum}, which is the number to compare with the best so far.`, message: `Level ${level} sums to ${levelSum}.` })
    const prevBest = bestSum
    if (bestSum === null || levelSum > bestSum) {
      bestSum = levelSum
      bestLevel = level
      frames.push({ phase: 'better', pythonLine: 22, activeLine: L('set best sum to level sum'), level, ids, levelSum, bestLevel, bestSum,
        compare: prevBest === null ? null : { left: { label: 'Level sum', value: levelSum }, right: { label: 'Best sum', value: prevBest }, op: '>', verdict: `Greater, so level ${level} becomes the best.` },
        why: prevBest === null ? `No best level exists yet, so level ${level} becomes the best by default.` : `${levelSum} is greater than the earlier best ${prevBest}, so level ${level} takes over as the best.`, message: `${levelSum} is the new best sum, reached at level ${level}.` })
    } else {
      frames.push({ phase: 'keep', pythonLine: 21, activeLine: L('if best sum is none'), level, ids, levelSum, bestLevel, bestSum,
        compare: { left: { label: 'Level sum', value: levelSum }, right: { label: 'Best sum', value: bestSum }, op: '<=', verdict: `Not greater, so level ${bestLevel} stays the best.` },
        why: `${levelSum} is not greater than ${bestSum}. A tie never replaces the earlier level, so level ${bestLevel} stays.`, message: `${levelSum} does not beat ${bestSum}, so level ${bestLevel} stays the best.` })
    }
    frontier = frontier.flatMap(n => [n.left, n.right].filter(Boolean))
    level++
  }
  frames.push({ phase: 'done', pythonLine: 25, activeLine: L('return best level'), level: 0, ids: [], levelSum: null, bestLevel, bestSum, why: `The loop stops here because the queue is empty, so no level is left to check. Level ${bestLevel} is the smallest level with the largest sum.`, message: `Smallest level with the maximum sum: ${bestLevel}.` })
  return { input, root, result: bestLevel, frames }
}

export const code = `find the smallest level whose node values have the largest sum
  set best level to none and best sum to none
  put the root in a queue and set level to one
  repeat while the queue is not empty
    set level sum to the sum of node values in the queue
    if best sum is none or level sum is greater than best sum then
      set best sum to level sum and best level to level
    replace the queue with the children of all nodes in it
    add one to level
  return best level`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def max_level_sum(values):
    def make(v):
        return {'val': v, 'left': None, 'right': None}
    root = make(values[0])
    queue = [root]
    cursor = 1
    for node in queue:
        if cursor < len(values) and values[cursor] is not None:
            node['left'] = make(values[cursor])
            queue.append(node['left'])
        cursor += 1
        if cursor < len(values) and values[cursor] is not None:
            node['right'] = make(values[cursor])
            queue.append(node['right'])
        cursor += 1
    best_level, best_sum = None, None
    frontier = [root]
    level = 1
    while frontier:
        level_sum = sum(n['val'] for n in frontier)
        if best_sum is None or level_sum > best_sum:
            best_sum, best_level = level_sum, level
        frontier = [c for n in frontier for c in (n['left'], n['right']) if c is not None]
        level += 1
    return best_level
`
