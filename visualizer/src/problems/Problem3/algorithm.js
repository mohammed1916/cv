// Sliding window: right moves across the string; left jumps past a repeated character inside the window.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty map of last positions, left = 0 and max_len = 0.' },
  { id: 'check_right', label: 'Read character', description: 'The right pointer reads the next character.' },
  { id: 'check_collision', label: 'Check collision', description: 'The character collides only if it was last seen at or after the left pointer.' },
  { id: 'move_left', label: 'Move left', description: 'Move left just past the previous occurrence, so the window has no repeat.' },
  { id: 'update_map', label: 'Record position', description: 'Store the current position of the character.' },
  { id: 'update_max', label: 'New best', description: 'The window is longer than the best so far, so max_len grows.' },
  { id: 'skip_max', label: 'Keep best', description: 'The window is not longer than the best so far.' },
  { id: 'done', label: 'Complete', description: 'Return the length of the longest window.' },
]

// Visual limit: the character row draws at most 40 characters. The solver accepts any length.
export const VISUAL_MAX_LENGTH = 40

export function parseInput(text) {
  const s = String(text ?? '')
  if (s.length > VISUAL_MAX_LENGTH) throw new Error(`Visual limit: at most ${VISUAL_MAX_LENGTH} characters are drawn. Shorten the string to keep the row readable.`)
  return s
}

const L = { init: 2, check: 4, collision: 5, move: 6, record: 7, best: 8, done: 9 }

export function buildTrace(s) {
  const frames = []
  const charMap = new Map()
  let left = 0
  let maxLen = 0
  const snap = (fields) => ({ left, maxLen, charMap: [...charMap], right: null, currChar: null, collision: false, windowLen: null, ...fields })

  if (s.length === 0) {
    frames.push({ phase: 'done', activeLine: L.done, why: 'An empty string has no characters, so no window can exist.', compare: null, snapshot: snap({}), message: 'Empty string. Return 0.' })
    return { input: s, result: 0, frames }
  }

  frames.push({ phase: 'init', activeLine: L.init, why: 'The window starts empty, so the map, left pointer and best length need known starting values.', compare: null, snapshot: snap({}), message: 'Initialize char_map, left = 0, and max_len = 0.' })

  for (let right = 0; right < s.length; right++) {
    const ch = s[right]
    frames.push({ phase: 'check_right', activeLine: L.check, why: `right = ${right} reads '${ch}', the next character that extends the window.`, compare: null, snapshot: snap({ right, currChar: ch }), message: `right = ${right}, character is '${ch}'.` })

    const collision = charMap.has(ch) && charMap.get(ch) >= left
    frames.push({
      phase: 'check_collision', activeLine: L.collision,
      why: charMap.has(ch)
        ? `'${ch}' was last at index ${charMap.get(ch)}; ${charMap.get(ch) >= left ? `that is at or after left (${left}), so it is inside the window` : `that is before left (${left}), so it is outside the window`}.`
        : `'${ch}' has not been seen before, so it cannot repeat inside the window.`,
      compare: charMap.has(ch) ? { left: { label: `Last index of '${ch}'`, value: charMap.get(ch) }, right: { label: 'Left pointer', value: left }, op: charMap.get(ch) >= left ? '>=' : '<', verdict: charMap.get(ch) >= left ? 'At or after left, so it collides.' : 'Before left, so it is outside the window.' } : null,
      snapshot: snap({ right, currChar: ch, collision }),
      message: collision
        ? `Collision! '${ch}' was last seen at index ${charMap.get(ch)}, which is at or after left (${left}).`
        : `No collision for '${ch}' inside the current window (left = ${left}).`,
    })

    if (collision) {
      left = charMap.get(ch) + 1
      frames.push({ phase: 'move_left', activeLine: L.move, why: `left moves past the earlier '${ch}' at index ${charMap.get(ch)}, so the window no longer contains that repeat.`, compare: null, snapshot: snap({ right, currChar: ch, collision }), message: `Move left to index ${left}, just past the earlier '${ch}'.` })
    }

    charMap.set(ch, right)
    frames.push({ phase: 'update_map', activeLine: L.record, why: `'${ch}' is recorded at index ${right}, so a later repeat of it can find this position.`, compare: null, snapshot: snap({ right, currChar: ch, collision }), message: `Record '${ch}' at index ${right}.` })

    const windowLen = right - left + 1
    if (windowLen > maxLen) {
      const prevMax = maxLen
      maxLen = windowLen
      frames.push({ phase: 'update_max', activeLine: L.best, why: `The window from ${left} to ${right} has length ${windowLen}, which beats the previous best ${prevMax}.`, compare: { left: { label: 'Window length', value: windowLen }, right: { label: 'Previous max_len', value: prevMax }, op: '>', verdict: 'Longer, so max_len grows.' }, snapshot: snap({ right, currChar: ch, collision, windowLen }), message: `New max_len: ${right} − ${left} + 1 = ${windowLen}.` })
    } else {
      frames.push({ phase: 'skip_max', activeLine: L.best, why: `The window from ${left} to ${right} has length ${windowLen}, which does not beat the best ${maxLen}.`, compare: { left: { label: 'Window length', value: windowLen }, right: { label: 'max_len', value: maxLen }, op: '<=', verdict: 'Not longer, so max_len stays.' }, snapshot: snap({ right, currChar: ch, collision, windowLen }), message: `Window length ${windowLen} is not longer than max_len (${maxLen}).` })
    }
  }

  frames.push({ phase: 'done', activeLine: L.done, why: `All ${s.length} characters are read, so the longest window length ${maxLen} is final.`, compare: null, snapshot: snap({}), message: `End of string. The longest window without a repeat has length ${maxLen}.` })
  return { input: s, result: maxLen, frames }
}

export const code = [
  'FUNCTION length_of_longest_substring(s)',   // 1
  '  char_map ← empty map',                    // 2
  '  left ← 0; max_len ← 0',                   // 3
  '  FOR right ← 0 TO length(s) − 1',          // 4
  '    IF s[right] is in char_map AND char_map[s[right]] ≥ left THEN', // 5
  '      left ← char_map[s[right]] + 1',       // 6
  '    char_map[s[right]] ← right',            // 7
  '    max_len ← max(max_len, right − left + 1)', // 8
  '  RETURN max_len',                          // 9
]

export const python = `def length_of_longest_substring(s):
    char_map = {}
    left = 0
    max_len = 0
    for right, ch in enumerate(s):
        if ch in char_map and char_map[ch] >= left:
            left = char_map[ch] + 1
        char_map[ch] = right
        max_len = max(max_len, right - left + 1)
    return max_len`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 8, 8: 9, 9: 10 }
