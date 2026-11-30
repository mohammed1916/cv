// Greedy packing: add words to the current line while they fit with one space between
// neighbours, then spread the spare spaces across the gaps. The last line is left-justified.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty line buffer and no finished lines.' },
  { id: 'pack_word', label: 'Pack word', description: 'The word fits, so add it to the buffer with its length.' },
  { id: 'close_line', label: 'Check fit', description: 'The next word would overflow (or the buffer was just emptied), so the line closes first.' },
  { id: 'justify', label: 'Justify line', description: 'Spread the spare spaces across the gaps; the extra spaces go to the leftmost gaps. A single word or the last line is left-justified.' },
  { id: 'done', label: 'Done', description: 'Every word has been placed; the finished lines are returned.' },
]

// Official constraints: 1 <= words.length <= 300, 1 <= words[i].length <= 20, words contain no
// spaces, 1 <= maxWidth <= 100, and every word fits within maxWidth.
export function parseInput(text) {
  let spec
  try {
    spec = JSON.parse(String(text ?? '').trim())
  } catch {
    throw new Error('Enter a JSON object with "words" and "maxWidth", for example {"words":["a","b"],"maxWidth":3}.')
  }
  if (!spec || typeof spec !== 'object' || !Array.isArray(spec.words)) throw new Error('The input needs a "words" array.')
  const { words, maxWidth } = spec
  if (words.length < 1 || words.length > 300) throw new Error('The words array must have between 1 and 300 entries.')
  if (!Number.isInteger(maxWidth) || maxWidth < 1 || maxWidth > 100) throw new Error('maxWidth must be an integer from 1 to 100.')
  for (const word of words) {
    if (typeof word !== 'string' || word.length < 1 || word.length > 20) throw new Error('Each word must have 1 to 20 characters.')
    if (/\s/.test(word)) throw new Error('Words must not contain spaces.')
    if (word.length > maxWidth) throw new Error(`The word "${word}" is wider than maxWidth ${maxWidth}.`)
  }
  return { words: [...words], maxWidth }
}

// Justify one line. Returns the text and the gap sizes (empty for a left-justified line).
function justifyLine(cur, curLen, maxWidth, last) {
  if (last || cur.length === 1) {
    const text = cur.join(' ')
    return { text: text.padEnd(maxWidth, ' '), gaps: [], trailing: maxWidth - text.length }
  }
  const slots = cur.length - 1
  const spaces = maxWidth - curLen
  const base = Math.floor(spaces / slots)
  const extra = spaces % slots
  const gaps = Array.from({ length: slots }, (_, k) => base + (k < extra ? 1 : 0))
  let text = ''
  cur.forEach((word, k) => {
    text += word
    if (k < slots) text += ' '.repeat(gaps[k])
  })
  return { text, gaps, trailing: 0 }
}

export function buildTrace({ words, maxWidth }) {
  const frames = []
  let cur = []
  let curLen = 0
  let placed = 0 // words already on finished lines; the buffer holds the next cur.length words
  const lines = []
  const push = fields => frames.push({
    index: -1, placed, cur: [...cur], curLen, lines: [...lines], trying: null, projected: null, overflow: false,
    produced: null, gaps: [], trailing: 0, last: false, done: false, why: '', compare: null, ...fields,
  })

  push({ phase: 'init', activeLine: 2, why: `Every line must be exactly ${maxWidth} characters, so the buffer starts empty and the width budget is ${maxWidth}.`, message: `Start with an empty line buffer; maxWidth = ${maxWidth}.` })

  for (let i = 0; i < words.length; i++) {
    const w = words[i]
    const projected = cur.length > 0 ? curLen + cur.length + w.length : w.length
    const overflow = cur.length > 0 && projected > maxWidth
    push({ phase: 'close_line', activeLine: 4, index: i, trying: w, projected, overflow,
      why: cur.length > 0
        ? `Adding "${w}" makes the line ${curLen} letters + ${cur.length} space(s) + ${w.length} letters = ${projected}, which is compared with ${maxWidth}.`
        : `The buffer is empty, so "${w}" alone makes a line ${w.length} wide, compared with ${maxWidth}.`,
      compare: { left: { label: 'Line width', value: projected }, right: { label: 'Max width', value: maxWidth }, op: overflow ? '>' : '<=', verdict: overflow ? 'Too wide, so the line closes first.' : 'Fits, so the word joins the line.' },
      message: overflow
        ? `"${w}" would make the line ${projected} wide, above ${maxWidth}. Close the line first.`
        : `"${w}" fits: ${projected} is within ${maxWidth}.` })

    if (overflow) {
      const { text, gaps } = justifyLine(cur, curLen, maxWidth, false)
      push({ phase: 'justify', activeLine: cur.length === 1 ? 11 : 14, index: i, trying: w, projected, overflow,
        produced: text, gaps, why: cur.length === 1
          ? `"${cur[0]}" is alone on this line, so it has no gaps and is left-justified.`
          : `${maxWidth} - ${curLen} letters = ${maxWidth - curLen} spare spaces over ${cur.length - 1} gap(s): each gap gets ${Math.floor((maxWidth - curLen) / (cur.length - 1))}, and the first ${(maxWidth - curLen) % (cur.length - 1)} get one more.`,
        message: `Justify "${cur.join(' ')}" to ${maxWidth} characters.` })
      lines.push(text)
      push({ phase: 'justify', activeLine: 5, index: i, trying: w, projected, overflow,
        produced: text, gaps, why: `The justified line "${text}" is ${text.length} characters, so it is stored as line ${lines.length}.`, message: `Append the justified line: "${text}".` })
      placed += cur.length
      cur = []
      curLen = 0
      push({ phase: 'close_line', activeLine: 6, index: i, trying: w, projected, overflow,
        why: `The buffer is emptied, so "${w}" starts line ${lines.length + 1} with ${w.length} letters.`, message: 'Buffer cleared for the next line.' })
    }

    cur.push(w)
    curLen += w.length
    push({ phase: 'pack_word', activeLine: 7, index: i, why: `"${w}" joins the buffer, which now holds ${cur.length} word(s) and ${curLen} letters for the next fit check.`, message: `Add "${w}" to the buffer: ${cur.length} word(s), ${curLen} letters.` })
  }

  const last = justifyLine(cur, curLen, maxWidth, true)
  push({ phase: 'justify', activeLine: 11, index: words.length, last: true, produced: last.text,
    trailing: last.trailing, why: `The last line "${cur.join(' ')}" is left-justified, so its ${last.trailing} missing character(s) are padded on the right instead of spread into gaps.`, message: `Last line: left-justify "${cur.join(' ')}" and pad the right.` })
  lines.push(last.text)
  push({ phase: 'justify', activeLine: 8, index: words.length, last: true, produced: last.text,
    trailing: last.trailing, why: `The last line is ${last.text.length} characters, so it is stored as line ${lines.length}.`, message: `Append the last line.` })
  push({ phase: 'done', activeLine: 9, index: words.length, done: true, placed: words.length, cur: [], curLen: 0, lines: [...lines],
    why: `All ${words.length} words are now on ${lines.length} line(s), each ${maxWidth} characters wide.`,
    message: `Done: ${lines.length} line(s), each ${maxWidth} characters wide.` })
  return { input: { words, maxWidth }, result: [...lines], frames }
}

export const code = [
  'FUNCTION fullJustify(words, maxWidth)',
  '  lines ← empty; cur ← empty; curLen ← 0',
  '  FOR EACH w IN words',
  '    IF cur is not empty AND curLen + len(cur) + len(w) > maxWidth THEN',
  '      APPEND justify(cur, curLen, maxWidth, FALSE) TO lines',
  '      cur ← empty; curLen ← 0',
  '    APPEND w TO cur; curLen ← curLen + len(w)',
  '  APPEND justify(cur, curLen, maxWidth, TRUE) TO lines',
  '  RETURN lines',
  'FUNCTION justify(cur, curLen, maxWidth, last)',
  '  IF last OR len(cur) = 1 THEN RETURN words joined by one space, padded right',
  '  slots ← len(cur) - 1; spaces ← maxWidth - curLen',
  '  base ← spaces div slots; extra ← spaces mod slots',
  '  RETURN words with base spaces per gap, plus one more in the first extra gaps',
]

export const python = `def full_justify(words, max_width):
    lines = []
    cur = []
    cur_len = 0
    for w in words:
        if cur and cur_len + len(cur) + len(w) > max_width:
            lines.append(justify(cur, cur_len, max_width, False))
            cur = []
            cur_len = 0
        cur.append(w)
        cur_len += len(w)
    lines.append(justify(cur, cur_len, max_width, True))
    return lines

def justify(cur, cur_len, max_width, last):
    if last or len(cur) == 1:
        return ' '.join(cur).ljust(max_width)
    slots = len(cur) - 1
    spaces = max_width - cur_len
    base, extra = divmod(spaces, slots)
    out = []
    for k, word in enumerate(cur):
        out.append(word)
        if k < slots:
            out.append(' ' * (base + (1 if k < extra else 0)))
    return ''.join(out)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 7, 6: 8, 7: 10, 8: 12, 9: 13, 10: 15, 11: 16, 12: 18, 13: 20, 14: 26 }
