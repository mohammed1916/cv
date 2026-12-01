export function parseInput(text) {
  const v = JSON.parse(text)
  if (!v || typeof v !== 'object' || !Array.isArray(v.words1) || !Array.isArray(v.words2)) throw new Error('Enter {"words1": ["amazon","apple"], "words2": ["e","o"]}.')
  for (const [name, list] of [['words1', v.words1], ['words2', v.words2]]) {
    if (!list.length || list.length > 30 || list.some(w => typeof w !== 'string' || !/^[a-z]{1,10}$/.test(w))) throw new Error(`${name} must hold 1-30 lowercase words of 1-10 letters (capped for visualization).`)
  }
  return { words1: [...v.words1], words2: [...v.words2] }
}
const at = s => code.findIndex(c => c.text.includes(s)) + 1
const count = (w, ch) => [...w].filter(x => x === ch).length
export function buildTrace({ words1, words2 }) {
  const need = {}
  const snapNeed = () => Object.entries(need).sort().map(([ch, n]) => ({ ch, n }))
  const frames = [{ phase: 'start', pythonLine: 2, activeLine: at('Let need be'), need: [], word: -1, b: -1, passed: [], failed: [], compare: null,
    why: 'Requirements start empty. Each word of words2 can only raise them, so we merge the words one at a time and keep the largest count of each letter. Then every word of words1 is tested against the merged result.', message: 'Every word in words2 must be a subset of a universal word, so only the maximum count of each letter across words2 matters.' }]
  words2.forEach((b, bi) => {
    const changed = []
    let cmp = null
    for (const ch of new Set(b)) {
      const c = count(b, ch)
      if (c > (need[ch] ?? 0)) { cmp = cmp ?? { ch, c, before: need[ch] ?? 0 }; need[ch] = c; changed.push(`${ch}:${c}`) }
    }
    frames.push({ phase: 'need', pythonLine: 5, activeLine: at('set need[ch] to the larger'), need: snapNeed(), word: -1, b: bi, passed: [],
      failed: [], compare: cmp ? { left: { label: `'${cmp.ch}' in "${b}"`, value: cmp.c }, right: { label: `Requirement for '${cmp.ch}' before`, value: cmp.before }, op: '>', verdict: 'Larger, so the requirement rises to this count.' } : null,
      why: `Merging "${b}" into the requirements. ${changed.length ? `For each letter the larger count wins, so ${changed.join(', ')} is raised; a word of words1 must now have at least that many.` : 'No letter here exceeds its current requirement, so the requirements do not change.'}`, message: `"${b}" ${changed.length ? `raises the requirement to ${changed.join(', ')}` : 'does not raise any requirement'}.` })
  })
  const passed = [], failed = []
  words1.forEach((a, ai) => {
    const bad = Object.entries(need).find(([ch, n]) => count(a, ch) < n)
    if (bad) failed.push(ai); else passed.push(ai)
    const [sCh, sN] = bad ?? Object.entries(need)[0]
    frames.push({ phase: bad ? 'reject' : 'accept', pythonLine: bad ? 8 : 9, activeLine: at('if a has at least'), need: snapNeed(), word: ai, b: -1, passed: [...passed], failed: [...failed],
      why: bad ? `"${a}" is tested against the requirements, and the first shortfall is '${sCh}': it has ${count(a, sCh)} but ${sN} are needed. One missing letter is enough to reject it.` : `"${a}" is tested against every requirement, and it has at least the needed count for each letter, starting with '${sCh}'. It is universal.`,
      compare: { left: { label: `'${sCh}' in "${a}"`, value: count(a, sCh) }, right: { label: `Required '${sCh}'`, value: sN }, op: bad ? '<' : '>=', verdict: bad ? 'Short, so the word is rejected.' : 'Enough for this letter, and the other letters also pass.' },
      message: bad ? `"${a}" has ${count(a, bad[0])} of '${bad[0]}' but ${bad[1]} are required: not universal.` : `"${a}" meets every required letter count: universal.` })
  })
  const result = passed.map(i => words1[i])
  frames.push({ phase: 'done', pythonLine: 10, activeLine: at('return ans'), need: snapNeed(), word: -1, b: -1, passed: [...passed], failed: [...failed], compare: null,
    why: `The loop stops here because every word of words1 has been tested. The universal words, in order, are [${result.join(', ')}].`, message: `Universal words: [${result.join(', ')}].` })
  return { input: { words1, words2 }, result, frames }
}
export const code = `Let need be an empty count table, and ans an empty list
for each word b in words2
  for each distinct letter ch in b
    set need[ch] to the larger of need[ch] and the count of ch in b
for each word a in words1
  if a has at least need[ch] copies of every letter ch in need
    append a to ans
return ans`.split('\n').map((text, index) => ({ line: index + 1, text }))
export const python = `def word_subsets(words1, words2):
    need = {}
    for b in words2:
        for ch in set(b):
            need[ch] = max(need.get(ch, 0), b.count(ch))
    ans = []
    for a in words1:
        if all(a.count(ch) >= n for ch, n in need.items()):
            ans.append(a)
    return ans`
