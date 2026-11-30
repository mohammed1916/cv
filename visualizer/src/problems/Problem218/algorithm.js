// The Skyline Problem with a sweep line. All events at the same x are applied before the
// height is read, so a building ending where another starts never creates a false key point.
// Visual limit (not an algorithm limit): at most 12 buildings keep the trace readable.
export const VISUAL_LIMIT = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with no events and no active buildings.' },
  { id: 'collect', label: 'Collect events', description: 'Each building contributes a start event at left and an end event at right.' },
  { id: 'sort', label: 'Sort by x', description: 'Order all events by x so the sweep line moves left to right.' },
  { id: 'group', label: 'Sweep position', description: 'Look at every event that happens at this x.' },
  { id: 'apply', label: 'Apply event', description: 'A start adds its height to the active counts; an end removes one.' },
  { id: 'top', label: 'Tallest active', description: 'The skyline height here is the tallest active building, or 0 when none is active.' },
  { id: 'emit', label: 'Key point', description: 'The height changed, so (x, height) is a key point.' },
  { id: 'skip', label: 'No change', description: 'The height did not change, so no key point is needed.' },
  { id: 'done', label: 'Answer', description: 'Return the key points in left-to-right order.' },
]

// Official constraints: 1 <= buildings.length <= 10^4, 0 <= left < right <= 2^31 - 1,
// 1 <= height <= 2^31 - 1, and buildings are sorted by left edge.
const MAX_COORD = 2147483647

export function parseInput(text) {
  let buildings
  try {
    buildings = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Enter JSON such as [[1,4,5],[2,6,3]].')
  }
  if (!Array.isArray(buildings)) throw new Error('Enter an array of [left, right, height] triples.')
  if (buildings.length < 1 || buildings.length > 10000) throw new Error('buildings must have between 1 and 10^4 entries.')
  for (const building of buildings) {
    if (!Array.isArray(building) || building.length !== 3 || !building.every(Number.isInteger)) {
      throw new Error('Each building must be an integer triple [left, right, height].')
    }
    const [left, right, height] = building
    if (left < 0 || left >= right || right > MAX_COORD) throw new Error('Each building needs 0 <= left < right <= 2^31 - 1.')
    if (height < 1 || height > MAX_COORD) throw new Error('Each height must be from 1 to 2^31 - 1.')
  }
  for (let i = 1; i < buildings.length; i++) {
    if (buildings[i][0] < buildings[i - 1][0]) throw new Error('buildings must be sorted by left edge (non-decreasing).')
  }
  if (buildings.length > VISUAL_LIMIT) {
    throw new Error(`Visual limit: at most ${VISUAL_LIMIT} buildings for a readable trace. The algorithm itself has no such limit.`)
  }
  return buildings.map(([left, right, height]) => [left, right, height])
}

export function buildTrace(buildings) {
  const frames = []
  const events = []
  const counts = new Map()
  const result = []
  const snapshotCounts = () => [...counts.entries()].sort((a, b) => a[0] - b[0]).map(([height, count]) => ({ height, count }))
  const emit = fields => frames.push({
    buildings,
    events: events.map(event => ({ ...event })),
    counts: snapshotCounts(),
    result: result.map(point => [...point]),
    x: null, applied: null, top: null, why: null, compare: null,
    ...fields,
  })

  emit({ phase: 'init', activeLine: 2, why: 'We sweep left to right and repeat: handle every event at one x, read the tallest active height, and record a key point only when that height changes. This stops after the last event.', message: 'Start with an empty event list.' })
  buildings.forEach(([left, right, height], index) => {
    events.push({ x: left, delta: 1, height })
    events.push({ x: right, delta: -1, height })
    emit({ phase: 'collect', activeLine: 4, buildingIndex: index, why: `Building [${left}, ${right}, ${height}] turns its height on at x=${left} and off at x=${right}, so the sweep knows when the outline is raised.`, message: `Building [${left}, ${right}, ${height}]: start at x=${left}, end at x=${right}.` })
  })

  events.sort((a, b) => a.x - b.x)
  emit({ phase: 'sort', activeLine: 5, why: `The sweep line can only move forward, so the ${events.length} events must be visited in x order.`, message: 'Sort all events by x.' })
  emit({ phase: 'init', activeLine: 6, why: 'No height is active yet, so counts is empty and no key point exists before the first event.', message: 'counts is empty and result is empty; the sweep starts at the first event.' })

  let i = 0
  while (i < events.length) {
    const x = events[i].x
    emit({ phase: 'group', activeLine: 8, x, why: `Every event at x=${x} is applied before the height is read. Reading in the middle would create a false key point when one building ends as another starts.`, message: `Sweep position x = ${x}.` })
    while (i < events.length && events[i].x === x) {
      const event = events[i]
      const next = (counts.get(event.height) ?? 0) + event.delta
      if (next === 0) counts.delete(event.height)
      else counts.set(event.height, next)
      emit({ phase: 'apply', activeLine: 10, x, applied: { ...event },
        why: `The ${event.delta > 0 ? 'start' : 'end'} of height ${event.height} changes its count from ${next - event.delta} to ${next}. A count of 0 means no building of that height is active, so it is removed.`,
        compare: { left: { label: 'Count after', value: next }, right: { label: 'Zero', value: 0 }, op: next === 0 ? '=' : '!=', verdict: next === 0 ? 'No active building of this height, so it is dropped.' : 'Still active, so the height stays in counts.' },
        message: `${event.delta > 0 ? 'Start' : 'End'} of height ${event.height} at x=${x}: count becomes ${next}.` })
      i++
    }
    const top = counts.size ? Math.max(...counts.keys()) : 0
    emit({ phase: 'top', activeLine: 11, x, top, why: counts.size ? `The tallest of the ${counts.size} active height${counts.size === 1 ? '' : 's'} is ${top}, so the skyline here is ${top}.` : 'No building is active at this x, so the skyline drops to the ground at 0.', message: `Tallest active building is ${top}.` })
    const last = result[result.length - 1]
    if (!last || last[1] !== top) {
      result.push([x, top])
      emit({ phase: 'emit', activeLine: 12, x, top, compare: { left: { label: 'Last key height', value: last ? last[1] : 0 }, right: { label: 'Tallest now', value: top }, op: '!=', verdict: 'Different, so the outline bends here and (x, height) is recorded.' }, why: last ? `The tallest is ${top} and the last key point was ${last[1]}, so the skyline changes at x=${x}.` : `This is the first height change, so the first key point is (${x}, ${top}).`, message: `Height changed to ${top} at x=${x}: key point (${x}, ${top}).` })
    } else {
      emit({ phase: 'skip', activeLine: 12, x, top, compare: { left: { label: 'Last key height', value: last ? last[1] : 0 }, right: { label: 'Tallest now', value: top }, op: '=', verdict: 'Same, so the outline stays level and nothing is recorded.' }, why: `The tallest is still ${top}, the same as the last key point, so the outline does not bend at x=${x}.`, message: `Height stays ${top} at x=${x}: no key point.` })
    }
  }

  emit({ phase: 'done', activeLine: 13, why: `The loop stops here because every event has been applied. The answer has ${result.length} key point${result.length === 1 ? '' : 's'} in left-to-right order.`, message: `Return ${result.length} key point${result.length === 1 ? '' : 's'}.` })
  return { input: buildings, result: result.map(point => [...point]), frames }
}

export const code = [
  'FUNCTION getSkyline(buildings)',
  '  events ← empty list',
  '  FOR EACH [left, right, height] IN buildings',
  '    ADD start (left, +1, height) AND end (right, −1, height) TO events',
  '  SORT events BY x',
  '  counts ← empty map; result ← empty list; i ← 0',
  '  WHILE i < length(events)',
  '    x ← x of events[i]',
  '    FOR EACH event WITH that x',
  '      counts[height] ← counts[height] + delta; drop height when count is 0',
  '    top ← largest height in counts, or 0',
  '    IF result is empty OR last height in result ≠ top THEN APPEND (x, top)',
  '  RETURN result',
]

export const python = `def get_skyline(buildings):
    events = []
    for left, right, height in buildings:
        events.append((left, 1, height))
        events.append((right, -1, height))
    events.sort(key=lambda e: e[0])
    counts = {}
    result = []
    i = 0
    while i < len(events):
        x = events[i][0]
        while i < len(events) and events[i][0] == x:
            _, delta, height = events[i]
            counts[height] = counts.get(height, 0) + delta
            if counts[height] == 0:
                del counts[height]
            i += 1
        top = max(counts, default=0)
        if not result or result[-1][1] != top:
            result.append([x, top])
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 10, 8: 11, 9: 12, 10: 14, 11: 18, 12: 19, 13: 21 }
