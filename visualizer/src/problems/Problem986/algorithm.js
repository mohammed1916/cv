function checkList(list, name) {
  if (!Array.isArray(list) || list.length > 12) throw new Error(`${name} has at most 12 intervals.`)
  list.forEach(([s, e], i) => {
    if (!Number.isInteger(s) || !Number.isInteger(e) || s < 0 || e > 100 || s > e) throw new Error(`${name} intervals are [start, end] with 0 ≤ start ≤ end ≤ 100.`)
    if (i > 0 && s <= list[i - 1][1]) throw new Error(`${name} intervals must be sorted and disjoint.`)
  })
}

export function parseInput(text) {
  const spec = JSON.parse(text)
  checkList(spec.a, 'a')
  checkList(spec.b, 'b')
  return spec
}

export function buildTrace(spec) {
  const { a, b } = spec
  const result = []
  const frames = [{ phase: 'start', activeLine: L('set i and j to 0'), pythonLine: 2, i: 0, j: 0, pair: null, result: [], compare: null,
    why: 'We walk both sorted lists together and repeat one pair at a time until one list runs out. Two intervals overlap when the larger start is at most the smaller end.',
    message: 'Walk both lists together. Two intervals overlap when the larger start is at most the smaller end.' }]
  let i = 0, j = 0
  while (i < a.length && j < b.length) {
    const lo = Math.max(a[i][0], b[j][0]), hi = Math.min(a[i][1], b[j][1])
    const nextMove = a[i][1] < b[j][1] ? `[${a[i]}] ends first, so list a moves on.` : `[${b[j]}] ends no later, so list b moves on.`
    if (lo <= hi) {
      result.push([lo, hi])
      frames.push({ phase: 'overlap', activeLine: L('append [lo, hi]'), pythonLine: 8, i, j, pair: [lo, hi], result: result.map(r => [...r]),
        compare: { left: { label: 'Larger start', value: lo }, right: { label: 'Smaller end', value: hi }, op: '<=', verdict: 'So the two intervals share the part from lo to hi.' },
        why: `The larger start is ${lo} and the smaller end is ${hi}. ${lo} is at most ${hi}, so [${a[i]}] and [${b[j]}] share a stretch, and [${lo}, ${hi}] is recorded. ${nextMove}`,
        message: `[${a[i]}] and [${b[j]}] overlap at [${lo}, ${hi}].` })
    } else {
      frames.push({ phase: 'skip', activeLine: L('if lo is at most hi'), pythonLine: 7, i, j, pair: null, result: result.map(r => [...r]),
        compare: { left: { label: 'Larger start', value: lo }, right: { label: 'Smaller end', value: hi }, op: '>', verdict: 'No shared part, so nothing is recorded.' },
        why: `The larger start is ${lo} and the smaller end is ${hi}. ${lo} is more than ${hi}, so [${a[i]}] and [${b[j]}] have no shared part. ${nextMove}`,
        message: `[${a[i]}] and [${b[j]}] do not overlap.` })
    }
    // Advance the interval that ends first; it cannot overlap anything later in the other list.
    if (a[i][1] < b[j][1]) i++
    else j++
  }
  frames.push({ phase: 'done', activeLine: L('return result'), pythonLine: 13, i, j, pair: null, result: result.map(r => [...r]), compare: null,
    why: `The loop stops here because i is ${i} of ${a.length} and j is ${j} of ${b.length}: one list has no intervals left, so no later pair can overlap. ${result.length} overlap(s) were recorded.`,
    message: `${result.length} overlap(s) found.` })
  return { input: spec, result, frames }
}

export const code = `intervalIntersection(firstList, secondList) returns the overlaps of two sorted, disjoint lists
  set i and j to 0, and set result to an empty list
  while i is in firstList and j is in secondList
    set lo to the larger start, and hi to the smaller end
    if lo is at most hi, then append [lo, hi] to result
    if firstList[i] ends before secondList[j] ends, then add 1 to i
    otherwise add 1 to j
  return result`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def interval_intersection(a, b):
    i = j = 0
    result = []
    while i < len(a) and j < len(b):
        lo = max(a[i][0], b[j][0])
        hi = min(a[i][1], b[j][1])
        if lo <= hi:
            result.append([lo, hi])
        if a[i][1] < b[j][1]:
            i += 1
        else:
            j += 1
    return result`
