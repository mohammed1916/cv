export function parseInput(text) {
  const board = JSON.parse(text)
  const n = Array.isArray(board) ? board.length : 0
  if (n < 2 || n > 20 || board.some(r => !Array.isArray(r) || r.length !== n)) throw new Error('Enter a square JSON grid with 2 to 20 rows and columns (capped at 20 for visualization).')
  if (board.some(r => r.some(v => !Number.isInteger(v) || (v !== -1 && (v < 1 || v > n * n))))) throw new Error('Every cell must be -1 or a square label from 1 to n*n.')
  if (board[n - 1][0] !== -1) throw new Error('The starting square (bottom-left) must be -1.')
  return board.map(r => [...r])
}
export function flatten(board) {
  const n = board.length
  const cells = new Array(n * n + 1).fill(0)
  let label = 1
  for (let r = n - 1; r >= 0; r--) {
    const leftToRight = (n - 1 - r) % 2 === 0
    for (let k = 0; k < n; k++) cells[label++] = board[r][leftToRight ? k : n - 1 - k]
  }
  return cells
}
export function buildTrace(board) {
  const n = board.length, total = n * n
  const cells = flatten(board)
  const dist = new Array(total + 1).fill(-1)
  dist[1] = 0
  const queue = [1]
  let head = 0
  const snap = () => ({ dist: dist.slice(1), queue: queue.slice(head) })
  const frames = [{ phase: 'start', pythonLine: 13, activeLine: L('Set dist[1] to 0'), cur: 1, discovered: [], ...snap(), why: 'We do this step and repeat it, square by square, until the queue is empty. Squares are visited in order of dice moves, so the first time a square is found is its fewest moves.', message: `Flatten the ${n}x${n} board into squares 1..${total} (rows alternate direction). Square 1 is at distance 0; BFS explores one dice roll per level.` }]
  while (head < queue.length) {
    const cur = queue[head++]
    frames.push({ phase: 'pop', pythonLine: 16, activeLine: L('take the front square'), cur, discovered: [], ...snap(), why: `Square ${cur} is at the front of the queue. It was added when it was first reached, so ${dist[cur]} moves is the fewest it can take. Its rolls are explored next.`, message: `Take square ${cur} (distance ${dist[cur]}) from the queue.` })
    const discovered = []
    const notes = []
    for (let nxt = cur + 1; nxt <= Math.min(cur + 6, total); nxt++) {
      const dest = cells[nxt] !== -1 ? cells[nxt] : nxt
      const jump = cells[nxt] !== -1 ? ` (${cells[nxt] > nxt ? 'ladder' : 'snake'} to ${dest})` : ''
      if (dist[dest] === -1) {
        dist[dest] = dist[cur] + 1
        queue.push(dest)
        discovered.push(dest)
        notes.push(`roll to ${nxt}${jump} reaches new square ${dest}`)
      } else notes.push(`roll to ${nxt}${jump} lands on ${dest}, already seen`)
    }
    frames.push({ phase: 'expand', pythonLine: 19, activeLine: L('if dist[dest] is -1'), cur, discovered, ...snap(), why: `From square ${cur}, rolls of 1 to 6 reach squares ${cur + 1} to ${Math.min(cur + 6, total)}. A roll is new only if its destination has no distance yet; new squares get ${dist[cur] + 1} moves: ${discovered.length ? discovered.join(', ') : 'none this time'}.`, compare: { left: { label: 'New squares', value: discovered.length }, right: { label: 'Rolls tried', value: Math.min(cur + 6, total) - cur }, op: '<=', verdict: 'Only the unseen destinations join the queue; the rest are skipped.' }, message: `From ${cur}: ${notes.join('; ')}.` })
  }
  frames.push({ phase: 'done', pythonLine: 15, activeLine: L('while the queue is not empty'), cur: total, discovered: [], ...snap(), why: `The loop stops here because the queue is empty: every reachable square has been taken from it and expanded. Any square still at -1 cannot be reached.`, compare: { left: { label: 'Queue front', value: head }, right: { label: 'Queue length', value: queue.length }, op: '>=', verdict: 'Nothing is left to dequeue, so the loop ends.' }, message: 'The queue is empty.' })
  const result = dist[total]
  frames.push({ phase: 'done', pythonLine: 22, activeLine: L('return dist[n*n]'), cur: total, discovered: [], ...snap(), why: result === -1 ? `The last square ${total} still has distance -1, so no sequence of rolls reaches it. The answer is -1.` : `BFS reached the last square ${total} first with ${result} moves. Breadth-first order makes that the fewest.`, message: result === -1 ? 'The last square was never reached: return -1.' : `Square ${total} is reached in ${result} moves.` })
  return { input: board, cells, result, frames }
}
export const code = `Flatten the board into squares 1 to n*n, where rows alternate direction and square 1 is the bottom-left cell
Set dist[1] to 0, every other distance to -1, and put square 1 in a queue
while the queue is not empty
  take the front square cur from the queue
  for each roll nxt from cur + 1 to min(cur + 6, n*n)
    let dest be cells[nxt] if it holds a ladder or snake, otherwise nxt
    if dist[dest] is -1
      set dist[dest] to dist[cur] + 1 and add dest to the back of the queue
return dist[n*n]`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from collections import deque

def snakes_and_ladders(board):
    n = len(board)
    cells = [0] * (n * n + 1)
    label = 1
    for r in range(n - 1, -1, -1):
        cols = range(n) if (n - 1 - r) % 2 == 0 else range(n - 1, -1, -1)
        for c in cols:
            cells[label] = board[r][c]
            label += 1
    dist = [-1] * (n * n + 1)
    dist[1] = 0
    queue = deque([1])
    while queue:
        cur = queue.popleft()
        for nxt in range(cur + 1, min(cur + 6, n * n) + 1):
            dest = cells[nxt] if cells[nxt] != -1 else nxt
            if dist[dest] == -1:
                dist[dest] = dist[cur] + 1
                queue.append(dest)
    return dist[n * n]`
