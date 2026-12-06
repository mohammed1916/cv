export function parseInput(text) {
  const ops = JSON.parse(text)
  if (!Array.isArray(ops) || ops.length < 1 || ops.length > 500) throw new Error('Enter 1–500 bookings as [start, end) pairs.')
  for (const op of ops) {
    if (!Array.isArray(op) || op.length !== 2 || !Number.isInteger(op[0]) || !Number.isInteger(op[1]) || op[0] < 0 || op[1] > 1000000000 || op[0] >= op[1]) throw new Error('Each booking is [start, end) with 0 ≤ start < end ≤ 1e9.')
  }
  return ops
}

// Keep the bookings that are already double-booked. A new booking is refused if it overlaps any of those overlaps.
export function buildTrace(ops) {
  const booked = []
  const doubled = []
  const results = []
  const frames = [{ phase: 'start', booked: [], doubled: [], op: null, activeLine: 1, pythonLine: 2, compare: null, why: 'We take each booking in order and repeat for every one: refuse it if it lands inside a double-booked span, otherwise accept it and record its new overlaps. This stops after the last booking. Nothing is booked yet, so nothing is double-booked.', message: 'No bookings; no double bookings.' }]
  ops.forEach(([s, e], i) => {
    const clash = doubled.find(([ds, de]) => s < de && ds < e) ?? null
    if (clash) {
      results.push(false)
      frames.push({ phase: 'reject', op: i, booked: booked.map(x => [...x]), doubled: doubled.map(x => [...x]), attempt: [s, e], clash: [...clash], result: results.slice(), activeLine: 4, pythonLine: 5,
        compare: { left: { label: 'New start', value: s }, right: { label: 'Doubled end', value: clash[1] }, op: '<', verdict: 'Yes, and the other test also holds, so the booking would triple up here.' },
        why: `[${s}, ${e}) overlaps the double-booked span [${clash[0]}, ${clash[1]}). A third booking there is not allowed, so this booking is refused and the steps for it stop here; the loop moves on to the next booking.`, message: `[${s}, ${e}) would make a triple booking inside [${clash[0]}, ${clash[1]}).` })
      return
    }
    const added = []
    for (const [bs, be] of booked) {
      const os = Math.max(s, bs), oe = Math.min(e, be)
      if (os < oe) { doubled.push([os, oe]); added.push([os, oe]) }
    }
    booked.push([s, e])
    results.push(true)
    frames.push({ phase: 'accept', op: i, booked: booked.map(x => [...x]), doubled: doubled.map(x => [...x]), attempt: [s, e], added, result: results.slice(), activeLine: 6, pythonLine: 12, compare: null,
      why: `No double-booked span overlaps [${s}, ${e}), so it is accepted. Each overlap with an earlier booking is now recorded as double-booked: ${doubled.length} span${doubled.length === 1 ? '' : 's'} in total.`, message: `[${s}, ${e}) accepted; ${doubled.length} double-booked span${doubled.length === 1 ? '' : 's'}.` })
  })
  frames.push({ phase: 'done', op: ops.length - 1, booked: booked.map(x => [...x]), doubled: doubled.map(x => [...x]), result: results, compare: null, why: 'The loop stops here because every booking has been processed. The results list holds one answer per booking.', activeLine: 7, pythonLine: 13, message: `Results: [${results.join(', ')}].` })
  return { input: ops, result: results, frames }
}

export const code = `set booked, doubled, and results to empty lists
for each booking [s, e] in order
  look for a doubled span [ds, de] where s is less than de and ds is less than e
  if one overlaps, append false to results and refuse the booking
  otherwise, for each earlier booking [bs, be] that overlaps [s, e], add the overlap to doubled
  add [s, e] to booked and append true to results
return results`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def my_calendar_two(bookings):
    booked, doubled, results = [], [], []
    for s, e in bookings:
        if any(s < de and ds < e for ds, de in doubled):
            results.append(False)
            continue
        for bs, be in booked:
            lo, hi = max(s, bs), min(e, be)
            if lo < hi:
                doubled.append((lo, hi))
        booked.append((s, e))
        results.append(True)
    return results`
