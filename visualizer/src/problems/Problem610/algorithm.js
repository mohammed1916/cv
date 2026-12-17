const RESULT = ['x', 'y', 'z', 'triangle']

export function parseInput(text) {
  const input = JSON.parse(text)
  const need = (ok, message) => { if (!ok) throw new Error(message) }
  need(input && typeof input === 'object' && !Array.isArray(input), 'Use a JSON object.')
  need(Array.isArray(input.triangle) && input.triangle.length <= 60, 'Triangle must contain at most 60 rows.')
  for (const row of input.triangle) {
    need(row && typeof row === 'object' && ['x', 'y', 'z'].every(k => k in row), 'Triangle needs x, y, z.')
    need(['x', 'y', 'z'].every(k => Number.isSafeInteger(row[k]) && row[k] > 0 && row[k] <= 1000000), 'Segment lengths must be positive integers.')
  }
  const keys = input.triangle.map(r => JSON.stringify([r.x, r.y, r.z]))
  need(new Set(keys).size === keys.length, 'Triangle rows must be unique.')
  return input
}

export function buildTrace(input) {
  const rows = input.triangle
  const frames = []
  const out = []
  const sequence = rows.map(r => `${r.x}, ${r.y}, ${r.z}`)
  const marks = {}
  frames.push({ sequence, index: -1, metrics: {}, resultRecords: { label: 'Result so far', columns: RESULT, rows: [] }, message: 'Three lengths form a real triangle only if every pair of sides is strictly longer than the third. Equality means the sides lie flat.', phase: 'start', activeLine: 1 })
  rows.forEach((row, i) => {
    const { x, y, z } = row
    const checks = [x + y > z, x + z > y, y + z > x]
    const sides = [x, y, z]
    const longest = Math.max(...sides)
    const others = x + y + z - longest
    const ok = checks.every(Boolean)
    out.push({ x, y, z, triangle: ok ? 'Yes' : 'No' })
    marks[i] = ok ? 'Yes' : 'No'
    const failing = checks.findIndex(c => !c)
    frames.push({
      sequence, index: i, marks: { ...marks },
      table: [[`${x} + ${y} > ${z}`, `${x + y} vs ${z}`, checks[0]], [`${x} + ${z} > ${y}`, `${x + z} vs ${y}`, checks[1]], [`${y} + ${z} > ${x}`, `${y + z} vs ${x}`, checks[2]]],
      tableHeaders: ['Strict inequality', 'Sum vs side', 'Holds'], tableCaption: `Triple (${x}, ${y}, ${z})`,
      resultRecords: { label: 'Result so far', columns: RESULT, rows: out.map(r => ({ ...r })) },
      metrics: { longestSide: longest, otherTwoSum: others, margin: others - longest },
      message: ok ? `(${x}, ${y}, ${z}): the two shorter sides total ${others}, more than the longest ${longest}, so all three checks hold: Yes.`
        : `(${x}, ${y}, ${z}): the two shorter sides total ${others}, ${others === longest ? 'exactly equal to' : 'less than'} the longest ${longest}. Check ${failing + 1} fails, so No${others === longest ? ' (equality is flat, not a triangle)' : ''}.`,
      phase: 'update', activeLine: ok ? 4 : 3,
    })
  })
  frames.push({ sequence, index: -1, marks: { ...marks }, metrics: { yes: out.filter(r => r.triangle === 'Yes').length, no: out.filter(r => r.triangle === 'No').length }, resultRecords: { label: 'Result', columns: RESULT, rows: out }, result: out, message: `${out.length} triple${out.length === 1 ? '' : 's'} classified.`, phase: 'done', activeLine: 5 })
  return { input, result: out, frames }
}

export const phases = [
  {
    "id": "start",
    "label": "Set up",
    "description": "Classify whether each triple of segment lengths can form a nondegenerate triangle."
  },
  {
    "id": "inspect",
    "label": "Decide",
    "description": "All three pair sums must be strictly greater than the opposite side. Equality produces a flat segment, so it must fail rather than count as a triangle."
  },
  {
    "id": "update",
    "label": "Record progress",
    "description": "All three pair sums must be strictly greater than the opposite side. Equality produces a flat segment, so it must fail rather than count as a triangle."
  },
  {
    "id": "done",
    "label": "Return",
    "description": "Classify whether each triple of segment lengths can form a nondegenerate triangle."
  }
]
export const code = [
  'for each triple (x, y, z):',
  '    compute x + y > z, x + z > y, y + z > x',
  '    if any check fails (equality fails too): No',
  '    else: Yes',
  'return each triple with its label',
].map((text, i) => ({ line: i + 1, text }))

export const python = "def judgeTriangles(triangle):\n    answer = []\n    for row in triangle:\n        x, y, z = row['x'], row['y'], row['z']\n        valid = x + y > z and x + z > y and y + z > x  # step: inequality\n        answer.append({'x': x, 'y': y, 'z': z, 'triangle': 'Yes' if valid else 'No'})\n    return answer  # step: return"
