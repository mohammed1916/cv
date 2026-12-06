// Count The Repetitions: one table row per start position in s2 (how one copy of s1 advances the
// s2 pointer), then walk n1 copies of s1 through the table.
// Input text: "s1,n1,s2,n2".
// Official constraints (checked against local-reference raw text): 1 <= s1.length, s2.length <= 100,
// lowercase letters, 1 <= n1, n2 <= 10^6.

// Visual limit: frames are emitted for the first VISUAL_BLOCKS copies of s1 only. The solver still
// processes all n1 copies, so the answer is never truncated.
export const VISUAL_BLOCKS = 40

export const phases = [
  { id: 'init', label: 'Start', description: 'Read the target s2 and prepare one table row for each pointer position in s2.' },
  { id: 'table', label: 'Build table', description: 'Scan one copy of s1 from a start position: count completed copies of s2 and record where the pointer lands.' },
  { id: 'block', label: 'Walk copies', description: 'For each copy of s1, add the completed copies from the table row for the current pointer, then move the pointer.' },
  { id: 'done', label: 'Complete', description: 'Divide the total completed s2 copies by n2 and return the floor.' },
]

export function parseInput(text) {
  const parts = String(text ?? '').trim().split(',').map(part => part.trim())
  if (parts.length !== 4) throw new Error('Enter four comma-separated values: s1,n1,s2,n2.')
  const [s1, n1Text, s2, n2Text] = parts
  if (!/^[a-z]{1,100}$/.test(s1)) throw new Error('s1 must be 1 to 100 lowercase letters.')
  if (!/^[a-z]{1,100}$/.test(s2)) throw new Error('s2 must be 1 to 100 lowercase letters.')
  const n1 = Number(n1Text)
  const n2 = Number(n2Text)
  if (!Number.isInteger(n1) || n1 < 1 || n1 > 1000000) throw new Error('n1 must be an integer from 1 to 1000000.')
  if (!Number.isInteger(n2) || n2 < 1 || n2 > 1000000) throw new Error('n2 must be an integer from 1 to 1000000.')
  return { s1, n1, s2, n2 }
}

export function buildTrace({ s1, n1, s2, n2 }) {
  const m = s2.length
  const frames = []
  const cnt = new Array(m).fill(0)
  const nxt = new Array(m).fill(0)
  // Every frame is a full copy of the table so far, so earlier frames never show later rows.
  const snapshot = fields => ({ ...fields, s1, s2, cnt: [...cnt], nxt: [...nxt] })

  frames.push(snapshot({ phase: 'init', activeLine: 2, start: null, from: null, j: null, total: 0, block: 0,
    why: `We do this step and repeat it until all ${n1} copies of s1 have been walked. First, each pointer position in s2 gets one row in a table: how far one copy of s1 moves it.`,
    compare: null,
    message: `Target s2 "${s2}" has ${m} letters, so the table has ${m} rows.` }))

  for (let start = 0; start < m; start++) {
    let j = start
    let c = 0
    // scan records each letter of this pass: the pointer before and after it, and whether it completed a copy.
    const scan = []
    for (const ch of s1) {
      const before = j
      const doneBefore = c
      if (ch === s2[j]) j++
      if (j === m) { j = 0; c++ }
      scan.push({ ch, from: before, to: j, wrapped: c > doneBefore })
    }
    cnt[start] = c
    nxt[start] = j
    frames.push(snapshot({ phase: 'table', activeLine: 8, start, from: null, j: null, total: 0, block: 0, scan,
      why: `Pointer ${start} starts at s2[${start}]. Scanning one copy of s1 matches ${c} full copies of s2, and the pointer ends at s2[${j}], so this row is now known.`,
      compare: null,
      message: `Pointer ${start}: one copy of s1 completes ${c} copies of s2 and leaves the pointer at ${j}.` }))
  }

  let j = 0
  let total = 0
  frames.push(snapshot({ phase: 'block', activeLine: 9, start: null, from: null, j, total, block: 0,
    why: 'The walk starts at pointer 0 with nothing counted yet. Each copy of s1 will add the completed copies from the current row, then move the pointer by that row.',
    compare: null,
    message: 'Start the walk with pointer 0 and no completed copies.' }))

  for (let block = 1; block <= n1; block++) {
    const from = j
    total += cnt[j]
    j = nxt[j]
    if (block <= VISUAL_BLOCKS) {
      frames.push(snapshot({ phase: 'block', activeLine: 11, start: null, from, j: from, total, block,
        why: `Copy ${block} reads row ${from}. That row says this copy completes ${cnt[from]} copies of s2, so the running total becomes ${total}.`,
        compare: null,
        message: `Copy ${block}: pointer ${from} adds ${cnt[from]} completed copies, total ${total}.` }))
      frames.push(snapshot({ phase: 'block', activeLine: 12, start: null, from, j, total, block,
        why: `The pointer now moves from ${from} to ${j}, the landing spot in the table, so the next copy starts there.`,
        compare: null,
        message: `Copy ${block}: pointer moves from ${from} to ${j}.` }))
    }
  }

  const result = Math.floor(total / n2)
  const visualNote = n1 > VISUAL_BLOCKS ? ` (visual limit: frames show the first ${VISUAL_BLOCKS} of ${n1} copies)` : ''
  frames.push(snapshot({ phase: 'done', activeLine: 13, start: null, from: null, j, total, block: n1, result,
    why: `The loop stops here because all ${n1} copies of s1 have been walked. The total of ${total} completed s2 copies is divided by n2 = ${n2} to get the answer.`,
    compare: { left: { label: 'Completed s2 copies', value: total }, right: { label: 'n2', value: n2 }, op: '>=', verdict: total >= n2 ? `Enough for at least one full repeat, so the answer is ${result}.` : `Fewer than n2, so the answer is ${result}.` },
    message: `Total ${total} completed copies of s2, so the answer is floor(${total} / ${n2}) = ${result}.${visualNote}` }))
  return { input: { s1, n1, s2, n2 }, result, frames }
}

export const code = [
  'FUNCTION countRepetitions(s1, n1, s2, n2)',
  '  m ← length(s2)',
  '  FOR start FROM 0 TO m - 1',
  '    j ← start, c ← 0',
  '    FOR EACH ch IN s1',
  '      IF ch = s2[j] THEN j ← j + 1',
  '      IF j = m THEN j ← 0 AND c ← c + 1',
  '    cnt[start] ← c, nxt[start] ← j',
  '  j ← 0, total ← 0',
  '  FOR block FROM 1 TO n1',
  '    total ← total + cnt[j]',
  '    j ← nxt[j]',
  '  RETURN floor(total / n2)',
]

export const python = `def count_repetitions(s1, n1, s2, n2):
    m = len(s2)
    cnt = [0] * m
    nxt = [0] * m
    for start in range(m):
        j, c = start, 0
        for ch in s1:
            if ch == s2[j]:
                j += 1
            if j == m:
                j = 0
                c += 1
        cnt[start] = c
        nxt[start] = j
    j, total = 0, 0
    for _ in range(n1):
        total += cnt[j]
        j = nxt[j]
    return total // n2`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 8, 7: 10, 8: 13, 9: 15, 10: 16, 11: 17, 12: 18, 13: 19 }
