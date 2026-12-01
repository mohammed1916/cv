export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"time": [30, 90, 150]}.')
  const { time } = input
  if (!Array.isArray(time) || time.length < 1 || time.length > 24 || !time.every(v => Number.isInteger(v) && v >= 1 && v <= 500)) throw new Error('time is a list of 1 to 24 integers from 1 to 500.')
  return { time }
}

export function buildTrace({ time }) {
  const counts = Array(60).fill(0)
  const nonzero = () => counts.map((count, remainder) => ({ remainder, count })).filter(bucket => bucket.count > 0)
  let total = 0
  const frames = [{ phase: 'start', activeLine: L('const counts = Array(60)'), pythonLine: P('counts = [0] * 60'), message: 'Sixty remainder buckets start empty. Each song is paired only with earlier songs.', why: 'Counting starts empty so that only earlier songs can pair with each new song.', state: { index: -1, song: null, remainder: null, need: null, partners: 0, total, buckets: [] } }]

  time.forEach((song, index) => {
    const remainder = song % 60
    const need = (60 - remainder) % 60
    const partners = counts[need]
    total += partners
    frames.push({ phase: 'pair', activeLine: L('total += counts[need]'), pythonLine: P('total += counts'), message: `Song ${song} has remainder ${remainder}, so it needs remainder ${need}. ${partners} earlier song(s) fit.`, why: `Song ${song} has remainder ${remainder}, so only earlier songs with remainder ${need} make a multiple of 60 with it.`, compare: { left: { label: `Earlier songs with remainder ${need}`, value: partners }, right: { label: 'Pairs needed', value: 0 }, op: partners > 0 ? '>' : '=', verdict: partners > 0 ? 'Each of them forms a pair with this song.' : 'No earlier partner, so this song adds no pairs.' }, state: { index, song, remainder, need, partners, total, buckets: nonzero() } })
    counts[remainder] += 1
    frames.push({ phase: 'add', activeLine: L('counts[remainder] += 1'), pythonLine: P('counts[r] += 1'), message: `Add song ${song} to bucket ${remainder} for later songs to use.`, why: `Bucket ${remainder} now holds ${counts[remainder]} song(s), which later songs with remainder ${(60 - remainder) % 60} will count as partners.`, compare: { left: { label: 'Song remainder', value: remainder }, right: { label: 'Needed remainder', value: need }, op: remainder === need ? '=' : '≠', verdict: remainder === need ? 'Equal remainders pair with each other.' : 'Its partner remainder is a different bucket.' }, state: { index, song, remainder, need, partners, total, buckets: nonzero() } })
  })

  frames.push({ phase: 'done', activeLine: L('return total'), pythonLine: P('return total'), message: `Total pairs: ${total}.`, why: `The loop stops here because every song has been counted against its earlier partners, so the total ${total} is final.`, state: { index: -1, song: null, remainder: null, need: null, partners: 0, total, buckets: nonzero() } })
  return { input: { time }, result: total, frames }
}

export const code = `function numPairsDivisibleBy60(time) {
  const counts = Array(60).fill(0)
  let total = 0
  for (const song of time) {
    const remainder = song % 60
    const need = (60 - remainder) % 60
    total += counts[need]
    counts[remainder] += 1
  }
  return total
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export const python = `def num_pairs_divisible_by_60(time):
    counts = [0] * 60
    total = 0
    for t in time:
        r = t % 60
        need = (60 - r) % 60
        total += counts[need]
        counts[r] += 1
    return total
`
