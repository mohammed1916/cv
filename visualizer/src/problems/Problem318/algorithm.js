// Bitmask per word (set of letters), then check every pair for disjoint masks.
// Official constraints (verified against local-reference/leetcode/raw): 2 <= words.length <= 1000,
// 1 <= words[i].length <= 1000, lowercase letters only.
// Visual limit (NOT an official constraint): parseInput accepts at most 10 words so every pair stays visible.
// buildTrace itself has no such limit.

export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty list of letter masks and a best product of 0.' },
  { id: 'encode', label: 'Encode word', description: 'Set one bit per distinct letter in the word, giving its letter mask.' },
  { id: 'compare', label: 'Compare pair', description: 'Check whether two words share a letter: a shared bit makes the AND non-zero.' },
  { id: 'accept', label: 'New best', description: 'The pair is disjoint and its product beats the best so far.' },
  { id: 'done', label: 'Complete', description: 'Return the largest product of lengths of a disjoint pair.' },
]

export function parseInput(text) {
  let data
  try { data = JSON.parse(String(text ?? '')) } catch { throw new Error('Use { "words": ["lowercase", "words"] }.') }
  const words = data?.words
  if (!Array.isArray(words) || !words.every(word => typeof word === 'string' && /^[a-z]+$/.test(word))) throw new Error('Use { "words": ["lowercase", "words"] }.')
  if (words.length < 2 || words.length > 1000) throw new Error('words must contain between 2 and 1000 entries.')
  if (!words.every(word => word.length >= 1 && word.length <= 1000)) throw new Error('Each word must have between 1 and 1000 letters.')
  if (words.length > 10) throw new Error('Visual limit: use at most 10 words so every pair stays visible.')
  return { words: [...words] }
}

function letters(word) { return [...new Set(word)].sort().join('') }

export function buildTrace({ words }) {
  const frames = []
  const masks = []
  const push = fields => frames.push({ ...fields, words, masks: [...masks], pair: fields.pair ?? null, best: fields.best ?? 0 })

  push({ phase: 'init', activeLine: 2, activeWord: null, why: `We do this step and repeat it for every pair of words until all pairs are checked. Each word becomes a set of letters, and a pair counts only when its sets do not overlap.`, compare: null, message: 'Encode each word as a 26-bit set of the letters it contains.', best: 0 })
  words.forEach((word, index) => {
    let mask = 0
    for (const ch of word) mask |= 1 << (ch.charCodeAt(0) - 97)
    masks.push(mask)
    push({ phase: 'encode', activeLine: 4, activeWord: index, why: `Word ${index}, "${word}", gets one bit for each distinct letter {${letters(word)}}. Comparing two words then becomes one bitwise AND.`, compare: null, message: `${word} becomes the set {${letters(word)}}.`, best: 0 })
  })

  let best = 0
  for (let i = 0; i < words.length; i += 1) {
    for (let j = i + 1; j < words.length; j += 1) {
      const overlap = masks[i] & masks[j]
      const product = words[i].length * words[j].length
      const improves = overlap === 0 && product > best
      const shared = letters(words[i]).split('').filter(ch => letters(words[j]).includes(ch)).join('')
      push({
        phase: 'compare', activeLine: 8, activeWord: null, pair: [i, j], overlap, product, improves, best,
        why: overlap
          ? `We AND the masks of "${words[i]}" and "${words[j]}". The result is not zero because they share {${shared}}, so this pair is rejected.`
          : `We AND the masks of "${words[i]}" and "${words[j]}". The result is zero because they share no letter, so the pair is disjoint with product ${product}.`,
        compare: { left: { label: `${words[i]} letters`, value: `{${letters(words[i])}}` }, right: { label: `${words[j]} letters`, value: `{${letters(words[j])}}` }, op: overlap ? 'AND != 0' : 'AND = 0', verdict: overlap ? 'They share a letter, so reject this pair.' : 'No shared letter, so the pair is valid.' },
        message: overlap ? `${words[i]} and ${words[j]} share {${shared}}, so reject this pair.` : `${words[i]} and ${words[j]} are disjoint: product = ${product}.`,
      })
      if (improves) {
        const previousBest = best
        best = product
        push({ phase: 'accept', activeLine: 9, pair: [i, j], overlap, product, improves, best, why: `The pair is disjoint and its product ${product} beats the previous best ${previousBest}, so it replaces the best.`, compare: { left: { label: 'Product', value: product }, right: { label: 'Best before', value: previousBest }, op: '>', verdict: 'Larger, so it becomes the new best.' }, message: `New best product ${best} from ${words[i]} and ${words[j]}.` })
      }
    }
  }
  push({ phase: 'done', activeLine: 10, pair: null, best, why: `The loop stops here because every pair (i, j) with i < j has been checked. The largest product of a disjoint pair is ${best}.`, compare: null, message: `Every pair is checked. The maximum product is ${best}.` })
  return { input: { words }, result: best, frames }
}

export const code = [
  'FUNCTION maxProduct(words)',
  '  masks ← empty list',
  '  FOR EACH word IN words',
  '    APPEND the letter bitmask of word TO masks',
  '  best ← 0',
  '  FOR i FROM 0 TO count − 1',
  '    FOR j FROM i + 1 TO count − 1',
  '      IF masks[i] AND masks[j] = 0 THEN',
  '        best ← max(best, length(words[i]) × length(words[j]))',
  '  RETURN best',
]

export const python = `def max_product(words):
    masks = []
    for word in words:
        mask = 0
        for ch in word:
            mask |= 1 << (ord(ch) - ord("a"))
        masks.append(mask)
    best = 0
    for i in range(len(words)):
        for j in range(i + 1, len(words)):
            if (masks[i] & masks[j]) == 0:
                best = max(best, len(words[i]) * len(words[j]))
    return best`

// Pseudocode line -> the Python line that carries the same operation.
// The parentheses in the Python comparison are required: in Python, & binds more loosely than ==.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 7, 5: 8, 6: 9, 7: 10, 8: 11, 9: 12, 10: 13 }
