// Remove the fewest parentheses so the string is valid, and list every distinct result.
// Pass 1 counts the minimum number of unmatched '(' and ')' (the removal budget).
// Pass 2 backtracks over keep/remove decisions that spend exactly that budget.

// Visual limit for this view only: the solver itself is not limited.
export const MAX_VISUAL_PARENTHESES = 12

export const phases = [
  { id: 'count', label: 'Count', description: 'Scan left to right. Unmatched "(" waits for a ")"; an unmatched ")" must be removed.' },
  { id: 'budget', label: 'Budget', description: 'The budget is fixed: remove exactly leftRem "(" and rightRem ")" in any valid answer.' },
  { id: 'keep', label: 'Keep', description: 'Keep this character and continue with the prefix extended by it.' },
  { id: 'remove', label: 'Remove', description: 'Spend one unit of the removal budget on this parenthesis.' },
  { id: 'record', label: 'Record', description: 'The budget is spent and the prefix is balanced, so store the string.' },
  { id: 'reject', label: 'Reject', description: 'This branch is not an answer: budget left over, unbalanced, or a ")" with nothing to close.' },
  { id: 'done', label: 'Complete', description: 'Return every distinct valid string found.' },
]

// Official constraints: 1 <= s.length <= 25, lowercase letters and parentheses only, at most 20 parentheses.
export function parseInput(text) {
  let parsed
  try {
    parsed = JSON.parse(String(text ?? ''))
  } catch {
    throw new Error('Use { "s": "expression" }.')
  }
  if (!parsed || typeof parsed.s !== 'string') throw new Error('Use { "s": "expression" }.')
  const s = parsed.s
  if (s.length < 1 || s.length > 25) throw new Error('Official constraint: 1 <= s.length <= 25.')
  if (!/^[a-z()]*$/.test(s)) throw new Error('Official constraint: s holds lowercase letters and parentheses only.')
  const parens = [...s].filter(ch => ch === '(' || ch === ')').length
  if (parens > 20) throw new Error('Official constraint: at most 20 parentheses.')
  if (parens > MAX_VISUAL_PARENTHESES) throw new Error(`Visual limit: this view shows at most ${MAX_VISUAL_PARENTHESES} parentheses.`)
  return s
}

function minimumRemovals(s) {
  let left = 0
  let right = 0
  for (const ch of s) {
    if (ch === '(') left += 1
    else if (ch === ')') {
      if (left > 0) left -= 1
      else right += 1
    }
  }
  return { left, right }
}

export function buildTrace(s) {
  const n = s.length
  const { left: initialLeftRem, right: initialRightRem } = minimumRemovals(s)
  const frames = []
  const results = []
  const seen = new Set()
  const stack = []

  const snap = fields => frames.push({
    s,
    initialLeftRem,
    initialRightRem,
    phase: 'count',
    activeLine: 1,
    message: '',
    index: -1,
    char: null,
    decision: null,
    scanLeft: null,
    scanRight: null,
    leftRem: initialLeftRem,
    rightRem: initialRightRem,
    leftCount: 0,
    rightCount: 0,
    expr: '',
    stack: stack.map(entry => ({ ...entry })),
    results: [...results],
    ...fields,
  })

  // Pass 1: replay the counting scan so each frame shows the running counters.
  let openUnmatched = 0
  let closeUnmatched = 0
  snap({ phase: 'count', activeLine: 2, message: 'Start the scan with no unmatched parentheses.', scanLeft: 0, scanRight: 0 })
  for (let i = 0; i < n; i += 1) {
    const ch = s[i]
    if (ch === '(') {
      openUnmatched += 1
      snap({ phase: 'count', index: i, char: ch, activeLine: 4, scanLeft: openUnmatched, scanRight: closeUnmatched,
        message: `"(" at index ${i} waits for a ")". Unmatched left count is ${openUnmatched}.` })
    } else if (ch === ')') {
      if (openUnmatched > 0) {
        openUnmatched -= 1
        snap({ phase: 'count', index: i, char: ch, activeLine: 6, scanLeft: openUnmatched, scanRight: closeUnmatched,
          message: `")" at index ${i} closes an earlier "(". Unmatched left count is ${openUnmatched}.` })
      } else {
        closeUnmatched += 1
        snap({ phase: 'count', index: i, char: ch, activeLine: 6, scanLeft: openUnmatched, scanRight: closeUnmatched,
          message: `")" at index ${i} has nothing to close, so it must go. Unmatched right count is ${closeUnmatched}.` })
      }
    } else {
      snap({ phase: 'count', index: i, char: ch, activeLine: 3, scanLeft: openUnmatched, scanRight: closeUnmatched,
        message: `Letter '${ch}' at index ${i} does not affect the budget.` })
    }
  }

  snap({ phase: 'budget', activeLine: 17, message: `Budget: remove exactly ${initialLeftRem} "(" and ${initialRightRem} ")".` })

  function search(i, opened, closed, leftRem, rightRem, expr) {
    if (i === n) {
      if (leftRem === 0 && rightRem === 0 && opened === closed) {
        const duplicate = seen.has(expr)
        if (!duplicate) {
          seen.add(expr)
          results.push(expr)
        }
        snap({ phase: 'record', index: i, activeLine: 10, leftRem, rightRem, leftCount: opened, rightCount: closed, expr,
          message: duplicate ? `"${expr}" was already recorded.` : `Budget spent and balanced: record "${expr}".` })
      } else {
        snap({ phase: 'reject', index: i, activeLine: 9, leftRem, rightRem, leftCount: opened, rightCount: closed, expr,
          message: `Not an answer: budget left (${leftRem}, ${rightRem}) or unbalanced (${opened} "(" vs ${closed} ")").` })
      }
      return
    }

    const ch = s[i]
    if (ch !== '(' && ch !== ')') {
      const next = expr + ch
      snap({ phase: 'keep', index: i, char: ch, decision: 'keep', activeLine: 12, leftRem, rightRem, leftCount: opened, rightCount: closed, expr: next,
        message: `Letter '${ch}' is always kept.` })
      search(i + 1, opened, closed, leftRem, rightRem, next)
      return
    }

    if (ch === '(' && leftRem > 0) {
      stack.push({ index: i, char: ch, decision: 'remove' })
      snap({ phase: 'remove', index: i, char: ch, decision: 'remove', activeLine: 13, leftRem: leftRem - 1, rightRem, leftCount: opened, rightCount: closed, expr,
        message: `Remove this "(" at index ${i}; left budget ${leftRem} → ${leftRem - 1}.` })
      search(i + 1, opened, closed, leftRem - 1, rightRem, expr)
      stack.pop()
    }

    if (ch === ')' && rightRem > 0) {
      stack.push({ index: i, char: ch, decision: 'remove' })
      snap({ phase: 'remove', index: i, char: ch, decision: 'remove', activeLine: 14, leftRem, rightRem: rightRem - 1, leftCount: opened, rightCount: closed, expr,
        message: `Remove this ")" at index ${i}; right budget ${rightRem} → ${rightRem - 1}.` })
      search(i + 1, opened, closed, leftRem, rightRem - 1, expr)
      stack.pop()
    }

    if (ch === '(') {
      const next = expr + ch
      stack.push({ index: i, char: ch, decision: 'keep' })
      snap({ phase: 'keep', index: i, char: ch, decision: 'keep', activeLine: 15, leftRem, rightRem, leftCount: opened + 1, rightCount: closed, expr: next,
        message: `Keep this "(" at index ${i}; open count becomes ${opened + 1}.` })
      search(i + 1, opened + 1, closed, leftRem, rightRem, next)
      stack.pop()
    } else if (closed < opened) {
      const next = expr + ch
      stack.push({ index: i, char: ch, decision: 'keep' })
      snap({ phase: 'keep', index: i, char: ch, decision: 'keep', activeLine: 16, leftRem, rightRem, leftCount: opened, rightCount: closed + 1, expr: next,
        message: `Keep this ")" at index ${i}; it closes an open "(".` })
      search(i + 1, opened, closed + 1, leftRem, rightRem, next)
      stack.pop()
    } else {
      snap({ phase: 'reject', index: i, char: ch, decision: null, activeLine: 16, leftRem, rightRem, leftCount: opened, rightCount: closed, expr,
        message: `Cannot keep this ")" at index ${i}: nothing is open to close.` })
    }
  }

  search(0, 0, 0, initialLeftRem, initialRightRem, '')
  snap({ phase: 'done', activeLine: 18, result: [...results], expr: '',
    message: `Done. ${results.length} distinct valid string${results.length === 1 ? '' : 's'}.` })
  return { input: s, result: [...results], frames }
}

export const code = [
  'FUNCTION removeInvalidParentheses(s)',
  '  left ← 0, right ← 0',
  '  FOR EACH char IN s',
  '    IF char = "(" THEN left ← left + 1',
  '    ELSE IF char = ")" THEN',
  '      IF left > 0 THEN left ← left - 1 ELSE right ← right + 1',
  '  results ← empty set',
  '  FUNCTION search(i, open, close, leftRem, rightRem, expr)',
  '    IF i = length(s) THEN',
  '      IF leftRem = 0 AND rightRem = 0 AND open = close THEN ADD expr TO results',
  '      RETURN',
  '    IF s[i] is a letter THEN search(i + 1, ..., expr + s[i]); RETURN',
  '    IF s[i] = "(" AND leftRem > 0 THEN search(i + 1, ..., leftRem - 1, ...)',
  '    IF s[i] = ")" AND rightRem > 0 THEN search(i + 1, ..., rightRem - 1, ...)',
  '    IF s[i] = "(" THEN search(i + 1, open + 1, ..., expr + "(")',
  '    ELSE IF close < open THEN search(i + 1, ..., close + 1, ..., expr + ")")',
  '  search(0, 0, 0, left, right, "")',
  '  RETURN results',
]

export const python = `def remove_invalid_parentheses(s):
    left = right = 0
    for ch in s:
        if ch == '(':
            left += 1
        elif ch == ')':
            if left > 0:
                left -= 1
            else:
                right += 1
    results = set()
    def search(i, opened, closed, left_rem, right_rem, expr):
        if i == len(s):
            if left_rem == 0 and right_rem == 0 and opened == closed:
                results.add(expr)
            return
        ch = s[i]
        if ch not in '()':
            search(i + 1, opened, closed, left_rem, right_rem, expr + ch)
            return
        if ch == '(' and left_rem > 0:
            search(i + 1, opened, closed, left_rem - 1, right_rem, expr)
        if ch == ')' and right_rem > 0:
            search(i + 1, opened, closed, left_rem, right_rem - 1, expr)
        if ch == '(':
            search(i + 1, opened + 1, closed, left_rem, right_rem, expr + ch)
        elif closed < opened:
            search(i + 1, opened, closed + 1, left_rem, right_rem, expr + ch)
    search(0, 0, 0, left, right, '')
    return list(results)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 11, 8: 12, 9: 13, 10: 14, 11: 16, 12: 18, 13: 21, 14: 23, 15: 25, 16: 27, 17: 29, 18: 30 }
