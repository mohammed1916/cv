export function parseInput(text) {
  const v = JSON.parse(text)
  const err = 'Enter {"s":"abcde","words":["a","bb","acd"]}: lowercase letters only, s has 1-40 letters, 1-10 words of 1-10 letters.'
  if (!v || typeof v.s !== 'string' || !Array.isArray(v.words)) throw new Error(err)
  if (!/^[a-z]{1,40}$/.test(v.s) || v.words.length < 1 || v.words.length > 10 || !v.words.every(w => typeof w === 'string' && /^[a-z]{1,10}$/.test(w))) throw new Error(err)
  return { s: v.s, words: v.words }
}
export function buildTrace({ s, words }) {
  const waiting = new Map()
  const add = (ch, w, i) => { if (!waiting.has(ch)) waiting.set(ch, []); waiting.get(ch).push([w, i]) }
  const show = () => [...waiting.entries()].filter(([, l]) => l.length).map(([ch, l]) => `${ch}: ${l.map(([w, i]) => `${w}@${i}`).join(' ')}`)
  words.forEach(w => add(w[0], w, 0))
  let count = 0
  const frames = [{ phase: 'start', activeLine: 2, pythonLine: 4, pos: -1, count, buckets: show(), why: `We scan s once, left to right, and repeat for each letter of s until the string ends. Every word starts in the bucket of its first letter, and nothing has been read yet, so the count is ${count}.`, message: 'Every word waits for its first letter. A bucket maps a letter to the words (with progress index) waiting for it.' }]
  for (let p = 0; p < s.length; p++) {
    const ch = s[p]
    const bucket = waiting.get(ch) || []
    waiting.delete(ch)
    frames.push({ phase: 'scan', activeLine: 9, pythonLine: 7, pos: p, count, buckets: [`took ${ch}: ${bucket.map(([w, i]) => `${w}@${i}`).join(' ') || '(none waiting)'}`, ...show()], why: bucket.length ? `s[${p}] is "${ch}". The words waiting for "${ch}" are the only ones that can advance on this letter, so we take all ${bucket.length} of them out of the bucket.` : `s[${p}] is "${ch}" but no word is waiting for it. Nothing can advance here, so this letter is skipped.`, message: bucket.length ? `Read "${ch}" at index ${p}: ${bucket.length} word(s) were waiting for it.` : `Read "${ch}" at index ${p}: no word is waiting for it, nothing moves.` })
    for (const [w, i] of bucket) {
      if (i + 1 === w.length) {
        count++
        frames.push({ phase: 'complete', activeLine: 13, pythonLine: 10, pos: p, count, buckets: show(), why: `"${w}" has ${w.length} letter(s) and this one was its last, so the word has been found in order inside s. The loop stops tracking it, and the count rises to ${count}.`, message: `"${w}" matched its last letter: it is a subsequence. Count = ${count}.` })
      } else {
        add(w[i + 1], w, i + 1)
        frames.push({ phase: 'advance', activeLine: 14, pythonLine: 12, pos: p, count, buckets: show(), why: `"${w}" matched letter ${i + 1} of ${w.length} at s[${p}]. It is not finished, so it moves to the bucket for "${w[i + 1]}" and waits for that letter later in s.`, message: `"${w}" matched letter ${i + 1} of ${w.length}; it now waits for "${w[i + 1]}".` })
      }
    }
  }
  frames.push({ phase: 'done', activeLine: 21, pythonLine: 13, pos: s.length, count, buckets: show(), why: `The loop over s has ended, so no more letters can advance any word. Words still in a bucket never matched their full length, and the count is ${count}.`, message: `${count} word(s) are subsequences of s.` })
  return { input: { s, words }, result: count, frames }
}
export const code = `function numMatchingSubseq(s, words) {
  const waiting = new Map()
  for (const w of words) {
    if (!waiting.has(w[0])) waiting.set(w[0], [])
    waiting.get(w[0]).push([w, 0])
  }
  let count = 0
  for (const ch of s) {
    const bucket = waiting.get(ch) ?? []
    waiting.delete(ch)
    for (const [w, i] of bucket) {
      if (i + 1 === w.length) count++
      else {
        if (!waiting.has(w[i + 1])) waiting.set(w[i + 1], [])
        waiting.get(w[i + 1]).push([w, i + 1])
      }
    }
  }
  return count
}`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def num_matching_subseq(s, words):
    waiting = {}
    for w in words:
        waiting.setdefault(w[0], []).append((w, 0))
    count = 0
    for ch in s:
        bucket = waiting.pop(ch, [])
        for w, i in bucket:
            if i + 1 == len(w):
                count += 1
            else:
                waiting.setdefault(w[i + 1], []).append((w, i + 1))
    return count
`
