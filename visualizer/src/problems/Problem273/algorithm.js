// Integer to English words: split the number into thousands groups (billions, millions, thousands, ones),
// spell each non-empty group, and skip groups that are zero.

export const SCALES = [[1000000000, 'Billion'], [1000000, 'Million'], [1000, 'Thousand'], [1, '']]

const ONES = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve',
  'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty word list and the largest group.' },
  { id: 'group', label: 'Read group', description: 'Take the three-digit group for this scale.' },
  { id: 'skip', label: 'Skip zero', description: 'A zero group is not spoken, so no scale name is added.' },
  { id: 'append', label: 'Spell group', description: 'Spell the group in words and add its scale name.' },
  { id: 'done', label: 'Complete', description: 'Join the words with single spaces.' },
]

// Accepts one whole number, either bare (704019208) or as a one-item array ([704019208]).
// Official range 0 to 2^31 - 1 (checked against the cached statement).
export function parseInput(text) {
  const raw = String(text ?? '').trim()
  let value
  if (/^-?\d+$/.test(raw)) {
    value = Number(raw)
  } else {
    let parsed
    try {
      parsed = JSON.parse(raw)
    } catch {
      throw new Error('Enter one whole number from 0 to 2147483647.')
    }
    value = Array.isArray(parsed) && parsed.length === 1 ? parsed[0] : parsed
  }
  if (!Number.isInteger(value)) throw new Error('Enter one whole number.')
  if (value < 0 || value > 2147483647) throw new Error('The number must be from 0 to 2147483647.')
  return value
}

// Spells 1..999. Only used for one group at a time.
export function threeDigitWords(n) {
  const parts = []
  if (n >= 100) parts.push(`${ONES[Math.floor(n / 100)]} Hundred`)
  const rest = n % 100
  if (rest >= 20) parts.push(rest % 10 ? `${TENS[Math.floor(rest / 10)]} ${ONES[rest % 10]}` : TENS[Math.floor(rest / 10)])
  else if (rest > 0) parts.push(ONES[rest])
  return parts.join(' ')
}

export function buildTrace(num) {
  const groups = SCALES.map(([scale, name]) => {
    const value = Math.floor(num / scale) % 1000
    return { scale, name, value, digits: String(value).padStart(3, '0'), text: value ? `${threeDigitWords(value)}${name ? ` ${name}` : ''}` : '' }
  })
  const frames = []
  const words = []
  const push = fields => frames.push({ words: [...words], ...fields })

  if (num === 0) {
    push({ phase: 'init', groupIndex: null, activeLine: 2, why: 'The number is 0, so there are no groups to read. The rule returns the single word "Zero" straight away.', compare: { left: { label: 'Number', value: num }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'Equal to zero, so the answer is "Zero".' }, message: 'Zero is returned directly.' })
    push({ phase: 'done', groupIndex: null, activeLine: 2, why: 'The loop stops here before it starts, because zero has no groups to speak. The answer is "Zero".', compare: null, message: 'Result: Zero.', output: 'Zero' })
    return { input: num, result: 'Zero', groups, frames }
  }

  push({ phase: 'init', groupIndex: null, activeLine: 3, why: `We do this step and repeat it until every group from billions down to ones has been read. The number ${num} is split into those groups first, and the word list starts empty.`, compare: null, message: `Split ${num} into groups of three digits, from billions down to ones.` })
  groups.forEach((group, groupIndex) => {
    const scaleText = group.name ? `${group.scale.toLocaleString('en-US')}` : '1'
    push({ phase: 'group', groupIndex, activeLine: 5, why: `Dividing ${num} by ${scaleText} and keeping the last three digits gives ${group.value} for the ${group.name || 'ones'} group.`, compare: null, message: `The ${group.name || 'ones'} group is ${group.value}.` })
    if (group.value === 0) {
      push({ phase: 'skip', groupIndex, activeLine: 6, why: `The ${group.name || 'ones'} group compares equal to zero, so the loop skips it. Speaking "Zero ${group.name}" would add a word that is not there.`, compare: { left: { label: `${group.name || 'Ones'} group`, value: group.value }, right: { label: 'Zero', value: 0 }, op: '=', verdict: 'Equal to zero, so this group is skipped.' }, message: 'The group is 0, so nothing is spoken and no name is added.' })
      return
    }
    words.push(group.text)
    push({ phase: 'append', groupIndex, activeLine: 7, why: `The ${group.name || 'ones'} group is ${group.value}, which is not zero, so it is spelled as "${group.text}" and added to the words.`, compare: { left: { label: `${group.name || 'Ones'} group`, value: group.value }, right: { label: 'Zero', value: 0 }, op: '!=', verdict: 'Not zero, so this group is spoken.' }, message: `Append "${group.text}".` })
  })

  const result = words.join(' ')
  push({ phase: 'done', groupIndex: null, activeLine: 8, why: `The loop stops here because every group from billions to ones has been read. The spoken groups join with single spaces into "${result}".`, compare: null, message: `Result: ${result}.`, output: result })
  return { input: num, result, groups, frames }
}

export const code = [
  'FUNCTION numberToWords(num)',
  '  IF num = 0 THEN RETURN "Zero"',
  '  words ← empty list',
  '  FOR EACH (scale, name) IN [(1000000000, "Billion"), (1000000, "Million"), (1000, "Thousand"), (1, "")]',
  '    group ← (num DIV scale) MOD 1000',
  '    IF group = 0 THEN CONTINUE',
  '    APPEND threeDigitWords(group) followed by name TO words',
  '  RETURN words joined by single spaces',
]

export const python = `def number_to_words(num):
    if num == 0:
        return "Zero"
    ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
            "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"]
    tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]
    def three_digits(n):
        parts = []
        if n >= 100:
            parts.append(ones[n // 100] + " Hundred")
        rest = n % 100
        if rest >= 20:
            parts.append(tens[rest // 10] + ("" if rest % 10 == 0 else " " + ones[rest % 10]))
        elif rest > 0:
            parts.append(ones[rest])
        return " ".join(parts)
    words = []
    for scale, name in [(1000000000, "Billion"), (1000000, "Million"), (1000, "Thousand"), (1, "")]:
        group = (num // scale) % 1000
        if group == 0:
            continue
        words.append((three_digits(group) + " " + name).strip())
    return " ".join(words)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 16, 4: 17, 5: 18, 6: 19, 7: 21, 8: 22 }
