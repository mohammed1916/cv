// Russian doll envelopes: sort by width ascending and height descending, then find the longest
// strictly increasing run of heights. Equal widths sort so their heights cannot chain together.
// The `tails` array holds, for each chain length k, the smallest height that ends a chain of length k.

export const phases = [
  { id: 'start', label: 'Start', description: 'Check for an empty list. The tails list starts empty.' },
  { id: 'sorted', label: 'Sort', description: 'Order envelopes by width ascending, and by height descending when widths tie.' },
  { id: 'process', label: 'Take envelope', description: 'Take the next envelope in sorted order and take its height h.' },
  { id: 'search', label: 'Binary search', description: 'Find the first tail that is not smaller than h. It is the position h replaces.' },
  { id: 'append', label: 'Append', description: 'No tail is at least h, so h extends the longest chain found so far.' },
  { id: 'replace', label: 'Replace', description: 'Replace the first tail that is at least h. This keeps the smallest possible tail for that length.' },
  { id: 'done', label: 'Complete', description: 'The length of tails is the longest nesting chain.' },
]

// Visual parse format: "3,5; 6,8; 4,7" (width,height pairs separated by semicolons).
// Official bounds are 1 <= width, height and length >= 1; the 12-envelope cap is a visual limit.
const VISUAL_MAX = 12
const MAX_VALUE = 100000

export function parseInput(text) {
  const body = String(text ?? '').trim()
  if (body === '') throw new Error('Enter at least one envelope as width,height.')
  const envelopes = body.split(';').map(part => part.trim()).filter(part => part !== '').map(pair => {
    const values = pair.split(',').map(token => token.trim())
    if (values.length !== 2 || !values.every(token => /^\d+$/.test(token))) {
      throw new Error(`Each envelope must be width,height with whole numbers; found "${pair}".`)
    }
    const [w, h] = values.map(Number)
    if (w < 1 || h < 1 || w > MAX_VALUE || h > MAX_VALUE) throw new Error(`Width and height must be between 1 and ${MAX_VALUE}.`)
    return [w, h]
  })
  if (envelopes.length > VISUAL_MAX) throw new Error(`At most ${VISUAL_MAX} envelopes can be shown (visual limit).`)
  return envelopes
}

export function buildTrace(envelopes) {
  const frames = []
  const order = envelopes.map((pair, index) => ({ w: pair[0], h: pair[1], index }))
    .sort((a, b) => a.w - b.w || b.h - a.h)
  const tails = []        // entries: { h, idx } where idx is the sorted position of that envelope
  const prev = []         // prev[sortedPos] = sorted position of the predecessor envelope, or -1
  const chainOf = last => {
    if (last < 0) return []
    const chain = []
    for (let pos = last; pos !== -1; pos = prev[pos]) chain.unshift(pos)
    return chain
  }
  const push = fields => frames.push({
    why: null,
    compare: null,
    sorted: order.map(entry => ({ w: entry.w, h: entry.h, index: entry.index })),
    tails: tails.map(entry => ({ ...entry })),
    chain: chainOf(tails.length ? tails.at(-1).idx : -1),
    currentIdx: -1,
    left: null,
    right: null,
    mid: null,
    ...fields,
  })

  push({ phase: 'start', activeLine: 2,
    why: `We take the envelopes one by one in sorted order and repeat until all are placed. The tails list keeps the smallest ending height for each chain length. With ${envelopes.length} envelope${envelopes.length === 1 ? '' : 's'}, tails starts empty.`,
    message: `Start with ${envelopes.length} envelope${envelopes.length === 1 ? '' : 's'}. tails = [].` })
  push({ phase: 'sorted', activeLine: 3,
    why: 'Sorting by width ascending, and height descending for equal widths, stops two envelopes with the same width from chaining together.',
    message: 'Sorted by width ascending, then height descending.' })

  order.forEach((entry, pos) => {
    const h = entry.h
    push({ phase: 'process', activeLine: 5, currentIdx: pos,
      why: `Take envelope (${entry.w}, ${h}) next. Its height ${h} must be placed in tails, so we look for the first tail that is not smaller than ${h}.`,
      message: `Envelope (${entry.w}, ${h}) at sorted position ${pos}.` })
    let left = 0
    let right = tails.length
    push({ phase: 'process', activeLine: 6, currentIdx: pos, left, right,
      why: `Set the search window to the whole tails list, indexes 0 to ${right - 1}. An empty list means the search ends at once.`,
      message: `Search tails[0..${right - 1}] for height ${h}.` })
    while (left < right) {
      const mid = Math.floor((left + right) / 2)
      push({ phase: 'search', activeLine: 8, currentIdx: pos, left, right, mid,
        why: `Check the middle tail at index ${mid} to narrow the window. The search keeps the half that can still hold the first tail not smaller than ${h}.`,
        compare: { left: { label: `tails[${mid}]`, value: tails[mid].h }, right: { label: 'h', value: h }, op: tails[mid].h < h ? '<' : '>=', verdict: tails[mid].h < h ? 'The tail is too small, so the answer lies to the right.' : 'The tail is big enough, so the answer is here or to the left.' },
        message: `mid=${mid}: tails[${mid}]=${tails[mid].h}, compared with h=${h}.` })
      if (tails[mid].h < h) {
        left = mid + 1
        push({ phase: 'search', activeLine: 9, currentIdx: pos, left, right, mid,
          why: `The tail at ${mid} is smaller than ${h}, so no tail up to ${mid} can be the answer. The window moves right to start at ${left}.`,
          message: `${tails[mid].h} < ${h}: move left to ${left}.` })
      } else {
        right = mid
        push({ phase: 'search', activeLine: 10, currentIdx: pos, left, right, mid,
          why: `The tail at ${mid} is not smaller than ${h}, so it could be the answer. The window moves left to end at ${right}, keeping ${mid} in range.`,
          message: `${tails[mid].h} >= ${h}: move right to ${right}.` })
      }
    }
    if (left === tails.length) {
      prev.push(tails.length ? tails.at(-1).idx : -1)
      tails.push({ h, idx: pos })
      push({ phase: 'append', activeLine: 12, currentIdx: pos, left, right: left,
        why: `The search ended at ${left}, which is the length of tails, so every tail is smaller than ${h}. ${h} extends the longest chain by one.`,
        message: `No tail is at least ${h}: append. The longest chain is now ${tails.length}.` })
    } else {
      prev[pos] = left > 0 ? tails[left - 1].idx : -1
      const old = tails[left].h
      tails[left] = { h, idx: pos }
      push({ phase: 'replace', activeLine: 13, currentIdx: pos, left, right: left,
        why: `The search ended at ${left}, and tails[${left}] is ${old}, which is not smaller than ${h}. Replacing it with ${h} keeps a chain of this length ending as low as possible.`,
        message: `tails[${left}] goes from ${old} to ${h}.` })
    }
  })

  push({ phase: 'done', activeLine: 14, currentIdx: -1,
    why: `The loop stops here because every envelope has been placed. The length of tails, ${tails.length}, is the longest nesting chain.`,
    message: `Done. Longest chain = ${tails.length}.` })
  return { input: envelopes.map(pair => [...pair]), result: tails.length, frames }
}

export const code = [
  'FUNCTION maxEnvelopes(envelopes)',
  '  IF envelopes is empty THEN RETURN 0',
  '  ordered ← envelopes sorted by width ascending, then height descending',
  '  tails ← empty list',
  '  FOR EACH (w, h) IN ordered',
  '    left ← 0, right ← length(tails)',
  '    WHILE left < right',
  '      mid ← floor((left + right) / 2)',
  '      IF tails[mid] < h THEN left ← mid + 1',
  '      ELSE right ← mid',
  '    IF left = length(tails) THEN',
  '      APPEND h TO tails',
  '    ELSE tails[left] ← h',
  '  RETURN length(tails)',
]

export const python = `def maxEnvelopes(envelopes):
    if not envelopes:
        return 0
    ordered = sorted(envelopes, key=lambda e: (e[0], -e[1]))
    tails = []
    for _, h in ordered:
        left, right = 0, len(tails)
        while left < right:
            mid = (left + right) // 2
            if tails[mid] < h:
                left = mid + 1
            else:
                right = mid
        if left == len(tails):
            tails.append(h)
        else:
            tails[left] = h
    return len(tails)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10, 10: 13, 11: 14, 12: 15, 13: 17, 14: 18 }
