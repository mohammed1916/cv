export const phases = [
  { id: 'group', label: 'Group positions', description: 'Collect the sorted positions of each color.' },
  { id: 'search', label: 'Binary search', description: 'For each query, find the first position at or after the index, then check its neighbor on the left.' },
  { id: 'done', label: 'Complete', description: 'Return one distance per query.' },
]

const CODE = [
  'function nearestColorDistances(colors, queries):',
  '  positions = indices grouped by color',
  '  answers = []',
  '  for [index, color] in queries:',
  '    arr = positions[color], or empty',
  '    lo = 0, hi = len(arr)',
  '    while lo < hi:',
  '      mid = (lo + hi) / 2',
  '      if arr[mid] < index: lo = mid + 1',
  '      else: hi = mid',
  '    best = none',
  '    if lo < len(arr): best = arr[lo] - index',
  '    if lo > 0: best = closer(best, index - arr[lo-1])',
  '    answers.append(best, or -1 when none)',
  '  return answers',
]
const PY = [
  'def nearest_color_distances(colors, queries):',
  '    positions = group_indices(colors)',
  '    answers = []',
  '    for index, color in queries:',
  '        arr = positions.get(color, [])',
  '        lo, hi = 0, len(arr)',
  '        while lo < hi:',
  '            mid = (lo + hi) // 2',
  '            if arr[mid] < index:',
  '                lo = mid + 1',
  '            else:',
  '                hi = mid',
  '        best = None',
  '        if lo < len(arr): best = arr[lo] - index',
  '        if lo > 0: best = closer(best, index - arr[lo - 1])',
  '        answers.append(best if best is not None else -1)',
  '    return answers',
]

export const code = CODE.map((text, index) => ({ line: index + 1, text }))
export const python = PY.join('\n')

const L = { group: 2, query: 4, lookup: 5, bounds: 6, check: 7, mid: 8, right: 9, left: 10, none: 11, cand: 12, candLeft: 13, answer: 14, ret: 15 }
const P = { group: 2, query: 4, lookup: 5, bounds: 6, check: 7, mid: 8, right: 10, left: 12, none: 13, cand: 14, candLeft: 15, answer: 16, ret: 17 }

export function parseInput(text) {
  let input
  try { input = JSON.parse(text) } catch { throw new Error('Use a JSON object such as {"colors": [1, 2, 1], "queries": [[0, 2]]}.') }
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use a JSON object with colors and queries.')
  const { colors, queries } = input
  if (!Array.isArray(colors) || colors.length < 1 || colors.length > 30 || !colors.every(c => Number.isInteger(c) && c >= 1 && c <= 3)) {
    throw new Error('colors is a list of 1 to 30 values, each 1, 2 or 3.')
  }
  if (!Array.isArray(queries) || queries.length < 1 || queries.length > 10) throw new Error('queries must hold 1 to 10 items.')
  queries.forEach((query, i) => {
    const [index, color] = Array.isArray(query) ? query : []
    if (!Number.isInteger(index) || index < 0 || index >= colors.length || ![1, 2, 3].includes(color)) {
      throw new Error(`Query ${i + 1} must be [index, color] with index from 0 to ${colors.length - 1} and color 1, 2 or 3.`)
    }
  })
  return { colors, queries }
}

export function buildTrace({ colors, queries }) {
  const frames = []
  const positions = new Map()
  colors.forEach((c, i) => {
    if (!positions.has(c)) positions.set(c, [])
    positions.get(c).push(i)
  })
  const answers = []
  const state = { colors, qIndex: null, index: null, color: null, arr: null, lo: null, hi: null, mid: null, best: null, answers }
  const push = (phase, key, message, why, compare) => frames.push({
    phase, activeLine: L[key], pythonLine: P[key], message, why,
    ...(compare ? { compare } : {}),
    snapshot: { ...state, answers: [...answers], arr: state.arr ? [...state.arr] : null },
  })

  const grouped = [...positions.keys()].sort((a, b) => a - b).map(c => `${c}: [${positions.get(c).join(', ')}]`).join('; ')
  push('group', 'group', `Group the positions by color, each list in increasing order: ${grouped}.`,
    'We do one query per index and repeat until every query has an answer. Each color\'s positions are collected first, already in increasing order, so each query can search its own list.')

  queries.forEach(([index, color], q) => {
    const arr = positions.get(color) ?? []
    Object.assign(state, { qIndex: q, index, color, arr, lo: 0, hi: arr.length, mid: null, best: null })
    push('search', 'query', `Query ${q + 1}: find the color ${color} position nearest to index ${index}. There are ${arr.length} such positions.`,
      `Query ${q + 1} asks for color ${color} near index ${index}. Its sorted list has ${arr.length} position${arr.length === 1 ? '' : 's'}, and a binary search only needs that list.`)
    let lo = 0
    let hi = arr.length
    Object.assign(state, { lo, hi })
    push('search', 'bounds', `Search range is [${lo}, ${hi}) in the sorted list.`,
      `The search range starts as the whole list, [${lo}, ${hi}). Each step halves it until lo and hi meet.`)
    while (lo < hi) {
      const mid = (lo + hi) >> 1
      Object.assign(state, { lo, hi, mid })
      push('search', 'mid', `Middle entry is position ${arr[mid]}, compared with index ${index}.`,
        `The middle entry of the range is position ${arr[mid]}. Comparing it with index ${index} tells us which half can hold the first position at or after the index.`,
        { left: { label: 'position', value: arr[mid] }, right: { label: 'index', value: index }, op: arr[mid] < index ? '<' : '>=', verdict: arr[mid] < index ? 'It is before the index, so search right.' : 'It is at or after the index, so search left.' })
      if (arr[mid] < index) {
        lo = mid + 1
        Object.assign(state, { lo })
        push('search', 'right', `${arr[mid]} is before index ${index}, so the first candidate is further right. lo becomes ${lo}.`,
          `Everything up to position ${mid} is before the index, so the first candidate must be to the right. lo moves past it to ${lo}.`)
      } else {
        hi = mid
        Object.assign(state, { hi })
        push('search', 'left', `${arr[mid]} is at or after index ${index}, so keep the left half. hi becomes ${hi}.`,
          `Position ${arr[mid]} is at or after the index, so it could be the first candidate. The left half still holds any earlier candidate, so hi moves to ${hi}.`)
      }
    }
    Object.assign(state, { lo, hi, mid: null })
    push('search', 'check', `The range has closed: lo and hi are both ${lo}, so the search stops here.`,
      `The loop stops here because lo has reached hi (both are ${lo}). Position ${lo} is the first one at or after index ${index}, or it is past the end of the list.`)
    let best = null
    if (lo < arr.length) {
      best = arr[lo] - index
      Object.assign(state, { best })
      push('search', 'cand', `The first position at or after index ${index} is ${arr[lo]}, at distance ${best}.`,
        `The entry at lo is the closest position on the right side of the index, at distance ${arr[lo]} minus ${index} = ${best}.`)
    }
    if (lo > 0) {
      const distance = index - arr[lo - 1]
      const previous = best
      best = best === null ? distance : Math.min(best, distance)
      Object.assign(state, { best })
      push('search', 'candLeft', `The position just before it is ${arr[lo - 1]}, at distance ${distance}. The closer distance is ${best}.`,
        `The entry just before lo is the closest position on the left side, at distance ${distance}. Only these two neighbors can be nearest, so we keep the smaller one.`,
        previous === null ? undefined : { left: { label: 'left distance', value: distance }, right: { label: 'right distance', value: previous }, op: distance < previous ? '<' : '>=', verdict: distance < previous ? 'The left neighbor is closer, so it becomes the best.' : 'The right neighbor is at least as close, so it stays the best.' })
    }
    if (best === null) push('search', 'none', `No position has color ${color}, so the answer is -1.`,
      `Color ${color} never appears, so neither neighbor exists. The answer is -1 by rule.`)
    answers.push(best ?? -1)
    Object.assign(state, { answers: [...answers] })
    push('search', 'answer', `Answer for query ${q + 1}: ${best ?? -1}.`,
      `Query ${q + 1} is done with distance ${best ?? -1}. The answer is stored at this query's position in the output list.`)
  })

  push('done', 'ret', `All answers in query order: [${answers.join(', ')}].`,
    `Every query has been answered, so the loop over queries stops here. The answers are returned in the same order as the queries.`)
  return { input: { colors, queries }, result: answers, frames }
}
