export const R2I_PATTERNS = ['init', 'loop', 'check', 'subtract', 'add']

// Map which code line corresponds to which pattern
export const LINE_PATTERN_MAP = {
  6: 'init',    // res = 0
  7: 'loop',    // for i in range(len(s)):
  8: 'loop',    // curr_val = val_map[s[i]]
  9: 'loop',    // next_val = val_map[s[i+1]] if i+1 < len(s) else 0
  10: 'check',  // if curr_val < next_val:
  11: 'subtract', // res -= curr_val  # Subtractive case
  13: 'add',    // res += curr_val
  14: 'loop',   // return res
}

export const SOLUTION_CODE = [
  { line: 1, text: 'def romanToInt(s: str) -> int:' },
  { line: 2, text: '    val_map = {' },
  { line: 3, text: '        "I": 1, "V": 5, "X": 10, "L": 50,' },
  { line: 4, text: '        "C": 100, "D": 500, "M": 1000' },
  { line: 5, text: '    }' },
  { line: 6, text: '    res = 0' },
  { line: 7, text: '    for i in range(len(s)):' },
  { line: 8, text: '        curr_val = val_map[s[i]]' },
  { line: 9, text: '        next_val = val_map[s[i+1]] if i+1 < len(s) else 0' },
  { line: 10, text: '        if curr_val < next_val:' },
  { line: 11, text: '            res -= curr_val  # Subtractive case (IV, IX, etc)' },
  { line: 12, text: '        else:' },
  { line: 13, text: '            res += curr_val' },
  { line: 14, text: '    return res' },
]

export const VAL_MAP = {
  'I': 1,
  'V': 5,
  'X': 10,
  'L': 50,
  'C': 100,
  'D': 500,
  'M': 1000,
}

export function generateSteps(s) {
  const steps = []

  if (!s || s.length === 0) {
    steps.push({
      activeLine: 6,
      res: 0,
      index: 0,
      currChar: '',
      currVal: 0,
      nextVal: 0,
      operation: 'none',
      message: 'Empty string. Return 0.',
    })
    return steps
  }

  // Initialize
  steps.push({
    activeLine: 6,
    res: 0,
    index: -1,
    currChar: '',
    currVal: 0,
    nextVal: 0,
    operation: 'none',
    message: 'Initialize res = 0. Start loop.',
  })

  let res = 0
  for (let i = 0; i < s.length; i++) {
    const currChar = s[i]
    const currVal = VAL_MAP[currChar]
    const nextVal = i + 1 < s.length ? VAL_MAP[s[i + 1]] : 0

    // Current value step
    steps.push({
      activeLine: 8,
      res,
      index: i,
      currChar,
      currVal,
      nextVal,
      operation: 'none',
      message: `i=${i}: Current char='${currChar}', value=${currVal}`,
    })

    // Check next value
    steps.push({
      activeLine: 9,
      res,
      index: i,
      currChar,
      currVal,
      nextVal,
      operation: 'none',
      message: `i=${i}: Next char='${nextVal > 0 ? s[i + 1] : 'none'}', value=${nextVal}`,
    })

    // Check if subtractive
    let newRes
    if (currVal < nextVal) {
      steps.push({
        activeLine: 10,
        res,
        index: i,
        currChar,
        currVal,
        nextVal,
        operation: 'check',
        message: `i=${i}: ${currVal} < ${nextVal}? YES (subtractive case)`,
      })

      newRes = res - currVal
      steps.push({
        activeLine: 11,
        res: newRes,
        index: i,
        currChar,
        currVal,
        nextVal,
        operation: 'subtract',
        message: `i=${i}: Subtract ${currVal}. res = ${res} - ${currVal} = ${newRes}`,
      })
    } else {
      steps.push({
        activeLine: 10,
        res,
        index: i,
        currChar,
        currVal,
        nextVal,
        operation: 'check',
        message: `i=${i}: ${currVal} < ${nextVal}? NO (normal case)`,
      })

      newRes = res + currVal
      steps.push({
        activeLine: 13,
        res: newRes,
        index: i,
        currChar,
        currVal,
        nextVal,
        operation: 'add',
        message: `i=${i}: Add ${currVal}. res = ${res} + ${currVal} = ${newRes}`,
      })
    }

    res = newRes
  }

  // Final step
  steps.push({
    activeLine: 14,
    res,
    index: s.length,
    currChar: '',
    currVal: 0,
    nextVal: 0,
    operation: 'done',
    message: `Loop complete. Return res = ${res}`,
  })

  return steps
}




// ---- Roman to Integer (statement-sourced; see scratch statements/13.md) ----
const CANONICAL = /^M{0,3}(CM|CD|D?C{0,3})(XC|XL|L?X{0,3})(IX|IV|V?I{0,3})$/

export function parseInput(text) {
  let s = text
  if (s && typeof s === 'object' && !Array.isArray(s)) s = s.s ?? s.value
  if (typeof s !== 'string') throw new Error('Enter a Roman numeral string, for example MCMXCIV.')
  s = s.trim().replace(/^"(.*)"$/, '$1').toUpperCase()
  if (s.length < 1 || s.length > 15) throw new Error('Use a Roman numeral string of 1 to 15 characters.')
  if (!CANONICAL.test(s)) throw new Error('Use a valid Roman numeral from 1 to 3999 (letters I V X L C D M).')
  return s
}

// generateSteps owns the scan (value, next value, operation). Each frame gets a phase, a pseudocode line and the signed terms so far.
export function buildTrace(s) {
  const lineFor = {
    6: L('set total to 0'),
    8: L('value is the value of the symbol at i'),
    9: L('next is the value of the symbol at i + 1'),
    10: L('if value is less than next then'),
    11: L('subtract value from total'),
    13: L('add value to total'),
    14: L('return total'),
  }
  const phaseFor = { 6: 'init', 8: 'value', 9: 'next', 10: 'check', 11: 'subtract', 13: 'add', 14: 'done' }
  // One sentence per step, built from that step's own index, symbols, values and decision.
  const whyFor = (step, phase) => {
    const { index, currChar, currVal, nextVal, res } = step
    if (phase === 'init') return s ? 'The total starts at zero before any symbol is read.' : 'The string is empty, so there is nothing to add and the total stays zero.'
    if (phase === 'value') return `Position ${index} holds ${currChar}, which is worth ${currVal}.`
    if (phase === 'next') return nextVal > 0
      ? `The symbol after position ${index} is ${s[index + 1]}, worth ${nextVal}, so it decides the next step.`
      : `Position ${index} is the last symbol, so the look-ahead value is 0.`
    if (phase === 'check') return currVal < nextVal
      ? `${currChar} (${currVal}) is smaller than the next value ${nextVal}, so it is a subtractive pair.`
      : `${currChar} (${currVal}) is not smaller than the next value ${nextVal}, so it is added.`
    if (phase === 'subtract') return `${currChar} (${currVal}) is subtracted, moving the total from ${res + currVal} to ${res}.`
    if (phase === 'add') return `${currChar} (${currVal}) is added, moving the total from ${res - currVal} to ${res}.`
    return `Every symbol is read, so the total ${res} is the answer.`
  }
  const terms = []
  const frames = generateSteps(s).map(step => {
    if (step.operation === 'add' || step.operation === 'subtract') {
      terms.push({ label: `${step.currChar} [${step.index}]`, value: step.operation === 'subtract' ? -step.currVal : step.currVal })
    }
    const phase = phaseFor[step.activeLine]
    const compare = step.operation === 'check'
      ? { left: { label: 'Value', value: step.currVal }, right: { label: 'Next value', value: step.nextVal }, op: step.currVal < step.nextVal ? '<' : '>=', verdict: step.currVal < step.nextVal ? 'Smaller, so subtract it.' : 'Not smaller, so add it.' }
      : null
    return { ...step, phase, why: whyFor(step, phase), compare, activeLine: lineFor[step.activeLine], explanation: step.message, terms: [...terms] }
  })
  return { input: s, result: frames[frames.length - 1].res, frames }
}

export const code = `roman to integer (s):
  set total to 0
  for each position i from left to right:
    value is the value of the symbol at i
    next is the value of the symbol at i + 1, or 0 at the end
    if value is less than next then
      subtract value from total
    otherwise
      add value to total
  return total`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `def roman_to_int(s):
    values = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    total = 0
    for i, ch in enumerate(s):
        value = values[ch]
        nxt = values[s[i + 1]] if i + 1 < len(s) else 0
        if value < nxt:
            total -= value
        else:
            total += value
    return total
`

// Maps each pseudocode activeLine to the Python line that performs the same action.
export const pythonLineMap = {
  2: 3,
  3: 4,
  4: 5,
  5: 6,
  6: 7,
  7: 8,
  8: 9,
  9: 10,
  10: 11,
}
