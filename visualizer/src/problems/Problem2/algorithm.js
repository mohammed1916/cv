// Add two numbers stored as digit lists, least significant digit first, one column at a time with a carry.
// The visual draws each list as a row of nodes; the result is the list of digits of the sum.

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin with an empty result, both pointers at the first digit, and carry = 0.' },
  { id: 'check_loop', label: 'Check loop', description: 'Continue while either list has a digit left or a carry remains.' },
  { id: 'get_vals', label: 'Read digits', description: 'Read the current digit of each list, or 0 once a list is exhausted.' },
  { id: 'sum', label: 'Sum column', description: 'Add the two digits and the carry.' },
  { id: 'carry', label: 'Carry and digit', description: 'The new carry is the sum divided by 10, and the digit is the sum modulo 10.' },
  { id: 'append', label: 'Append digit', description: 'Append the digit to the result list.' },
  { id: 'advance', label: 'Advance', description: 'Move each pointer forward if its list still has digits.' },
  { id: 'done', label: 'Complete', description: 'Return the result digits.' },
]

// Visual limits: each list holds 1 to 20 digits, and every digit is 0 to 9. The solver accepts any length.
export const VISUAL_MAX_DIGITS = 20

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new Error('Use an object such as {"l1": [2, 4, 3], "l2": [5, 6, 4]}.')
  const { l1, l2 } = input
  const check = (list, name) => {
    if (!Array.isArray(list) || list.length < 1 || list.length > VISUAL_MAX_DIGITS) {
      throw new Error(`${name} is a list of 1 to ${VISUAL_MAX_DIGITS} digits (the drawing limit).`)
    }
    if (!list.every(d => Number.isInteger(d) && d >= 0 && d <= 9)) throw new Error(`${name} must contain only digits 0 to 9.`)
  }
  check(l1, 'l1')
  check(l2, 'l2')
  return { l1, l2 }
}

export function buildTrace({ l1, l2 }) {
  const frames = []
  const res = []
  let ptr1 = 0
  let ptr2 = 0
  let carry = 0
  const empty = { v1: null, v2: null, val: null, sum: null, prevCarry: null }
  const snap = (fields) => ({ ptr1, ptr2, carry, res: [...res], ...empty, ...fields })

  frames.push({ phase: 'init', why: `Both numbers are read from their first digit, the least significant one, with carry ${carry} and an empty result.`, compare: null, activeLine: 2, snapshot: snap({}), message: 'Initialize the result, both pointers at the first digit, and carry = 0.' })

  while (ptr1 < l1.length || ptr2 < l2.length || carry > 0) {
    frames.push({ phase: 'check_loop', why: `Pointers are at ${ptr1} and ${ptr2} with carry ${carry}, so ${ptr1 < l1.length || ptr2 < l2.length || carry > 0 ? 'the column work continues' : 'the loop would stop'}.`, compare: null, activeLine: 3, snapshot: snap({}), message: 'Check if l1, l2, or carry still has a digit.' })
    const v1 = ptr1 < l1.length ? l1[ptr1] : 0
    const v2 = ptr2 < l2.length ? l2[ptr2] : 0
    frames.push({ phase: 'get_vals', why: `Position ${ptr1} of l1 gives ${v1} and position ${ptr2} of l2 gives ${v2}${ptr1 >= l1.length || ptr2 >= l2.length ? '; an exhausted list counts as 0' : ''}.`, compare: null, activeLine: 4, snapshot: snap({ v1, v2 }), message: `Read ${v1} from l1 and ${v2} from l2 (0 when a list is exhausted).` })
    const sum = v1 + v2 + carry
    frames.push({ phase: 'sum', why: `${v1} + ${v2} + the carry ${carry} from the column before gives ${sum} for this column.`, compare: null, activeLine: 5, snapshot: snap({ v1, v2, sum }), message: `sum = ${v1} + ${v2} + carry ${carry} = ${sum}.` })
    const newCarry = Math.floor(sum / 10)
    const val = sum % 10
    frames.push({
      phase: 'carry', activeLine: 6,
      why: `The sum ${sum} is ${sum >= 10 ? 'at least ten, so ' + newCarry + ' carries forward' : 'below ten, so nothing carries'}, and ${val} stays in this column.`,
      compare: { left: { label: 'Column sum', value: sum }, right: { label: 'Carry threshold', value: 10 }, op: sum >= 10 ? '>=' : '<', verdict: sum >= 10 ? 'Ten or more, so carry 1 forward.' : 'Under ten, so no carry is made.' }, snapshot: snap({ v1, v2, sum, val, prevCarry: carry, carry: newCarry }), message: `New carry = ${newCarry}, digit = ${val}.` })
    const usedCarry = carry
    carry = newCarry
    res.push(val)
    frames.push({ phase: 'append', why: `Digit ${val} is stored at result position ${res.length - 1}, keeping the columns in order.`, compare: null, activeLine: 7, snapshot: snap({ v1, v2, sum, val, prevCarry: usedCarry }), message: `Append digit ${val} to the result.` })
    if (ptr1 < l1.length) ptr1++
    if (ptr2 < l2.length) ptr2++
    frames.push({ phase: 'advance', why: `Pointers now sit at ${ptr1} and ${ptr2}; a list that has no digit left stays where it is.`, compare: null, activeLine: 8, snapshot: snap({ v1, v2, sum, val, prevCarry: usedCarry }), message: 'Advance the pointers that still have digits.' })
  }

  frames.push({ phase: 'done', why: `All columns are done, so the ${res.length} collected digits form the sum.`, compare: null, activeLine: 9, snapshot: snap({}), message: `Return the digits ${res.join(', ')} (least significant first).` })
  return { input: { l1, l2 }, result: [...res], frames }
}

export const code = [
  'FUNCTION add_two_numbers(l1, l2)',                          // 1
  '  result ← empty list; i ← 0; j ← 0; carry ← 0',            // 2
  '  WHILE i < length(l1) OR j < length(l2) OR carry > 0',      // 3
  '    v1 ← l1[i] if i < length(l1) else 0; v2 ← l2[j] likewise', // 4
  '    sum ← v1 + v2 + carry',                                  // 5
  '    carry ← sum DIV 10; digit ← sum MOD 10',                 // 6
  '    APPEND digit TO result',                                 // 7
  '    IF i < length(l1) THEN i ← i + 1; IF j < length(l2) THEN j ← j + 1', // 8
  '  RETURN result',                                            // 9
]

export const python = `def add_two_numbers(l1, l2):
    result = []
    carry = 0
    i = j = 0
    while i < len(l1) or j < len(l2) or carry > 0:
        v1 = l1[i] if i < len(l1) else 0
        v2 = l2[j] if j < len(l2) else 0
        total = v1 + v2 + carry
        carry = total // 10
        result.append(total % 10)
        if i < len(l1):
            i += 1
        if j < len(l2):
            j += 1
    return result`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 5, 4: 6, 5: 8, 6: 9, 7: 10, 8: 11, 9: 15 }
