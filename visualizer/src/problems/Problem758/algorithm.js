export function parseInput(text) {
  const spec = JSON.parse(text)
  if (!Array.isArray(spec.words) || spec.words.length < 1 || spec.words.length > 10 || spec.words.some(w => typeof w !== 'string' || !/^[a-z]{1,10}$/.test(w))) {
    throw new Error('Use 1 to 10 words of 1 to 10 lowercase letters.')
  }
  if (typeof spec.s !== 'string' || !/^[a-z]{1,50}$/.test(spec.s)) throw new Error('s is 1 to 50 lowercase letters.')
  return spec
}

// Wrap each run of bold letters once, so overlapping and adjacent occurrences share one tag pair.
function render(s, bold) {
  let out = ''
  for (let i = 0; i < s.length; i++) {
    if (bold[i] && (i === 0 || !bold[i - 1])) out += '<b>'
    out += s[i]
    if (bold[i] && (i === s.length - 1 || !bold[i + 1])) out += '</b>'
  }
  return out
}

export function buildTrace(spec) {
  const { s, words } = spec
  const bold = Array(s.length).fill(false)
  const frames = [{ phase: 'start', activeLine: L('const bold = Array(s.length)'), pythonLine: 2, at: null, word: null, bold: [...bold], result: null, compare: null, why: 'We do this step and repeat it until every word has been checked at every start index of s. Before any check, no letter is bold, so every flag starts as false.', message: 'Find every occurrence of every word and bold its letters.' }]
  for (const word of words) {
    for (let i = 0; i + word.length <= s.length; i++) {
      if (!s.startsWith(word, i)) continue
      for (let k = i; k < i + word.length; k++) bold[k] = true
      frames.push({ phase: 'match', activeLine: L('mark letter k'), pythonLine: 7, at: i, word, bold: [...bold], result: null, why: `Checking index ${i} of s, the slice of length ${word.length} is compared with "${word}". They are equal, so letters ${i} to ${i + word.length - 1} are flagged bold.`, compare: { left: { label: 's from index ' + i, value: s.slice(i, i + word.length) }, right: { label: 'word', value: word }, op: '=', verdict: 'Equal, so this occurrence is bold.' }, message: `"${word}" occurs at index ${i}: its letters become bold.` })
    }
  }
  const result = render(s, bold)
  frames.push({ phase: 'done', activeLine: L('return out'), pythonLine: 15, at: null, word: null, bold: [...bold], result, compare: null, why: `The loops stop here because every word has been checked at every start index. The bold flags are now read left to right, and each run of bold letters gets one tag pair. Result: ${result}`, message: `Result: ${result}` })
  return { input: spec, s, result, bold, frames }
}

export const code = `function addBoldTag(words, s) {
  const bold = Array(s.length).fill(false) // bold = list of False, one per letter
  for (const word of words) {
    for (let i = 0; i + word.length <= s.length; i++) {
      if (!s.startsWith(word, i)) continue
      for (let k = i; k < i + word.length; k++) bold[k] = true // mark letter k of s as bold
    }
  }
  let out = ''
  for (let i = 0; i < s.length; i++) {
    if (bold[i] && (i === 0 || !bold[i - 1])) out += '<b>'
    out += s[i]
    if (bold[i] && (i === s.length - 1 || !bold[i + 1])) out += '</b>'
  }
  return out // return out
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def add_bold_tag(words, s):
    bold = [False] * len(s)
    for word in words:
        for i in range(len(s) - len(word) + 1):
            if s.startswith(word, i):
                for k in range(i, i + len(word)):
                    bold[k] = True
    out = ''
    for i, ch in enumerate(s):
        if bold[i] and (i == 0 or not bold[i - 1]):
            out += '<b>'
        out += ch
        if bold[i] and (i == len(s) - 1 or not bold[i + 1]):
            out += '</b>'
    return out`
