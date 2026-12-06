export const code = `function shortestCompletingWord(licensePlate, words) {
  const need = {}
  for (const c of licensePlate) if (/[a-zA-Z]/.test(c)) need[c.toLowerCase()] = (need[c.toLowerCase()] || 0) + 1
  let best = -1
  words.forEach((word, index) => {
    const have = {}
    for (const c of word) have[c] = (have[c] || 0) + 1
    const complete = Object.entries(need).every(([c, k]) => (have[c] || 0) >= k) // holds at least the needed count
    if (complete && (best < 0 || word.length < words[best].length)) best = index // set best to word when it is shorter
  })
  return best < 0 ? null : words[best]
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `from collections import Counter

def shortest_completing_word(licensePlate, words):
    need = Counter(c.lower() for c in licensePlate if c.isalpha())
    best = None
    for word in words:
        have = Counter(word)
        if all(have[c] >= k for c, k in need.items()):
            if best is None or len(word) < len(best):
                best = word
    return best`
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export function parseInput(text) {
  const v = JSON.parse(text)
  if (!v || typeof v.licensePlate !== 'string' || !Array.isArray(v.words)) throw new Error('Enter JSON like {"licensePlate": "1s3 PSt", "words": ["step", "steps"]}.')
  if (v.licensePlate.length < 1 || v.licensePlate.length > 7 || !/^[0-9a-zA-Z ]+$/.test(v.licensePlate) || !/[a-zA-Z]/.test(v.licensePlate)) throw new Error('licensePlate must have 1-7 characters (digits, letters, spaces) and at least one letter.')
  if (v.words.length < 1 || v.words.length > 40 || v.words.some(w => typeof w !== 'string' || !/^[a-z]{1,15}$/.test(w))) throw new Error('words must be 1-40 lowercase words of 1-15 letters (visualization cap of 40 words).')
  return { licensePlate: v.licensePlate, words: v.words }
}

export function buildTrace({ licensePlate, words }) {
  const need = {}
  for (const c of licensePlate) if (/[a-zA-Z]/.test(c)) need[c.toLowerCase()] = (need[c.toLowerCase()] || 0) + 1
  const needList = Object.entries(need).sort()
  const frames = [{ phase: 'start', activeLine: L('const need = {}'), pythonLine: 5, index: -1, best: -1, need: needList, missing: [], why: `We check each word in turn and repeat until the last word, keeping the shortest word that covers the plate. First we tally the plate: only letters count, case is ignored, and repeats are kept. The plate needs ${needList.map(([c, k]) => `${k} of ${c}`).join(', ')}.`, message: `Only letters of the plate matter, case ignored: ${needList.map(([c, k]) => `${c}x${k}`).join(', ')}. Digits and spaces are skipped.` }]
  let best = -1
  words.forEach((word, index) => {
    const have = {}
    for (const c of word) have[c] = (have[c] || 0) + 1
    const haveList = Object.entries(have).sort()
    frames.push({ phase: 'count', activeLine: L('const have = {}'), pythonLine: 8, index, best, need: needList, missing: [], have: haveList, word, why: `Count how many of each letter "${word}" has. Only the counts matter, not the order of the letters.`, message: `Count the letters of "${word}".` })
    const missing = needList.filter(([c, k]) => (have[c] || 0) < k).map(([c, k]) => `${c}: have ${have[c] || 0}, need ${k}`)
    const complete = missing.length === 0
    const [cc, kk] = needList.find(([c, k]) => (have[c] || 0) < k) ?? needList[0]
    const cmp = { left: { label: `"${word}" has of ${cc}`, value: have[cc] || 0 }, right: { label: `Plate needs ${cc}`, value: kk }, op: (have[cc] || 0) >= kk ? '>=' : '<', verdict: (have[cc] || 0) >= kk ? 'Enough of this letter.' : 'Short of this letter, so the word cannot complete the plate.' }
    frames.push({ phase: 'check', activeLine: L('holds at least'), pythonLine: 9, index, best, need: needList, missing, complete, compare: cmp, have: haveList, word,
      why: complete ? `"${word}" holds at least as many of every needed letter, so it completes the plate. Extra letters never hurt.` : `"${word}" is short on ${missing.join('; ')}, so it fails. One shortfall is enough to rule it out.`,
      message: complete ? `"${word}" has every needed letter often enough: it is a completing word.` : `"${word}" is not completing (${missing.join('; ')}).` })
    if (complete) {
      const better = best < 0 || word.length < words[best].length
      const prior = best
      if (better) best = index
      const bestCmp = prior < 0 ? null : { left: { label: `Length of "${word}"`, value: word.length }, right: { label: `Length of best "${words[prior]}"`, value: words[prior].length }, op: better ? '<' : '>=', verdict: better ? 'Strictly shorter, so it replaces the best.' : 'Not strictly shorter, so the earlier word keeps its place.' }
      frames.push({ phase: 'best', activeLine: L('set best to word'), pythonLine: better ? 11 : 10, index, best, need: needList, missing: [], complete, compare: bestCmp, have: haveList, word, replaced: better, prior,
        why: better ? `"${word}" is a completing word and no earlier completing word is this short, so it becomes the best.` : `"${word}" completes the plate but is not shorter than "${words[prior]}", so the earlier word stays. Ties keep the first word.`,
        message: better ? `"${word}" (length ${word.length}) is shorter than the current best, so it becomes the best.` : `"${word}" is not strictly shorter than "${words[best]}", so the earlier word stays (ties go to the first).` })
    }
  })
  frames.push({ phase: 'done', activeLine: L('return best'), pythonLine: 12, index: words.length - 1, best, need: needList, missing: [], why: `The loop stops here because every word has been checked. The best is "${words[best]}", the shortest completing word, and the earliest among equal lengths.`, message: `Answer: "${words[best]}". The problem guarantees a completing word exists.` })
  return { input: { licensePlate, words }, result: words[best], frames }
}
