// Backtracking over the text: each pattern letter takes a non-empty piece of text, and the
// letter-to-piece mapping must stay one-to-one in both directions.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start at the first pattern letter and the first text position with an empty mapping.' },
  { id: 'check', label: 'End check', description: 'All letters are placed; the text must also be used up exactly.' },
  { id: 'reuse', label: 'Known letter', description: 'The letter already has a piece, so the text must continue with that piece.' },
  { id: 'skip', label: 'Used piece', description: 'This piece already belongs to another letter, so it cannot be used again.' },
  { id: 'assign', label: 'Try piece', description: 'Give the letter this piece of text and recurse on the next letter.' },
  { id: 'backtrack', label: 'Undo', description: 'The recursion failed, so remove the letter’s piece and try a longer one.' },
  { id: 'fail', label: 'Dead end', description: 'No choice works from this state.' },
  { id: 'done', label: 'Complete', description: 'Return whether some one-to-one mapping matches the whole text.' },
]

// Constraints used for presets (not checked against the local statement; see the report):
// 1 <= pattern.length <= 20 and 1 <= text.length <= 20, lowercase letters only.
export function parseInput(text) {
  const trimmed = String(text ?? '').trim()
  const parts = trimmed.split(/\s+/)
  if (parts.length !== 2) throw new Error('Enter the pattern, a space, then the text.')
  const [pattern, target] = parts
  if (!/^[a-z]{1,20}$/.test(pattern)) throw new Error('The pattern must be 1 to 20 lowercase letters.')
  if (!/^[a-z]{1,20}$/.test(target)) throw new Error('The text must be 1 to 20 lowercase letters.')
  return { pattern, text: target }
}

export function buildTrace({ pattern, text }) {
  const frames = []
  const mapping = new Map()
  const used = new Set()
  const snapshot = () => ({ mapping: Object.fromEntries(mapping), used: [...used].sort() })
  const push = fields => frames.push({ pattern, text, ...snapshot(), i: null, j: null, letter: null, candidate: null, result: null, ...fields })

  function search(i, j) {
    if (i === pattern.length) {
      const ok = j === text.length
      push({ phase: 'check', i, j, activeLine: 4, result: ok,
        why: ok
          ? `The search stops here because every letter has a piece, and those pieces end at position ${j}, which is the end of “${text}”. The answer is yes.`
          : `The search stops here because every letter has a piece, but they end at position ${j} and “${text}” has ${text.length} characters. ${text.length - j} character(s) are left over, so the answer is no.`,
        compare: { left: { label: 'Characters used', value: j }, right: { label: 'Text length', value: text.length }, op: ok ? '=' : '≠', verdict: ok ? 'The text is used up exactly.' : 'Some text is left over.' },
        message: ok ? 'Every letter is placed and the text is used up.' : `Letters are placed, but ${text.length - j} character(s) remain.` })
      return ok
    }
    const letter = pattern[i]
    if (mapping.has(letter)) {
      const piece = mapping.get(letter)
      const here = text.slice(j, j + piece.length) || '(end of text)'
      const matches = text.startsWith(piece, j)
      push({ phase: 'reuse', i, j, letter, candidate: piece, activeLine: 7,
        why: `${letter} already means “${piece}”, so the text at position ${j} must read “${piece}” too. The text there reads “${here}”.`,
        compare: { left: { label: `Text at ${j}`, value: here }, right: { label: `${letter} means`, value: piece }, op: matches ? '=' : '≠', verdict: matches ? 'They match, so the search moves on.' : 'They differ, so this branch fails.' },
        message: `${letter} already means “${piece}”.` })
      if (matches) return search(i + 1, j + piece.length)
      push({ phase: 'fail', i, j, letter, candidate: piece, activeLine: 9, result: false,
        why: `The search stops here because ${letter} is fixed to “${piece}”, but the text at ${j} reads “${here}”. No other choice exists for ${letter}, so this branch returns false.`,
        compare: { left: { label: `Text at ${j}`, value: here }, right: { label: `${letter} means`, value: piece }, op: '≠', verdict: 'Nothing else can change this, so the branch fails.' },
        message: `The text at ${j} does not start with “${piece}”.` })
      return false
    }
    for (let end = j + 1; end <= text.length; end += 1) {
      const piece = text.slice(j, end)
      if (used.has(piece)) {
        push({ phase: 'skip', i, j, letter, candidate: piece, activeLine: 12,
          why: `“${piece}” is already the piece of another letter, and each piece can serve only one letter. So ${letter} cannot take it, and the loop moves on to a longer piece.`,
          message: `“${piece}” already belongs to another letter.` })
        continue
      }
      mapping.set(letter, piece)
      used.add(piece)
      push({ phase: 'assign', i, j, letter, candidate: piece, activeLine: 13,
        why: `${letter} is not placed yet, so we give it the piece “${piece}”, the text from ${j} to ${end}. The piece is now used, so no other letter can take it. Next we place letter ${i + 1} of ${pattern.length} from position ${end}.`,
        message: `Try ${letter} → “${piece}”.` })
      if (search(i + 1, end)) return true
      mapping.delete(letter)
      used.delete(piece)
      push({ phase: 'backtrack', i, j, letter, candidate: piece, activeLine: 15,
        why: `The rest of the text could not be matched with ${letter} → “${piece}”. We remove that choice and free “${piece}”, and the loop tries the next, longer piece for ${letter}.`,
        message: `Undo ${letter} → “${piece}”.` })
    }
    push({ phase: 'fail', i, j, letter, activeLine: 16, result: false,
      why: `The loop stops here because every piece that starts at ${j} has been tried for ${letter}, and none leads to a full match. So this call returns false, and its caller must undo its own choice.`,
      message: `No piece works for ${letter} at position ${j}.` })
    return false
  }

  push({ phase: 'init', i: 0, j: 0, activeLine: 2,
    why: `We do this step and repeat it until every letter of “${pattern}” has a piece, or until no piece works. We start with an empty mapping, at the first letter and character 0 of “${text}”.`,
    message: `Match “${pattern}” against “${text}” with an empty mapping.` })
  const answer = search(0, 0)
  push({ phase: 'done', i: 0, j: 0, activeLine: 2, result: answer,
    why: `The search stops here because the first call has returned. ${answer ? `Some one-to-one mapping matches all of “${text}”.` : `No one-to-one mapping matches “${text}”.`}`,
    message: answer ? 'A one-to-one mapping matches the whole text.' : 'No one-to-one mapping matches.' })
  return { input: { pattern, text }, result: answer, frames }
}

export const code = [
  'FUNCTION wordPatternMatch(pattern, s)',
  '  RETURN search(0, 0)',
  'FUNCTION search(i, j)',
  '  IF i = length(pattern) THEN RETURN j = length(s)',
  '  c ← pattern[i]',
  '  IF c IS MAPPED THEN',
  '    p ← map[c]',
  '    IF s has p at position j THEN RETURN search(i + 1, j + length(p))',
  '    RETURN false',
  '  FOR end ← j + 1 TO length(s)',
  '    w ← s[j..end)',
  '    IF w IS USED THEN CONTINUE',
  '    map[c] ← w, mark w USED',
  '    IF search(i + 1, end) THEN RETURN true',
  '    unmap c, unmark w',
  '  RETURN false',
]

export const python = `def word_pattern_match(pattern, s):
    mapping, used = {}, set()
    def search(i, j):
        if i == len(pattern):
            return j == len(s)
        c = pattern[i]
        if c in mapping:
            p = mapping[c]
            if s.startswith(p, j):
                return search(i + 1, j + len(p))
            return False
        for end in range(j + 1, len(s) + 1):
            w = s[j:end]
            if w in used:
                continue
            mapping[c] = w
            used.add(w)
            if search(i + 1, end):
                return True
            del mapping[c]
            used.remove(w)
        return False
    return search(0, 0)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 23, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 9, 9: 11, 10: 12, 11: 13, 12: 14, 13: 16, 14: 18, 15: 20, 16: 22 }
