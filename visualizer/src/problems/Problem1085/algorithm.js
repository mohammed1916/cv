export const phases = [
  { id: 'start', label: 'Start', description: 'Take the first value as the smallest so far.' },
  { id: 'scan', label: 'Find minimum', description: 'Compare each later value with the smallest so far.' },
  { id: 'digits', label: 'Sum digits', description: 'Add the digits of the minimum only.' },
  { id: 'done', label: 'Complete', description: 'Return one for an even digit sum, otherwise zero.' },
]

export const code = `function parityOfMinimumDigitSum(values) {
  let smallest = values[0]
  for (let i = 1; i < values.length; i++) {
    if (values[i] < smallest) smallest = values[i]
  }
  let total = 0
  for (const digit of String(smallest)) {
    total += Number(digit)
  }
  return total % 2 === 0 ? 1 : 0
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def parity_of_minimum_digit_sum(values):
    smallest = values[0]
    for value in values[1:]:
        if value < smallest: smallest = value
    total = 0
    for digit in str(smallest):
        total += int(digit)
    return 1 if total % 2 == 0 else 0
`

const codeLine = key => code.findIndex(line => line.text.includes(key)) + 1
const pythonLine = key => python.split('\n').findIndex(line => line.includes(key)) + 1

export function parseInput(text) {
  const values = JSON.parse(text)
  if (!Array.isArray(values) || values.length < 1 || values.length > 20) throw new Error('Use a JSON array of 1 to 20 integers.')
  if (!values.every(v => Number.isInteger(v) && v >= 1 && v <= 999)) throw new Error('Values must be integers from 1 to 999.')
  return values
}

export function buildTrace(values) {
  const frames = []
  let smallest = values[0]
  const push = (phase, key, message, extra = {}, pyKey = key, why = '', compare = null) => frames.push({
    phase,
    activeLine: codeLine(key),
    pythonLine: pythonLine(pyKey),
    why,
    compare,
    message,
    state: { values, smallest, digits: [], total: 0, index: null, ...extra },
  })

  push('start', 'let smallest = values[0]', `Start with ${smallest} as the smallest value.`, {}, 'smallest = values[0]',
    `We do this step and repeat it until every value has been compared, keeping the smallest value seen so far; then we sum the digits of that smallest value. Start by taking values[0], which is ${smallest}, as the smallest so far.`)
  for (let i = 1; i < values.length; i++) {
    const beats = values[i] < smallest
    push('scan', 'if (values[i] < smallest)', beats ? `${values[i]} is smaller than ${smallest}, so it becomes the minimum.` : `${values[i]} does not beat ${smallest}.`, { index: i, value: values[i] }, 'if value < smallest',
      `Compare the value at index ${i}, ${values[i]}, with the smallest so far, ${smallest}. ${beats ? `It is smaller, so it becomes the new smallest.` : 'It is not smaller, so the smallest stays the same.'}`,
      { left: { label: `Value at ${i}`, value: values[i] }, right: { label: 'Smallest so far', value: smallest }, op: beats ? '<' : '>=', verdict: beats ? 'Smaller, so it becomes the minimum.' : 'Not smaller, so the minimum stays.' })
    if (beats) smallest = values[i]
  }
  push('scan', 'if (values[i] < smallest)', `The minimum is ${smallest}. Other values no longer matter for the answer.`, { index: null }, 'if value < smallest',
    `The scan loop stops here because every value has been compared. The minimum is ${smallest}, and the rest of the array no longer matters.`)

  const digits = String(smallest).split('').map(Number)
  let total = 0
  push('digits', 'let total = 0', `Digits of ${smallest} are ${digits.join(', ')}.`, { digits, total: 0 }, 'total = 0',
    `Only the digits of ${smallest} matter now. Split it into ${digits.join(', ')}, and start the running total at zero.`)
  for (const digit of digits) {
    total += digit
    push('digits', 'total += Number(digit)', `Add ${digit}, total is now ${total}.`, { digits, total }, 'total +=',
      `Add the digit ${digit} to the running total, which becomes ${total}. The digit loop repeats for each remaining digit.`)
  }

  const result = total % 2 === 0 ? 1 : 0
  push('done', 'return total % 2 === 0', `Digit sum ${total} is ${total % 2 === 0 ? 'even' : 'odd'}, so the answer is ${result}.`, { digits, total }, 'return 1 if',
    `The digit loop stops here because every digit has been added. The sum is ${total}, and an even sum returns 1 while an odd sum returns 0.`,
    { left: { label: 'Digit sum mod 2', value: total % 2 }, right: { label: 'Even remainder', value: 0 }, op: '=', verdict: total % 2 === 0 ? 'Even, so the answer is 1.' : 'Odd, so the answer is 0.' })
  return { input: values, result, frames }
}

export const inputLabel = 'JSON array of integers'
export const complexity = 'O(n) to find the minimum, then O(d) over the d digits of that minimum.'
export const examples = [
  { label: 'Odd digit sum', input: '[12, 40, 9]' },
  { label: 'Even digit sum', input: '[21, 30, 45]' },
  { label: 'Single element', input: '[9]' },
  { label: 'Equal minimums keep one value', input: '[24, 42, 24]' },
  { label: 'Largest values only', input: '[999, 999, 999]' },
  { label: 'Long run: 20 values', input: '[63, 120, 331, 879, 668, 897, 956, 671, 799, 542, 625, 273, 695, 197, 335, 54, 317, 593, 333, 377]' },
]
