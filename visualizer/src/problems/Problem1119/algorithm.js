export const phases = [
  { id: 'start', label: 'Start', description: 'Begin with an empty output string.' },
  { id: 'inspect', label: 'Check letter', description: 'Decide whether this letter is a vowel.' },
  { id: 'update', label: 'Keep letter', description: 'A letter that is not a vowel is appended to the output.' },
  { id: 'done', label: 'Answer', description: 'The output holds every kept letter in its original order.' },
]

const VOWELS = 'aeiou'

export function parseInput(text) {
  const data = JSON.parse(text)
  if (!data || typeof data !== 'object' || typeof data.s !== 'string') throw new Error('Use an object with a string s, for example {"s":"sketching"}.')
  if (data.s.length < 1 || data.s.length > 60) throw new Error('s must have 1 to 60 characters.')
  if (!/^[a-z]+$/.test(data.s)) throw new Error('s may contain only lowercase letters a to z.')
  return { s: data.s }
}

// Each line of JavaScript is paired with the Python line on the same row.
const LINES = [
  ['function removeVowels(s) {', 'def remove_vowels(s):'],
  ["  let output = ''", '    output = []'],
  ['  for (const ch of s) {', '    for ch in s:'],
  ["    if (!'aeiou'.includes(ch)) {", "        if ch not in 'aeiou':"],
  ['      output += ch', '            output.append(ch)'],
  ['    }', ''],
  ['  }', ''],
  ["  return output", "    return ''.join(output)"],
  ['}', ''],
]
export const code = LINES.map(([js], index) => ({ line: index + 1, text: js }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1
export const python = LINES.map(([, py]) => py).join('\n')
const P = s => python.split('\n').findIndex(l => l.includes(s)) + 1

export function buildTrace(input) {
  const { s } = input
  const frames = []
  let output = ''
  const frame = (phase, activeLine, pythonLine, message, snapshot, why, compare = null) => frames.push({ phase, activeLine, pythonLine, message, snapshot, why, compare })
  frame('start', L("let output = ''"), P('output = []'), 'Start with an empty output. Each letter is looked at once, from left to right.', { index: -1, ch: '', kept: null, output, source: s },
    `We look at each letter of "${s}" once, from left to right, and repeat until the last letter. A letter is kept unless it is a vowel, so the output starts empty.`)
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    const kept = !VOWELS.includes(ch)
    frame('inspect', L("if (!'aeiou'.includes(ch))"), P("if ch not in 'aeiou'"), kept ? `${ch} is not a vowel, so it survives.` : `${ch} is a vowel, so it is skipped.`, { index: i, ch, kept, output, source: s },
      `Letter ${i + 1} of ${s.length} is "${ch}". Checking it against the vowels decides whether it is kept, and ${kept ? "it is not a vowel, so it is kept" : "it is a vowel, so it is skipped and the output does not change"}.`,
      { left: { label: "Letter", value: ch }, right: { label: "Vowels", value: "aeiou" }, op: kept ? "not in" : "in", verdict: kept ? "Not a vowel, so it survives." : "A vowel, so it is skipped." })
    if (kept) {
      output += ch
      frame('update', L('output += ch'), P('output.append(ch)'), `Append ${ch}. Output is now ${output}.`, { index: i, ch, kept, output, source: s },
        `"${ch}" joins the output at the end, so the output now reads "${output}". The loop moves on to the next letter.`)
    }
  }
  frame('done', L('return output'), P("return ''.join(output)"), output ? `The output is ${output}.` : 'Every letter was a vowel, so the output is empty.', { index: s.length, ch: '', kept: null, output, source: s },
    `The loop stops here because every letter of "${s}" has been checked. The kept letters, in their original order, form "${output}".`)
  return { input, result: output, frames }
}
