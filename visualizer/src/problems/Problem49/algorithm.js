// Hash map keyed by each word's sorted letters: anagrams share one key, so they share one group.
// Visual limit (not a solver limit): the scene shows at most VISUAL_MAX_WORDS words.
export const VISUAL_MAX_WORDS = 12

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty map from key to the words in that group.' },
  { id: 'pick', label: 'Next word', description: 'Take the next word from the input list.' },
  { id: 'sort', label: 'Build key', description: 'Sort the letters of the word. Anagrams produce the same key.' },
  { id: 'existing', label: 'Key seen', description: 'The key already has a group, so the word joins that group.' },
  { id: 'new_group', label: 'New key', description: 'The key is not in the map yet, so create an empty group for it.' },
  { id: 'append', label: 'Append', description: 'Add the word to the group stored under its key.' },
  { id: 'done', label: 'Complete', description: 'Return the groups in the order they were first created.' },
]

// Accepts a JSON array of lowercase words. Empty words are allowed; the solver handles them.
export function parseInput(text) {
  let words
  try {
    words = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON array of strings, for example ["ab", "ba"].')
  }
  if (!Array.isArray(words) || !words.every(word => typeof word === 'string')) {
    throw new Error('Input must be a JSON array of strings.')
  }
  if (!words.every(word => /^[a-z]*$/.test(word))) throw new Error('Each word must use only lowercase letters a to z.')
  if (words.length > VISUAL_MAX_WORDS) {
    throw new Error(`Visual limit: at most ${VISUAL_MAX_WORDS} words, so every group fits on screen.`)
  }
  return words
}

export function buildTrace(words) {
  const frames = []
  const groups = new Map() // key -> words, in creation order
  const keys = words.map(() => null) // key of each word once it has been processed

  const snapshotGroups = () => [...groups].map(([key, members], color) => ({ key, words: [...members], color }))
  const push = fields => frames.push({ ...fields, groups: snapshotGroups(), keys: [...keys] })

  push({ phase: 'init', activeLine: 2, index: -1, word: null, key: null, why: `The map starts with 0 keys, so no word has a group yet. The ${words.length} input word(s) will each look up one key.`, compare: null, message: 'Start with an empty map from key to group.' })

  words.forEach((word, index) => {
    push({ phase: 'pick', activeLine: 3, index, word, key: null, why: `Word ${index} is "${word}". Earlier words (${index}) are already placed in groups, so this one is next in input order.`, compare: null, message: `Take word ${index}, "${word}".` })

    const key = [...word].sort().join('')
    keys[index] = key
    push({ phase: 'sort', activeLine: 4, index, word, key, why: `Sorting the letters of "${word}" gives "${key}". Any anagram of "${word}" sorts to this same key.`, compare: null, message: `Sort the letters of "${word}" to get the key "${key}".` })

    const existing = groups.get(key)?.length ?? 0
    const compare = { left: { label: 'Words already under this key', value: existing }, right: { label: 'Words needed for a group', value: 1 }, op: existing >= 1 ? '>=' : '<', verdict: existing >= 1 ? 'A group exists, so the word joins it.' : 'No group yet, so a new one is created.' }
    if (groups.has(key)) {
      push({ phase: 'existing', activeLine: 5, index, word, key, why: `The key "${key}" is already in the map with ${existing} word(s), so "${word}" is an anagram of them.`, compare, message: `Key "${key}" is already in the map, so "${word}" joins that group.` })
    } else {
      groups.set(key, [])
      push({ phase: 'new_group', activeLine: 6, index, word, key, why: `The key "${key}" is not in the map, so no earlier word is an anagram of "${word}". It starts a new group.`, compare, message: `Key "${key}" is not in the map, so create an empty group.` })
    }

    groups.get(key).push(word)
    push({ phase: 'append', activeLine: 7, index, word, key, why: `"${word}" goes under "${key}", where the group now holds ${groups.get(key).length} word(s).`, compare: null, message: `Append "${word}" to the group for "${key}".` })
  })

  push({ phase: 'done', activeLine: 8, index: -1, word: null, key: null, why: `All ${words.length} word(s) are placed in ${groups.size} group(s), so every anagram set is complete.`, compare: null, message: `Done. ${groups.size} group(s) found.` })
  return { input: words, result: [...groups.values()].map(members => [...members]), frames }
}

export const code = [
  'FUNCTION groupAnagrams(strs)',
  '  groups ← empty map from key to list of words',
  '  FOR EACH word IN strs',
  '    key ← letters of word, sorted',
  '    IF key is not in groups THEN',
  '      groups[key] ← empty list',
  '    APPEND word TO groups[key]',
  '  RETURN the lists stored in groups',
]

export const python = `def group_anagrams(strs):
    groups = {}
    for word in strs:
        key = ''.join(sorted(word))
        if key not in groups:
            groups[key] = []
        groups[key].append(word)
    return list(groups.values())`

// Pseudocode line -> Python line. The two versions have the same shape, so each line maps to itself.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6, 7: 7, 8: 8 }
