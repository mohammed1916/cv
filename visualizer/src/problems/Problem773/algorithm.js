export const NEIGHBORS = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]]
export const TARGET = '123450'
export function parseInput(text) {
  const board = JSON.parse(text)
  const ok = Array.isArray(board) && board.length === 2 && board.every(r => Array.isArray(r) && r.length === 3 && r.every(Number.isInteger)) && [...board.flat()].sort((a, b) => a - b).every((v, i) => v === i)
  if (!ok) throw new Error('Enter a 2x3 JSON board that uses each of 0..5 exactly once, e.g. [[1,2,3],[4,0,5]].')
  return board
}
export function buildTrace(board) {
  const start = board.flat().join('')
  const frames = [{ phase: 'start', activeLine: L('const queue = [[start, 0]]'), pythonLine: 7, state: start, dist: 0, queueSize: 1, seen: 1, added: [],
    why: `We do this step and repeat it until the queue is empty or the solved board "${TARGET}" comes off the queue. Each dequeue tries every legal slide, and the first time the solved board appears it is the fewest-move answer. Here we encode the start board "${start}" as a string and queue it at 0 moves.`,
    message: `Encode the board as "${start}". BFS explores boards by number of moves, so the first time we pop "${TARGET}" is the shortest.` }]
  const seen = new Set([start])
  const queue = [[start, 0]]
  let head = 0
  let result = -1
  while (head < queue.length) {
    const [s, d] = queue[head++]
    const solved = s === TARGET
    if (solved) {
      result = d
      frames.push({ phase: 'solved', activeLine: L("if (s === '123450')"), pythonLine: 12, state: s, dist: d, queueSize: queue.length - head, seen: seen.size, added: [],
        why: `We compare the dequeued board with the goal. They match, so this board is solved and the loop stops here. Because BFS dequeues by move count, no later board can need fewer than ${d} moves.`,
        compare: { left: { label: 'Board', value: s }, right: { label: 'Target', value: TARGET }, op: '=', verdict: 'Match: break out of the loop and return the move count.' },
        message: `Dequeued the solved board after ${d} moves.` })
      break
    }
    const z = s.indexOf('0')
    const added = []
    for (const j of NEIGHBORS[z]) {
      const t = [...s]
      ;[t[z], t[j]] = [t[j], t[z]]
      const key = t.join('')
      if (!seen.has(key)) { seen.add(key); queue.push([key, d + 1]); added.push(key) }
    }
    frames.push({ phase: 'expand', activeLine: L('for (const j of NEIGHBORS[z])'), pythonLine: 14, state: s, dist: d, queueSize: queue.length - head, seen: seen.size, added,
      why: `We dequeue "${s}" at ${d} moves and look for its blank at cell ${z}. The blank can swap with cells ${NEIGHBORS[z].join(', ')}. Each swap that makes a board we have not seen yet is queued one move deeper.`,
      message: `Dequeue "${s}" (${d} moves). Slide the blank from cell ${z} into its neighbours ${NEIGHBORS[z].join(', ')}: ${added.length ? `${added.length} new board${added.length > 1 ? 's' : ''} (${added.join(', ')}) queued at ${d + 1} moves` : 'all already seen'}.` })
  }
  if (result === -1) frames.push({ phase: 'done', activeLine: L('return -1'), pythonLine: 21, state: start, dist: -1, queueSize: 0, seen: seen.size, added: [],
    why: `The queue is empty, so the loop stops without ever dequeuing "${TARGET}". All ${seen.size} reachable boards were visited, which means the target cannot be reached and we backtrack out with -1.`,
    message: `Queue exhausted after visiting ${seen.size} boards without reaching "${TARGET}". Unsolvable: return -1.` })
  else frames.push({ phase: 'done', activeLine: L("if (s === '123450')"), pythonLine: 12, state: TARGET, dist: result, queueSize: queue.length - head, seen: seen.size, added: [],
    why: `The search has finished with the solved board found at ${result} moves, so that count is the answer returned to the caller.`,
    message: `Minimum number of moves: ${result}.` })
  return { input: board, result, frames }
}
export const code = `function slidingPuzzle(board) {
  const NEIGHBORS = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]]
  const start = board.flat().join('')
  const queue = [[start, 0]]
  const seen = new Set([start])
  for (let head = 0; head < queue.length; head++) {
    const [s, d] = queue[head]
    if (s === '123450') return d
    const z = s.indexOf('0')
    for (const j of NEIGHBORS[z]) {
      const t = [...s]
      const tile = t[j]
      t[z] = tile
      t[j] = '0'
      const key = t.join('')
      if (!seen.has(key)) {
        seen.add(key)
        queue.push([key, d + 1])
      }
    }
  }
  return -1
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import deque

def sliding_puzzle(board):
    start = ''.join(str(x) for row in board for x in row)
    target = '123450'
    nbr = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]]
    queue = deque([(start, 0)])
    seen = {start}
    while queue:
        s, d = queue.popleft()
        if s == target:
            return d
        z = s.index('0')
        for j in nbr[z]:
            t = list(s)
            t[z], t[j] = t[j], t[z]
            t = ''.join(t)
            if t not in seen:
                seen.add(t)
                queue.append((t, d + 1))
    return -1`
