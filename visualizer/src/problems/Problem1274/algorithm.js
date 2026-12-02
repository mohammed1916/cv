export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || !Number.isInteger(input.size) || input.size < 1 || input.size > 8) throw new Error('size is an integer from 1 to 8.')
  if (!Array.isArray(input.ships) || input.ships.length > 10) throw new Error('ships is a list of at most 10 cells.')
  const seen = new Set()
  for (const s of input.ships) {
    if (!Array.isArray(s) || s.length !== 2 || !s.every(v => Number.isInteger(v) && v >= 0 && v < input.size)) throw new Error('Each ship is [x, y] inside the grid.')
    const key = s.join(',')
    if (seen.has(key)) throw new Error('Each cell holds at most one ship.')
    seen.add(key)
  }
  return input
}

export function buildTrace({ size, ships }) {
  const lines = []
  const frames = []
  const countIn = (a, b, c, d) => ships.filter(([x, y]) => a <= x && x <= c && b <= y && y <= d).length
  const has = (a, b, c, d) => countIn(a, b, c, d) > 0
  const bounds = (a, b, c, d) => (a > c
    ? { left: { label: 'Start row', value: a }, right: { label: 'End row', value: c }, op: '>', verdict: 'The start row is past the end row, so the rectangle has no cells.' }
    : { left: { label: 'Start column', value: b }, right: { label: 'End column', value: d }, op: '>', verdict: 'The start column is past the end column, so the rectangle has no cells.' })
  const box = (a, b, c, d) => `[${a},${b}] to [${c},${d}]`
  const visit = (a, b, c, d) => {
    if (a > c || b > d) {
      frames.push({ phase: 'empty', pythonLine: PL('if a > c or b > d'), activeLine: L('if (a > c || b > d'), state: [...lines], rect: [a, b, c, d], message: `${box(a, b, c, d)} is empty, so return 0.`, why: 'An inverted range has no cells, so there is nothing to ask the oracle about and the count is 0.', compare: bounds(a, b, c, d) })
      return 0
    }
    if (!has(a, b, c, d)) {
      frames.push({ phase: 'oracle', pythonLine: PL('not has_ships'), activeLine: L('if (a > c || b > d || !hasShips'), state: [...lines], rect: [a, b, c, d], message: `Oracle: no ships in ${box(a, b, c, d)}.`, why: 'The oracle answers whether this rectangle holds any ship. A no lets the search skip the whole region at once.', compare: { left: { label: 'Ships inside', value: countIn(a, b, c, d) }, right: { label: 'Ships needed to search', value: 1 }, op: '<', verdict: 'Fewer than one ship, so this region returns 0 without splitting.' } })
      return 0
    }
    if (a === c && b === d) {
      lines.push(`ship at [${a},${b}]`)
      frames.push({ phase: 'cell', pythonLine: PL('if a == c and b == d'), activeLine: L('if (a === c && b === d)'), state: [...lines], rect: [a, b, c, d], message: `Single cell [${a},${b}] holds a ship.`, why: 'A one-cell rectangle that the oracle reports as containing a ship holds exactly one ship, so it adds 1.', compare: { left: { label: 'Ships inside', value: countIn(a, b, c, d) }, right: { label: 'Ships in one cell', value: 1 }, op: '=', verdict: 'Exactly one ship, so the cell adds 1 to the count.' } })
      return 1
    }
    frames.push({ phase: 'split', pythonLine: PL('if c - a >= d - b'), activeLine: L('const mid = Math.floor((a + c) / 2)'), state: [...lines], rect: [a, b, c, d], message: `${box(a, b, c, d)} has ships: split it.`, why: 'The oracle reports ships here but the rectangle is larger than one cell, so halving its longer side narrows down where they are.', compare: { left: { label: 'Row span (c - a)', value: c - a }, right: { label: 'Column span (d - b)', value: d - b }, op: c - a >= d - b ? '>=' : '<', verdict: c - a >= d - b ? 'Rows are at least as long, so the split is on the first coordinate.' : 'Columns are longer, so the split is on the second coordinate.' } })
    if (c - a >= d - b) {
      const mid = Math.floor((a + c) / 2)
      return visit(a, b, mid, d) + visit(mid + 1, b, c, d)
    }
    const mid = Math.floor((b + d) / 2)
    return visit(a, b, c, mid) + visit(a, mid + 1, c, d)
  }
  frames.unshift({ phase: 'start', pythonLine: PL('def count_ships'), activeLine: L('return count(x1, y1, x2, y2)'), state: [], message: `Search the ${size} by ${size} grid.`, why: 'The search starts with the whole grid as one rectangle, since nothing is known about where the ships are yet.', compare: null })
  const total = visit(0, 0, size - 1, size - 1)
  frames.push({ phase: 'done', pythonLine: PL('return count(x1, y1, x2, y2)'), activeLine: L('return count(a, b, mid, d)'), state: [...lines], message: `${total} ship${total === 1 ? '' : 's'} found.`, why: 'Every region has either been ruled out by the oracle or reduced to single cells, so the sum of those hits is the count.', compare: null })
  return { input: { size, ships }, result: total, frames }
}

export const code = `function countShips(hasShips, x1, y1, x2, y2) {
  const count = (a, b, c, d) => {
    if (a > c || b > d || !hasShips(a, b, c, d)) return 0
    if (a === c && b === d) return 1
    if (c - a >= d - b) {
      const mid = Math.floor((a + c) / 2)
      return count(a, b, mid, d) + count(mid + 1, b, c, d)
    }
    const mid = Math.floor((b + d) / 2)
    return count(a, b, c, mid) + count(a, mid + 1, c, d)
  }
  return count(x1, y1, x2, y2)
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def count_ships(ships, x1, y1, x2, y2):
    def has_ships(a, b, c, d):
        return any(a <= x <= c and b <= y <= d for x, y in ships)

    def count(a, b, c, d):
        if a > c or b > d or not has_ships(a, b, c, d):
            return 0
        if a == c and b == d:
            return 1
        if c - a >= d - b:
            mid = (a + c) // 2
            return count(a, b, mid, d) + count(mid + 1, b, c, d)
        mid = (b + d) // 2
        return count(a, b, c, mid) + count(a, mid + 1, c, d)

    return count(x1, y1, x2, y2)
`
const PL = s => python.split('\n').findIndex(l => l.includes(s)) + 1
