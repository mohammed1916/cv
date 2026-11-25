// Game-tree search with a memo: a state is winning for the player to move when some flip leaves
// the opponent in a losing state.
export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty memo of known results.' },
  { id: 'enter', label: 'New state', description: 'This state is not in the memo, so search its moves.' },
  { id: 'memo', label: 'Memo hit', description: 'This state was solved before, so reuse its stored answer.' },
  { id: 'try', label: 'Try flip', description: 'Flip the pair at position i, then ask whether the opponent wins from the new state.' },
  { id: 'reply', label: 'Opponent reply', description: 'The recursive answer for the opponent is known now.' },
  { id: 'win', label: 'Winning move', description: 'The opponent loses after this flip, so the current state is winning.' },
  { id: 'lose', label: 'No winning move', description: 'Every flip leaves the opponent a winning state, so the current state is losing.' },
  { id: 'done', label: 'Complete', description: 'Return whether the first player can force a win.' },
]

// Constraints used for presets (not checked against the local statement; see the report):
// 1 <= state.length <= 20 and the state contains only '+' and '-'.
export function parseInput(text) {
  const state = String(text ?? '').trim()
  if (!/^[+-]{1,20}$/.test(state)) throw new Error('Use only + and - characters, between 1 and 20 of them.')
  return state
}

export function buildTrace(start) {
  const frames = []
  const memo = new Map()
  const path = []
  const log = []
  const push = fields => frames.push({
    start, path: [...path], memoCount: memo.size, recent: log.slice(-6),
    state: null, move: null, next: null, result: null, ...fields,
  })
  const remember = (state, value) => {
    memo.set(state, value)
    log.push([state, value])
  }

  function canWin(state) {
    if (memo.has(state)) {
      const value = memo.get(state)
      push({ phase: 'memo', state, activeLine: 4, result: value, message: `“${state}” is already known: ${value ? 'winning' : 'losing'}.` })
      return value
    }
    push({ phase: 'enter', state, activeLine: 4, message: `Search “${state}”.` })
    path.push(state)
    for (let i = 0; i < state.length - 1; i += 1) {
      if (state[i] !== '+' || state[i + 1] !== '+') continue
      const next = state.slice(0, i) + '--' + state.slice(i + 2)
      push({ phase: 'try', state, move: i, next, activeLine: 7, message: `Flip positions ${i} and ${i + 1}: “${state}” → “${next}”.` })
      const opponentWins = canWin(next)
      push({ phase: 'reply', state, move: i, next, activeLine: 8, result: opponentWins, message: `After “${next}”, the opponent ${opponentWins ? 'wins' : 'loses'}.` })
      if (!opponentWins) {
        remember(state, true)
        path.pop()
        push({ phase: 'win', state, move: i, next, activeLine: 8, result: true, message: `Flip ${i} wins, so “${state}” is winning.` })
        return true
      }
    }
    remember(state, false)
    path.pop()
    push({ phase: 'lose', state, activeLine: 9, result: false, message: `No flip wins from “${state}”.` })
    return false
  }

  push({ phase: 'init', state: start, activeLine: 2, message: 'Start with an empty memo.' })
  const answer = canWin(start)
  push({ phase: 'done', state: start, activeLine: 10, result: answer,
    message: answer ? 'The first player can force a win.' : 'The first player cannot force a win.' })
  return { input: start, result: answer, frames }
}

export const code = [
  'FUNCTION canFirstPlayerWin(s)',
  '  memo ← empty map',
  '  FUNCTION canWin(state)',
  '    IF state IN memo THEN RETURN memo[state]',
  '    FOR i ← 0 TO length(state) − 2',
  '      IF state[i] and state[i+1] are both "+" THEN',
  '        nxt ← state with those two cells set to "-"',
  '        IF NOT canWin(nxt) THEN memo[state] ← true; RETURN true',
  '    memo[state] ← false; RETURN false',
  '  RETURN canWin(s)',
]

export const python = `def can_first_player_win(s):
    memo = {}
    def can_win(state):
        if state in memo:
            return memo[state]
        for i in range(len(state) - 1):
            if state[i] == '+' and state[i + 1] == '+':
                nxt = state[:i] + '--' + state[i + 2:]
                if not can_win(nxt):
                    memo[state] = True
                    return True
        memo[state] = False
        return False
    return can_win(s)`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 6, 6: 7, 7: 8, 8: 9, 9: 12, 10: 14 }
