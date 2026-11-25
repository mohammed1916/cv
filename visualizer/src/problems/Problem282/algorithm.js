// Expression Add Operators: depth-first search over every split of the digit string.
// Each operand may be followed by +, - or *. The running value is kept with the last
// term, so a '*' can undo that term's contribution and multiply it instead.

export const VISUAL_DIGIT_LIMIT = 7

export const phases = [
  { id: 'init', label: 'Start', description: 'Begin at position 0 with an empty expression and value 0.' },
  { id: 'operand', label: 'Take operand', description: 'Read the digits from the current position to a chosen end. A multi-digit operand cannot start with 0.' },
  { id: 'extend', label: 'Attach operator', description: 'Attach +, - or * before the operand and update the running value. The first operand has no operator.' },
  { id: 'skip', label: 'Leading zero', description: 'A longer operand would start with 0, so this branch stops.' },
  { id: 'check', label: 'Check value', description: 'All digits are used; compare the running value with the target.' },
  { id: 'record', label: 'Record', description: 'The value equals the target, so keep this expression.' },
  { id: 'done', label: 'Complete', description: 'Return every expression that evaluates to the target.' },
]

// Official constraints: 1 <= num.length <= 10, num has only digits, and target is a 32-bit signed integer.
// The step view is limited to VISUAL_DIGIT_LIMIT digits so every frame can be kept; the solver has no such limit.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Input must be JSON in the form ["digits", target].')
  }
  if (!Array.isArray(parsed) || parsed.length !== 2) throw new Error('Input must be ["digits", target].')
  const [num, target] = parsed
  if (typeof num !== 'string' || !/^[0-9]+$/.test(num)) throw new Error('num must be a string of decimal digits.')
  if (num.length < 1 || num.length > 10) throw new Error('num must have between 1 and 10 digits.')
  if (!Number.isInteger(target) || target < -(2 ** 31) || target > 2 ** 31 - 1) throw new Error('target must be a 32-bit signed integer.')
  if (num.length > VISUAL_DIGIT_LIMIT) throw new Error(`Step view limit: ${VISUAL_DIGIT_LIMIT} digits. The official limit is 10; the solver accepts it.`)
  return { num, target }
}

// Solver without the visual limit. Returns expressions in search order.
export function addOperators(num, target) {
  const result = []
  const dfs = (pos, expr, value, last) => {
    if (pos === num.length) {
      if (value === target) result.push(expr)
      return
    }
    for (let end = pos; end < num.length; end++) {
      if (end > pos && num[pos] === '0') break
      const token = num.slice(pos, end + 1)
      const n = Number(token)
      if (pos === 0) {
        dfs(end + 1, token, n, n)
      } else {
        dfs(end + 1, `${expr}+${token}`, value + n, n)
        dfs(end + 1, `${expr}-${token}`, value - n, -n)
        dfs(end + 1, `${expr}*${token}`, value - last + last * n, last * n)
      }
    }
  }
  dfs(0, '', 0, 0)
  return result
}

// Same search as addOperators, recording a complete snapshot for each step.
export function buildTrace(parsed) {
  const { num, target } = parsed
  const frames = []
  const result = []
  const push = fields => frames.push({
    pos: null, end: null, token: null, op: null, expr: '', value: null, last: null,
    ...fields, found: result.length, results: [...result],
  })

  push({ phase: 'init', activeLine: 2, message: `Start with an empty result for "${num}" and target ${target}.` })

  const dfs = (pos, expr, value, last) => {
    if (pos === num.length) {
      if (value === target) {
        result.push(expr)
        push({ phase: 'record', activeLine: 5, pos, expr, value, last, message: `"${expr}" = ${value} = target, so keep it.` })
      } else {
        push({ phase: 'check', activeLine: 4, pos, expr, value, last, message: `"${expr}" = ${value}, not ${target}. Discard.` })
      }
      return
    }
    for (let end = pos; end < num.length; end++) {
      const token = num.slice(pos, end + 1)
      if (end > pos && num[pos] === '0') {
        push({ phase: 'skip', activeLine: 8, pos, end, token, expr, value, last, message: `"${token}" would have a leading zero. Stop extending here.` })
        break
      }
      const n = Number(token)
      push({ phase: 'operand', activeLine: 9, pos, end, token, expr, value, last,
        message: pos === 0 ? `First operand "${token}".` : `Next operand "${token}" (${num.slice(pos, end + 1).length} digit${end > pos ? 's' : ''}).` })
      if (pos === 0) {
        push({ phase: 'extend', activeLine: 10, pos, end, token, op: '', expr: token, value: n, last: n, message: `Start the expression with "${token}".` })
        dfs(end + 1, token, n, n)
        continue
      }
      const plus = `${expr}+${token}`
      push({ phase: 'extend', activeLine: 12, pos, end, token, op: '+', expr: plus, value: value + n, last: n, message: `Try "+${token}": value ${value} + ${n}.` })
      dfs(end + 1, plus, value + n, n)
      const minus = `${expr}-${token}`
      push({ phase: 'extend', activeLine: 13, pos, end, token, op: '-', expr: minus, value: value - n, last: -n, message: `Try "-${token}": value ${value} - ${n}.` })
      dfs(end + 1, minus, value - n, -n)
      const times = `${expr}*${token}`
      push({ phase: 'extend', activeLine: 14, pos, end, token, op: '*', expr: times, value: value - last + last * n, last: last * n,
        message: `Try "*${token}": undo last term ${last}, then add ${last} * ${n}.` })
      dfs(end + 1, times, value - last + last * n, last * n)
    }
  }

  dfs(0, '', 0, 0)
  push({ phase: 'done', activeLine: 16, pos: num.length, message: `Done. ${result.length} expression${result.length === 1 ? '' : 's'} found.` })
  return { input: parsed, result: [...result], frames }
}

export const code = [
  'FUNCTION addOperators(num, target)',
  '  result ← empty list',
  '  FUNCTION dfs(pos, expr, value, last)',
  '    IF pos = length(num) THEN',
  '      IF value = target THEN ADD expr TO result',
  '      RETURN',
  '    FOR end FROM pos TO length(num) - 1',
  '      IF end > pos AND num[pos] = "0" THEN BREAK',
  '      token ← num[pos..end], n ← integer(token)',
  '      IF pos = 0 THEN dfs(end + 1, token, n, n)',
  '      ELSE',
  '        dfs(end + 1, expr + "+" + token, value + n, n)',
  '        dfs(end + 1, expr + "-" + token, value - n, -n)',
  '        dfs(end + 1, expr + "*" + token, value - last + last * n, last * n)',
  '  dfs(0, "", 0, 0)',
  '  RETURN result',
]

export const python = `def add_operators(num, target):
    result = []
    def dfs(pos, expr, value, last):
        if pos == len(num):
            if value == target:
                result.append(expr)
            return
        for end in range(pos, len(num)):
            if end > pos and num[pos] == '0':
                break
            token = num[pos:end + 1]
            n = int(token)
            if pos == 0:
                dfs(end + 1, token, n, n)
            else:
                dfs(end + 1, expr + '+' + token, value + n, n)
                dfs(end + 1, expr + '-' + token, value - n, -n)
                dfs(end + 1, expr + '*' + token, value - last + last * n, last * n)
    dfs(0, '', 0, 0)
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 7, 7: 8, 8: 9, 9: 11, 10: 13, 11: 15, 12: 16, 13: 17, 14: 18, 15: 19, 16: 20 }
