// Design Snake Game. The snake starts at [0, 0] with length 1. Each move returns the score (food eaten so far),
// or -1 when the head leaves the grid or runs into the body, and the game ends.
export const DIRS = { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] }

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object') throw new Error('Use an object with width, height, food and moves.')
  const { width, height, food, moves } = input
  if (!Number.isInteger(width) || width < 1 || width > 4 || !Number.isInteger(height) || height < 1 || height > 4) throw new Error('width and height are integers from 1 to 4.')
  if (!Array.isArray(food) || food.length > 4 || food.some(f => !Array.isArray(f) || f.length !== 2 || !Number.isInteger(f[0]) || !Number.isInteger(f[1]) || f[0] < 0 || f[0] >= height || f[1] < 0 || f[1] >= width)) throw new Error('food has up to 4 [row, col] cells inside the grid, in the order they appear.')
  if (!Array.isArray(moves) || moves.length < 1 || moves.length > 10 || moves.some(m => !(m in DIRS))) throw new Error('moves has 1 to 10 entries, each U, D, L or R.')
  return { width, height, food, moves }
}

export const CODE_LINES = [
  'class SnakeGame:',
  '    def __init__(self, width, height, food):',
  '        self.body = deque([(0, 0)])',
  '        self.food = food',
  '        self.score = 0',
  '    def move(self, direction):',
  '        head = self.body[0]',
  '        next_cell = (head[0] + dr, head[1] + dc)',
  '        eats = self.food and next_cell == self.food[0]',
  '        if not inside(next_cell): return -1',
  '        if not eats: self.body.pop()',
  '        if next_cell in self.body: return -1',
  '        if eats: self.food.pop(0); self.score += 1',
  '        self.body.appendleft(next_cell)',
  '        return self.score',
]
export const code = CODE_LINES.map((text, index) => ({ line: index + 1, text }))
export const python = CODE_LINES.join('\n') + '\n'

export function buildTrace({ width, height, food, moves }) {
  let body = [[0, 0]]
  let score = 0
  let foodIndex = 0
  const results = []
  const frames = [{ phase: 'start', activeLine: 3, body: body.map(c => [...c]), food: food.map(c => [...c]), next: null, score, result: null, why: 'We apply one move at a time and repeat until the moves run out or the game ends. The snake starts at [0, 0] with length 1 and no food eaten, so the score is 0.', compare: null, message: 'The snake starts at the top-left cell with length 1.' }]
  for (const move of moves) {
    const [dr, dc] = DIRS[move]
    const head = body[0]
    const next = [head[0] + dr, head[1] + dc]
    const eats = foodIndex < food.length && food[foodIndex][0] === next[0] && food[foodIndex][1] === next[1]
    frames.push({ phase: 'move', activeLine: 8, body: body.map(c => [...c]), food: food.map(c => [...c]), next, score, result: null, move, compare: null,
      why: `Move ${move} moves the head from [${head}] to [${next}]. Before anything else, the game checks whether that cell is still on the grid.`, message: `Move ${move}: the head moves to [${next}].` })
    if (next[0] < 0 || next[0] >= height || next[1] < 0 || next[1] >= width) {
      results.push(-1)
      const outRow = next[0] < 0 || next[0] >= height
      const compare = outRow
        ? { left: { label: 'Head row', value: next[0] }, right: { label: 'Grid height', value: height }, op: next[0] < 0 ? '<' : '>=', verdict: 'The row is outside the grid, so the game ends.' }
        : { left: { label: 'Head column', value: next[1] }, right: { label: 'Grid width', value: width }, op: next[1] < 0 ? '<' : '>=', verdict: 'The column is outside the grid, so the game ends.' }
      frames.push({ phase: 'lose', activeLine: 10, body: body.map(c => [...c]), food: food.map(c => [...c]), next, score, result: -1, move, compare,
        why: `The head at [${next}] is outside the grid, so the snake has left the board. The game stops here and this move returns -1.`, message: 'The head leaves the grid. The game is over, and the move returns -1.' })
      break
    }
    // The tail leaves its cell first unless the snake eats, so the head may move into the cell the tail just vacated.
    const newBody = eats ? [next, ...body] : [next, ...body.slice(0, -1)]
    if (eats) { foodIndex++; score++ }
    const hitsBody = newBody.slice(1).some(([r, c]) => r === next[0] && c === next[1])
    if (hitsBody) {
      results.push(-1)
      frames.push({ phase: 'lose', activeLine: 12, body: body.map(c => [...c]), food: food.map(c => [...c]), next, score, result: -1, move, compare: null,
        why: `The head moved onto [${next}], which is still part of the body after the tail moved. The game stops here and this move returns -1.`, message: 'The head runs into the body. The game is over, and the move returns -1.' })
      break
    }
    body = newBody
    results.push(score)
    frames.push({ phase: eats ? 'eat' : 'slide', activeLine: eats ? 13 : 11, body: body.map(c => [...c]), food: food.map(c => [...c]), next, score, result: score, move, compare: null,
      why: eats ? `The head landed on food at [${next}], so the snake keeps its tail and grows. The score goes up to ${score}.` : `The head moved to [${next}] onto an empty cell, so the tail leaves its cell to keep the length the same. The score stays ${score}.`, message: eats ? `The head reaches food. Score ${score}; the snake grows.` : `The head moves, the tail follows. Score ${score}.` })
  }
  frames.push({ phase: 'done', activeLine: 15, body: body.map(c => [...c]), food: food.map(c => [...c]), next: null, score, result: null, compare: null,
    why: `The loop stops here because every move has been applied or the game ended on a loss. The results list is [${results.join(', ')}].`, message: `Results: [${results.join(', ')}].` })
  return { input: { width, height, food, moves }, result: results, frames }
}
