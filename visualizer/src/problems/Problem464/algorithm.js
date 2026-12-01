// Can I win: players alternately take unused numbers 1..maxChoosable. The state that matters is the
// set of used numbers, because the running total is the sum of that set. Memoise a win/loss per set.

export const phases = [
  { id: 'start', label: 'Start', description: 'Can the first player force a total of at least desiredTotal?' },
  { id: 'quick', label: 'Target already met', description: 'A target of zero or less needs no moves.' },
  { id: 'impossible', label: 'Total too small', description: 'Even all the numbers together cannot reach the target.' },
  { id: 'init_memo', label: 'Initialize memo', description: 'Cache one answer per set of used numbers.' },
  { id: 'enter', label: 'Enter position', description: 'Work out whether the player to move wins from this set of used numbers.' },
  { id: 'memo_hit', label: 'Memo hit', description: 'This set was solved before, so reuse the stored answer.' },
  { id: 'try', label: 'Try a number', description: 'Consider taking the unused number n.' },
  { id: 'winning_move', label: 'Winning move', description: 'Taking n reaches the target right away.' },
  { id: 'losing_reply', label: 'Opponent loses', description: 'After n, the opponent has no winning reply, so n wins.' },
  { id: 'reject', label: 'Opponent wins', description: 'After n the opponent wins, so this number does not help. Try the next one.' },
  { id: 'store_win', label: 'Store win', description: 'Record that the player to move wins from this set.' },
  { id: 'store_lose', label: 'Store loss', description: 'No number wins from this set, so record a loss.' },
  { id: 'done', label: 'Complete', description: 'Return whether the first player can force a win.' },
]

// Official constraints, verified in local-reference/leetcode/raw/can-i-win.json:
// 1 <= maxChoosableInteger <= 20 and 0 <= desiredTotal <= 300.
const MAX_CHOOSABLE = 20
const MAX_TOTAL = 300

// Visual limit (not an official constraint): the step-by-step search trace covers up to 8 numbers.
export const VISUAL_LIMIT_NUMBERS = 8

export function parseInput(text) {
  const numbers = String(text ?? '').match(/-?\d+/g)
  if (!numbers || numbers.length !== 2) throw new Error('Enter maxChoosableInteger and desiredTotal, for example "8, 22".')
  const [maxChoosable, desiredTotal] = numbers.map(Number)
  if (maxChoosable < 1 || maxChoosable > MAX_CHOOSABLE) throw new Error('maxChoosableInteger must be between 1 and 20.')
  if (desiredTotal < 0 || desiredTotal > MAX_TOTAL) throw new Error('desiredTotal must be between 0 and 300.')
  return { maxChoosable, desiredTotal }
}

const listOf = (mask, m) => Array.from({ length: m }, (_, index) => index + 1).filter(n => mask & (1 << (n - 1)))

export function buildTrace({ maxChoosable: m, desiredTotal }) {
  const frames = []
  const memo = new Map()
  let depth = 0
  const push = fields => {
    const used = fields.usedMask ?? 0
    frames.push({
      maxChoosable: m,
      desiredTotal,
      usedMask: used,
      used: listOf(used, m),
      total: fields.total ?? 0,
      candidate: null,
      depth,
      outcome: null,
      memo: [...memo].map(([mask, win]) => ({ mask, win })),
      ...fields,
      usedMask: used,
    })
  }

  push({ phase: 'start', activeLine: 1, why: `We do this step and repeat it, trying each unused number, until a choice wins or every choice is ruled out. Here the numbers are 1 to ${m} and the target is ${desiredTotal}.`, message: `Numbers 1 to ${m}, target ${desiredTotal}. Can the first player force a win?` })

  if (desiredTotal <= 0) {
    push({ phase: 'quick', activeLine: 2, outcome: true, why: `The check stops here because the target ${desiredTotal} is already met with zero moves, so the first player wins.`, message: 'The target is already met, so the first player wins.' })
    push({ phase: 'done', activeLine: 2, outcome: true, why: 'The check stops here: the target is already met, so the answer is true.', message: 'Return true.' })
    return { input: { maxChoosable: m, desiredTotal }, result: true, frames }
  }

  const maxSum = (m * (m + 1)) / 2
  if (maxSum < desiredTotal) {
    push({ phase: 'impossible', activeLine: 3, outcome: false, why: `Every number added together gives ${maxSum}, which is below the target ${desiredTotal}. No play can reach it, so the check stops here.`, compare: { left: { label: 'Sum of all numbers', value: maxSum }, right: { label: 'Target', value: desiredTotal }, op: '<', verdict: 'The target cannot be reached.' }, message: `All numbers add to ${maxSum}, below ${desiredTotal}. Nobody can reach the target.` })
    push({ phase: 'done', activeLine: 3, outcome: false, why: 'The check stops here: the target is out of reach, so the answer is false.', message: 'Return false.' })
    return { input: { maxChoosable: m, desiredTotal }, result: false, frames }
  }

  if (m > VISUAL_LIMIT_NUMBERS) {
    throw new Error(`Visual limit: the step-by-step search trace covers up to ${VISUAL_LIMIT_NUMBERS} numbers. The Python solution has no such limit.`)
  }

  push({ phase: 'init_memo', activeLine: 4, why: 'The memo starts empty. Each set of used numbers is solved once and its answer is stored for reuse.', message: 'Start an empty memo keyed by the set of used numbers.' })

  function canWin(used, total) {
    if (memo.has(used)) {
      const stored = memo.get(used)
      push({ phase: 'memo_hit', activeLine: 6, usedMask: used, total, outcome: stored, why: `This used set was solved before, so the stored answer is reused: ${stored ? 'win' : 'loss'}. The search does not repeat here.`, message: `Used set ${listOf(used, m).join(', ') || 'empty'} is in the memo: ${stored ? 'win' : 'loss'}.` })
      return stored
    }
    push({ phase: 'enter', activeLine: 5, usedMask: used, total, why: `The player to move faces used set ${listOf(used, m).join(', ') || 'empty'} with total ${total}. Their goal is a number that wins from here.`, message: `Player to move, used ${listOf(used, m).join(', ') || 'nothing'}, total ${total}.` })

    for (let n = 1; n <= m; n += 1) {
      const bit = 1 << (n - 1)
      if (used & bit) continue
      push({ phase: 'try', activeLine: 8, usedMask: used, total, candidate: n, why: `Try ${n}: the total would become ${total + n}. We compare that with the target ${desiredTotal} to see whether it wins at once.`, compare: { left: { label: 'Total after taking ' + n, value: total + n }, right: { label: 'Target', value: desiredTotal }, op: total + n >= desiredTotal ? '>=' : '<', verdict: total + n >= desiredTotal ? 'Reaches the target, so it wins now.' : 'Below the target, so the reply must be checked.' }, message: `Try ${n}: total would become ${total + n}.` })

      if (total + n >= desiredTotal) {
        push({ phase: 'winning_move', activeLine: 9, usedMask: used, total, candidate: n, why: `The loop stops here because ${n} reaches ${total + n}, which meets the target ${desiredTotal}. One winning number is enough, so the rest are skipped.`, message: `${n} reaches ${total + n}, which is at least ${desiredTotal}.` })
        memo.set(used, true)
        push({ phase: 'store_win', activeLine: 10, usedMask: used, total, candidate: n, outcome: true, why: 'The loop stops here: a winning number was found, so this used set is stored as a win.', message: 'Store: the player to move wins from this set.' })
        return true
      }

      depth += 1
      const opponentWins = canWin(used | bit, total + n)
      depth -= 1
      if (!opponentWins) {
        push({ phase: 'losing_reply', activeLine: 9, usedMask: used, total, candidate: n, why: `The loop stops here: the recursive check says the opponent has no winning reply after ${n}. So ${n} wins, and the other numbers are not needed.`, message: `After ${n} the opponent loses, so ${n} is a winning move.` })
        memo.set(used, true)
        push({ phase: 'store_win', activeLine: 10, usedMask: used, total, candidate: n, outcome: true, why: 'The loop stops here: a winning number was found, so this used set is stored as a win.', message: 'Store: the player to move wins from this set.' })
        return true
      }
      push({ phase: 'reject', activeLine: 9, usedMask: used, total, candidate: n, why: `After ${n} the opponent has a winning reply, so ${n} does not help. The loop continues with the next unused number.`, message: `After ${n} the opponent wins, so try another number.` })
    }

    memo.set(used, false)
    push({ phase: 'store_lose', activeLine: 11, usedMask: used, total, outcome: false, why: 'The loop stops here because every unused number has been tried and each one lets the opponent win. This set is stored as a loss.', message: 'No number wins from this set: store a loss.' })
    return false
  }

  const result = canWin(0, 0)
  push({ phase: 'done', activeLine: 12, usedMask: 0, total: 0, outcome: result, why: `The search for the empty set has finished, so the first player ${result ? 'can' : 'cannot'} force a win.`, message: `Return ${result}: the first player ${result ? 'can' : 'cannot'} force a win.` })
  return { input: { maxChoosable: m, desiredTotal }, result, frames }
}

export const code = [
  'FUNCTION canIWin(maxChoosable, desiredTotal)',
  '  IF desiredTotal ≤ 0 THEN RETURN true',
  '  IF 1 + 2 + … + maxChoosable < desiredTotal THEN RETURN false',
  '  memo ← empty map from used set to win/loss',
  '  FUNCTION canWin(used, total)',
  '    IF used IS IN memo THEN RETURN memo[used]',
  '    FOR n ← 1 TO maxChoosable',
  '      IF n IS NOT IN used THEN',
  '        IF total + n ≥ desiredTotal OR NOT canWin(used ∪ {n}, total + n) THEN',
  '          memo[used] ← true; RETURN true',
  '    memo[used] ← false; RETURN false',
  '  RETURN canWin(empty set, 0)',
]

export const python = `def can_i_win(maxChoosableInteger, desiredTotal):
    if desiredTotal <= 0:
        return True
    if (1 + maxChoosableInteger) * maxChoosableInteger // 2 < desiredTotal:
        return False
    memo = {}
    def can_win(used, total):
        if used in memo:
            return memo[used]
        for n in range(1, maxChoosableInteger + 1):
            bit = 1 << (n - 1)
            if used & bit:
                continue
            if total + n >= desiredTotal or not can_win(used | bit, total + n):
                memo[used] = True
                return True
        memo[used] = False
        return False
    return can_win(0, 0)`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 6, 5: 7, 6: 8, 7: 10, 8: 12, 9: 14, 10: 15, 11: 17, 12: 19 }
