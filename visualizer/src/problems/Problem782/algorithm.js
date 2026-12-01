export function parseInput(text) {
  const board = JSON.parse(text)
  const n = Array.isArray(board) ? board.length : 0
  if (n < 2 || n > 20 || board.some(r => !Array.isArray(r) || r.length !== n || r.some(x => x !== 0 && x !== 1))) throw new Error('Enter an n x n JSON grid of 0s and 1s with 2 <= n <= 20 (visualization cap: n = 20).')
  return board
}
const bits = (m, n) => Array.from({ length: n }, (_, j) => (m >> j) & 1).join('')
const popcount = m => { let c = 0; while (m) { c += m & 1; m >>= 1 } return c }

export function buildTrace(board) {
  const n = board.length
  const full = (1 << n) - 1
  const rows = board.map(r => r.reduce((m, v, j) => m | (v << j), 0))
  const cols = Array.from({ length: n }, (_, j) => board.reduce((m, r, i) => m | (r[j] << i), 0))
  const frames = []
  const push = (phase, activeLine, pythonLine, message, extra = {}) => frames.push({ phase, activeLine, pythonLine, message, axis: '', index: -1, kinds: [], ...extra })
  push('start', 4, 5,`Swapping rows never changes which two row patterns exist, and likewise for columns. So treat each row as an ${n}-bit mask (and each column), then solve rows and columns separately.`, { rows: rows.map(m => bits(m, n)), cols: cols.map(m => bits(m, n)), compare: null,
    why: `We check the rows, then the columns, and repeat the same tests on each axis until one fails or the swaps are counted. The idea: a row swap only reorders rows, so each row can be read as an ${n}-bit mask and the two axes can be solved separately. Row masks: ${rows.map(m => bits(m, n)).join(' ')}.` })

  function solve(axis, masks) {
    const first = masks[0]
    const other = full ^ first
    const kinds = []
    for (let i = 0; i < n; i++) {
      const m = masks[i]
      if (m === first) kinds.push('A')
      else if (m === other) kinds.push('B')
      else {
        kinds.push('X')
        push('classify', 9, 12,`${axis} ${i} is ${bits(m, n)}: it is neither ${bits(first, n)} nor its complement ${bits(other, n)}. Impossible.`, { axis, index: i, kinds: [...kinds], masks: masks.map(x => bits(x, n)), compare: { left: { label: `${axis} ${i} mask`, value: bits(m, n) }, right: { label: `${axis} 0 mask`, value: bits(first, n) }, op: '≠', verdict: `and it is not the complement ${bits(other, n)} either, so the loop stops.` },
          why: `The loop stops here because ${axis} ${i} matches neither ${axis} 0 nor its complement. A chessboard needs every ${axis} to be one of two complementary patterns, so the answer is -1.` })
        return -1
      }
      push('classify', 9, 11,`${axis} ${i} = ${bits(m, n)} is ${kinds[i] === 'A' ? 'the same as' : 'the complement of'} ${axis} 0.`, { axis, index: i, kinds: [...kinds], masks: masks.map(x => bits(x, n)), compare: { left: { label: `${axis} ${i} mask`, value: bits(m, n) }, right: { label: `${axis} 0 mask`, value: bits(first, n) }, op: kinds[i] === 'A' ? '=' : '≠', verdict: kinds[i] === 'A' ? 'Same pattern, so it is kind A.' : 'Complement pattern, so it is kind B.' },
        why: `${axis} ${i} is ${bits(m, n)}. Comparing it with ${axis} 0 (${bits(first, n)}) and its complement ${bits(other, n)} shows it is ${kinds[i] === 'A' ? 'kind A, the same as' : 'kind B, the complement of'} ${axis} 0. Next we check the next ${axis}.` })
    }
    const ones = popcount(first)
    if (Math.abs(ones - (n - ones)) > 1) {
      push('balance', 11, 15,`${axis} 0 has ${ones} ones and ${n - ones} zeros: in a chessboard they differ by at most 1. Impossible.`, { axis, kinds, masks: masks.map(x => bits(x, n)), compare: { left: { label: 'Imbalance', value: Math.abs(ones - (n - ones)) }, right: { label: 'Allowed', value: 1 }, op: '<=', verdict: 'Too unbalanced, so the loop stops.' },
        why: `The loop stops here because ${axis} 0 has ${ones} ones and ${n - ones} zeros, which differ by more than one. A chessboard row always splits almost evenly, so no swaps can fix this and the answer is -1.` })
      return -1
    }
    const lead = kinds.map(k => (k === 'A' ? 1 : 0))
    const cnt = lead.reduce((a, b) => a + b, 0)
    if (Math.abs(cnt - (n - cnt)) > 1) {
      push('balance', 14, 19,`Only ${cnt} of ${n} ${axis}s equal ${axis} 0 (the rest are complements): the two kinds must differ in count by at most 1. Impossible.`, { axis, kinds, masks: masks.map(x => bits(x, n)), compare: { left: { label: 'Kind imbalance', value: Math.abs(cnt - (n - cnt)) }, right: { label: 'Allowed', value: 1 }, op: '<=', verdict: 'Too unbalanced, so the loop stops.' },
        why: `The loop stops here because the two kinds appear ${cnt} and ${n - cnt} times, which differ by more than one. Swaps keep each kind's count, so this layout can never become a chessboard and the answer is -1.` })
      return -1
    }
    push('balance', 14, 18,`${axis} 0 is balanced (${ones} ones) and the two kinds appear ${cnt} and ${n - cnt} times: a chessboard layout is possible.`, { axis, kinds, masks: masks.map(x => bits(x, n)), compare: { left: { label: 'Kind imbalance', value: Math.abs(cnt - (n - cnt)) }, right: { label: 'Allowed', value: 1 }, op: '<=', verdict: 'Within the limit, so a chessboard is possible.' },
      why: `${axis} 0 has ${ones} ones, and the two kinds appear ${cnt} and ${n - cnt} times. Both counts are within one of each other, so a chessboard arrangement exists and we can count the swaps.` })
    let best = -1
    const notes = []
    for (const s of [0, 1]) {
      const target = Array.from({ length: n }, (_, i) => (i % 2 === s ? 1 : 0))
      if (target.reduce((a, b) => a + b, 0) !== cnt) continue
      const d = lead.reduce((a, v, i) => a + (v !== target[i] ? 1 : 0), 0) / 2
      notes.push(`pattern ${target.join('')} needs ${d} swap${d === 1 ? '' : 's'}`)
      if (best === -1 || d < best) best = d
    }
    push('moves', 19, 28,`Kinds in order: ${lead.join('')}. Target alternations: ${notes.join('; ')}. Each swap fixes two misplaced ${axis}s, so ${axis} swaps = ${best}.`, { axis, kinds, masks: masks.map(x => bits(x, n)), moves: best, compare: { left: { label: 'Misplaced kinds', value: best * 2 }, right: { label: 'Swaps', value: best }, op: '=', verdict: 'Each swap fixes two misplaced entries, so the swap count is half of them.' },
      why: `We compare the kind order ${lead.join('')} with each alternating target. For each target that has the right number of kind A entries, count the positions that differ and halve that count, since one swap fixes two positions. The fewest swaps is ${best}.` })
    return best
  }
  const r = solve('row', rows)
  let c = -1
  if (r >= 0) c = solve('column', cols)
  const result = r < 0 || c < 0 ? -1 : r + c
  push('done', 26, 31,result < 0 ? 'A chessboard cannot be formed: return -1.' : `Row swaps ${r} + column swaps ${c} = ${result}.`, { moves: result, compare: null,
    why: result < 0 ? 'The loop stops here because one axis already failed its test, so no sequence of row and column swaps can make a chessboard. Return -1.' : `The loop stops here because both axes are solved. Row swaps ${r} plus column swaps ${c} give the total ${result}.` })
  return { input: board, result, frames }
}
export const code = `function movesToChessboard(board) {
  const n = board.length
  const full = (1 << n) - 1
  const rows = board.map(r => r.reduce((m, v, j) => m | (v << j), 0))
  const cols = Array.from({ length: n }, (_, j) => board.reduce((m, r, i) => m | (r[j] << i), 0))
  function solve(masks) {
    const first = masks[0]
    const other = full ^ first
    if (masks.some(m => m !== first && m !== other)) return -1
    const ones = [...Array(n).keys()].filter(j => (first >> j) & 1).length
    if (Math.abs(ones - (n - ones)) > 1) return -1
    const lead = masks.map(m => (m === first ? 1 : 0))
    const cnt = lead.reduce((a, b) => a + b, 0)
    if (Math.abs(cnt - (n - cnt)) > 1) return -1
    let best = -1
    for (const s of [0, 1]) {
      const target = Array.from({ length: n }, (_, i) => (i % 2 === s ? 1 : 0))
      if (target.reduce((a, b) => a + b, 0) !== cnt) continue
      const d = lead.reduce((a, v, i) => a + (v !== target[i] ? 1 : 0), 0) / 2
      if (best === -1 || d < best) best = d
    }
    return best
  }
  const r = solve(rows)
  const c = solve(cols)
  return r < 0 || c < 0 ? -1 : r + c
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def moves_to_chessboard(board):
    n = len(board)
    full = (1 << n) - 1
    rows = [sum(board[i][j] << j for j in range(n)) for i in range(n)]
    cols = [sum(board[i][j] << i for i in range(n)) for j in range(n)]

    def solve(masks):
        first = masks[0]
        other = full ^ first
        for m in masks:
            if m != first and m != other:
                return -1
        ones = bin(first).count('1')
        if abs(ones - (n - ones)) > 1:
            return -1
        lead = [1 if m == first else 0 for m in masks]
        cnt = sum(lead)
        if abs(cnt - (n - cnt)) > 1:
            return -1
        best = -1
        for s in (0, 1):
            target = [1 if i % 2 == s else 0 for i in range(n)]
            if sum(target) != cnt:
                continue
            d = sum(a != b for a, b in zip(lead, target)) // 2
            if best == -1 or d < best:
                best = d
        return best

    r, c = solve(rows), solve(cols)
    return -1 if r < 0 or c < 0 else r + c
`
