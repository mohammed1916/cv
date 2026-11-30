// Shift signature: the cyclic gaps between consecutive letters (mod 26). Two words are
// shifts of one another exactly when their gaps match, so the gaps are a hash key.
export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty map from signature to group.' },
  { id: 'scan', label: 'Signature', description: 'Compute the shift signature of the current word from its consecutive letter gaps.' },
  { id: 'place', label: 'Place', description: 'Append the word to the group with the same signature, creating that group if needed.' },
  { id: 'done', label: 'Complete', description: 'Return every group.' },
]

export function signatureOf(word) {
  const gaps = []
  for (let i = 1; i < word.length; i++) gaps.push((word.charCodeAt(i) - word.charCodeAt(i - 1) + 26) % 26)
  return gaps.join(',')
}

// Visual limits: the words must be non-empty lowercase letters, given as a JSON array of strings.
// The official count and length limits are not enforced here (unverified against a local statement).
export function parseInput(text) {
  let value
  try {
    value = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be a JSON array of lowercase words, for example ["abc","bcd"].')
  }
  if (!Array.isArray(value)) throw new Error('Input must be a JSON array of words.')
  value.forEach((word, index) => {
    if (typeof word !== 'string' || !/^[a-z]+$/.test(word)) {
      throw new Error(`Word ${index + 1} must be a non-empty string of lowercase letters.`)
    }
  })
  return value
}

export function buildTrace(words) {
  const frames = []
  const groups = new Map()
  const snapshot = () => [...groups.entries()].map(([signature, members]) => ({ signature, members: [...members] }))
  const push = fields => frames.push({ word: null, index: null, signature: null, ...fields, groups: snapshot() })

  push({ phase: 'init', activeLine: 2, why: `We do this step and repeat it until every one of the ${words.length} word(s) has been placed in a group. Each word gets a signature, and words with the same signature share a group. The map starts empty, so no groups exist yet.`, message: `Start with an empty map and ${words.length} word(s).` })
  words.forEach((word, index) => {
    const signature = signatureOf(word)
    const label = signature || 'single letter'
    const gapText = signature ? `its gaps are ${signature}` : 'a single letter has no gaps, so its signature is empty'
    push({ phase: 'scan', index, word, signature, activeLine: 4, why: `Word ${index + 1} of ${words.length} is "${word}". Reading its letters in pairs, ${gapText}. Equal gaps mean one word is a shift of the other.`, message: `"${word}" has shift signature [${label}].` })
    const exists = groups.has(signature)
    if (!exists) groups.set(signature, [])
    groups.get(signature).push(word)
    push({ phase: 'place', index, word, signature, activeLine: 5, why: exists
      ? `A group with signature [${label}] already exists, so "${word}" joins it.`
      : `No group has signature [${label}] yet, so a new group is created and "${word}" starts it.`, message: `Add "${word}" to group [${label}].` })
  })
  const result = [...groups.values()]
  push({ phase: 'done', activeLine: 6, why: `The loop stops here because all ${words.length} word(s) have been read. The map now holds ${result.length} group(s), and each one is returned.`, message: `Done: ${result.length} group(s).` })
  return { input: words, result, frames }
}

export const code = [
  'FUNCTION groupShiftedStrings(strings)',
  '  groups ← empty map from signature to list',
  '  FOR EACH word IN strings',
  '    signature ← cyclic gaps between consecutive letters, mod 26',
  '    APPEND word TO groups[signature]',
  '  RETURN every list in groups',
]

export const python = `def group_shifted_strings(strings):
    groups = {}
    for word in strings:
        signature = tuple((ord(word[i]) - ord(word[i - 1])) % 26 for i in range(1, len(word)))
        groups.setdefault(signature, []).append(word)
    return list(groups.values())
`

export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
