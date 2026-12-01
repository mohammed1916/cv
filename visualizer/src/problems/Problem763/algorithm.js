export const code = `function partitionLabels(s):
  last = map from each letter to its last index in s
  sizes = empty list
  start = 0, end = 0
  for each index i and letter c in s:
    end = the larger of end and last[c]
    if i equals end then
      append end - start + 1 to sizes
      start = i + 1
  return sizes`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def partition_labels(s):
    last = {c: i for i, c in enumerate(s)}
    sizes = []
    start = end = 0
    for i, c in enumerate(s):
        end = max(end, last[c])
        if i == end:
            sizes.append(end - start + 1)
            start = i + 1
    return sizes`

export function parseInput(text) {
  const s = JSON.parse(text)
  if (typeof s !== 'string' || !/^[a-z]{1,200}$/.test(s)) throw new Error('Enter a JSON string of 1-200 lowercase letters (visualization cap of 200).')
  return s
}

export function buildTrace(s) {
  const last = {}
  for (let i = 0; i < s.length; i++) last[s[i]] = i
  const lastList = Object.entries(last).sort()
  const sizes = [], cuts = []
  const frames = [{ phase: 'start', activeLine: L('last ='), pythonLine: 2, i: -1, start: 0, end: 0, sizes: [], cuts: [], last: lastList,
    why: 'We look up where each letter last appears, because a part cannot end before every copy of its letters is inside it.',
    message: `Record the last index of each letter: ${lastList.map(([c, i]) => `${c}@${i}`).join(' ')}.` }]
  let start = 0, end = 0
  for (let i = 0; i < s.length; i++) {
    const prev = end
    end = Math.max(end, last[s[i]])
    frames.push({ phase: 'extend', activeLine: L('end = the larger'), pythonLine: 6, i, start, end, sizes: [...sizes], cuts: [...cuts], last: lastList,
      why: end > prev
        ? `Index ${i} holds '${s[i]}', whose last copy is at ${last[s[i]]}. That is past the old reach ${prev}, so the part must now extend to ${end}.`
        : `Index ${i} holds '${s[i]}', whose last copy is at ${last[s[i]]}. That is not past the reach ${end}, so the reach stays put.`,
      compare: { left: { label: `Last of '${s[i]}'`, value: last[s[i]] }, right: { label: 'Reach', value: prev }, op: '>', verdict: end > prev ? 'The reach grows to the larger value.' : 'The reach does not change.' },
      message: end > prev ? `'${s[i]}' last appears at ${last[s[i]]}, so the current part must reach at least index ${end}.` : `'${s[i]}' last appears at ${last[s[i]]}, within the current reach ${end}; no change.` })
    if (i === end) {
      sizes.push(end - start + 1); cuts.push(i)
      frames.push({ phase: 'cut', activeLine: L('append end - start'), pythonLine: 8, i, start, end, sizes: [...sizes], cuts: [...cuts], last: lastList,
        why: `Index ${i} equals the reach ${end}, so no letter in [${start}..${end}] appears after this point. The part closes here with size ${end - start + 1}.`,
        compare: { left: { label: 'Index', value: i }, right: { label: 'Reach', value: end }, op: '=', verdict: 'They match, so we cut.' },
        message: `Index ${i} equals the reach, so every letter in [${start}..${end}] ends here. Cut a part of size ${end - start + 1}.` })
      start = i + 1
    }
  }
  frames.push({ phase: 'done', activeLine: L('return sizes'), pythonLine: 10, i: s.length - 1, start, end, sizes: [...sizes], cuts: [...cuts], last: lastList,
    why: 'The loop stops because the scan has reached the end of the string. Every index has been checked, so the sizes list is complete.',
    message: `Part sizes: [${sizes.join(', ')}].` })
  return { input: s, result: sizes, frames }
}
