const WORD = /^[a-z]{1,10}$/

export function parseInput(text) {
  const spec = JSON.parse(text)
  if (!Array.isArray(spec.s1) || !Array.isArray(spec.s2) || spec.s1.length > 20 || spec.s2.length > 20) throw new Error('Each sentence has at most 20 words.')
  if (![...spec.s1, ...spec.s2].every(w => typeof w === 'string' && WORD.test(w))) throw new Error('Words are 1 to 10 lowercase letters.')
  if (!Array.isArray(spec.pairs) || spec.pairs.length > 20 || spec.pairs.some(p => !Array.isArray(p) || p.length !== 2 || !p.every(w => typeof w === 'string' && WORD.test(w)))) {
    throw new Error('pairs is a list of at most 20 two-word lists.')
  }
  return spec
}

export function buildTrace(spec) {
  const { s1, s2, pairs } = spec
  // Similarity is symmetric but not transitive: store each pair in both orders and nothing more.
  const similar = new Set(pairs.flatMap(([a, b]) => [`${a} ${b}`, `${b} ${a}`]))
  const frames = [{ phase: 'start', activeLine: L('set similar to every listed pair'), pythonLine: 4, index: null, a: null, b: null, ok: null, compare: null,
    why: `We do this step and repeat it for each position until a mismatch or the words run out: compare the word from s1 with the word from s2. The loop stops at the first position that fails, or after the last one. Before any comparison, the ${pairs.length} listed pair${pairs.length === 1 ? '' : 's'} are stored in both orders.`,
    message: 'Compare the sentences word by word. Equal words match; other words need a listed pair.' }]
  if (s1.length !== s2.length) {
    frames.push({ phase: 'fail', activeLine: L('lengths differ'), pythonLine: 3, index: null, a: null, b: null, ok: false,
      compare: { left: { label: 'Length of s1', value: s1.length }, right: { label: 'Length of s2', value: s2.length }, op: '≠', verdict: 'Sentences of different lengths cannot be similar.' },
      why: `The loop stops before it starts, because s1 has ${s1.length} word${s1.length === 1 ? '' : 's'} and s2 has ${s2.length}. There is no position-by-position pairing, so the answer is false.`,
      message: 'The sentences have different lengths, so they cannot be similar.' })
    return { input: spec, s1, s2, result: false, frames }
  }
  for (let i = 0; i < s1.length; i++) {
    const a = s1[i], b = s2[i]
    const ok = a === b || similar.has(`${a} ${b}`)
    const equal = a === b
    frames.push({ phase: ok ? 'match' : 'fail', activeLine: L(ok ? 'if a and b are equal' : 'otherwise return false'), pythonLine: ok ? 6 : 7, index: i, a, b, ok,
      compare: { left: { label: `s1[${i}]`, value: a }, right: { label: `s2[${i}]`, value: b }, op: ok ? '=' : '≠', verdict: ok ? (equal ? 'The words are equal.' : 'A listed pair connects them.') : 'Neither equal nor a listed pair.' },
      why: ok
        ? `Position ${i} holds "${a}" in s1 and "${b}" in s2. ${equal ? 'They are equal, so no pair is needed.' : `They differ, but (${a}, ${b}) is a listed pair, so the position matches.`} The loop continues to the next position.`
        : `Position ${i} holds "${a}" in s1 and "${b}" in s2. They are not equal and (${a}, ${b}) is not listed, so the sentences cannot be similar. The loop stops here.`,
      message: ok ? `${a} and ${b} are ${equal ? 'equal' : 'a listed similar pair'}.` : `${a} and ${b} are neither equal nor a listed pair.` })
    if (!ok) return { input: spec, s1, s2, result: false, frames }
  }
  frames.push({ phase: 'done', activeLine: L('return true'), pythonLine: 8, index: null, a: null, b: null, ok: true, compare: null,
    why: `The loop stops here because every one of the ${s1.length} positions matched. No mismatch was found, so the sentences are similar.`,
    message: 'Every position matches, so the sentences are similar.' })
  return { input: spec, s1, s2, result: true, frames }
}

export const code = `function areSentencesSimilar(s1, s2, pairs) {
  const similar = new Set(pairs.flatMap(([a, b]) => [\`\${a} \${b}\`, \`\${b} \${a}\`])) // set similar to every listed pair, in both orders
  if (s1.length !== s2.length) return false // if the lengths differ, return false
  for (let i = 0; i < s1.length; i++) {
    const a = s1[i]
    const b = s2[i]
    if (a === b || similar.has(\`\${a} \${b}\`)) continue // if a and b are equal, or (a, b) is in similar, keep going
    return false // otherwise return false, because a and b are neither equal nor a listed pair
  }
  return true
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def are_sentences_similar(s1, s2, pairs):
    if len(s1) != len(s2):
        return False
    similar = {(a, b) for a, b in pairs} | {(b, a) for a, b in pairs}
    for a, b in zip(s1, s2):
        if a != b and (a, b) not in similar:
            return False
    return True`
const L = s => code.findIndex(c => c.text.includes(s)) + 1
