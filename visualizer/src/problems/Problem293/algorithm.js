// Scan every adjacent pair; each "++" pair yields one next state with that pair turned into "--".
export const phases = [
  { id: 'init', label: 'Start', description: 'Start with an empty list of next states.' },
  { id: 'process', label: 'Scan pair', description: 'Check the adjacent pair at position i. Only two plus signs can flip.' },
  { id: 'flip', label: 'Record state', description: 'The pair is "++", so flip it to "--" and record the new state.' },
  { id: 'done', label: 'Complete', description: 'Return every state reachable by one flip.' },
]

// Constraints used for presets (not checked against the local statement; see the report):
// 1 <= state.length <= 500 and the state contains only '+' and '-'.
export function parseInput(text) {
  const state = String(text ?? '').trim()
  if (!/^[+-]{1,500}$/.test(state)) throw new Error('Use only + and - characters, between 1 and 500 of them.')
  return state
}

export function buildTrace(state) {
  const frames = []
  const output = []
  const push = fields => frames.push({ state, output: [...output], index: null, flipped: null, result: null, ...fields })

  push({ phase: 'init', activeLine: 2, compare: null,
    why: `We do this step and repeat it until every adjacent pair in “${state}” has been checked. The result starts empty.`,
    message: `Scan “${state}” for adjacent plus signs.` })
  for (let index = 0; index < state.length - 1; index += 1) {
    const pair = state.slice(index, index + 2)
    const plusCount = [...pair].filter(ch => ch === '+').length
    const compare = { left: { label: `Plus signs at ${index} and ${index + 1}`, value: plusCount }, right: { label: 'Needed', value: 2 }, op: plusCount === 2 ? '=' : '≠',
      verdict: plusCount === 2 ? 'Both are plus, so this pair can flip.' : 'Not both plus, so this pair cannot flip.' }
    if (pair !== '++') {
      push({ phase: 'process', index, activeLine: 4, compare,
        why: `Positions ${index} and ${index + 1} hold “${pair}”, which has ${plusCount} plus sign${plusCount === 1 ? '' : 's'}. A move needs 2, so this pair gives no next state.`,
        message: `Positions ${index} and ${index + 1} are “${pair}”: skip.` })
      continue
    }
    push({ phase: 'process', index, activeLine: 4, compare,
      why: `Positions ${index} and ${index + 1} hold “++”, which has 2 plus signs. That is exactly what a move needs, so this pair is a legal flip.`,
      message: `Positions ${index} and ${index + 1} are “++”: a legal flip.` })
    const next = state.slice(0, index) + '--' + state.slice(index + 2)
    output.push(next)
    push({ phase: 'flip', index, flipped: next, activeLine: 5, compare: null,
      why: `Turning positions ${index} and ${index + 1} into “--” gives the state “${next}”. It is recorded as one next state, and the scan continues.`,
      message: `Record ${next}.` })
  }
  push({ phase: 'done', activeLine: 6, result: [...output], compare: null,
    why: state.length < 2
      ? 'The loop stops here because a single sign has no neighbour, so there are no pairs. The result stays empty.'
      : output.length === 0
        ? `The loop stops here because position ${state.length - 2} was the last pair to check. No pair was “++”, so the result stays empty.`
        : `The loop stops here because position ${state.length - 2} was the last pair to check. Every “++” pair has been recorded, giving ${output.length} next state(s).`,
    message: output.length === 0 ? 'No adjacent “++” pair, so there is no legal move.' : `${output.length} next state(s).` })
  return { input: state, result: [...output], frames }
}

export const code = [
  'FUNCTION generatePossibleNextMoves(state)',
  '  result ← empty list',
  '  FOR i ← 0 TO length(state) − 2',
  '    IF state[i] and state[i+1] are both "+" THEN',
  '      APPEND state with positions i and i+1 set to "-" TO result',
  '  RETURN result',
]

export const python = `def generate_possible_next_moves(state):
    result = []
    for i in range(len(state) - 1):
        if state[i] == '+' and state[i + 1] == '+':
            result.append(state[:i] + '--' + state[i + 2:])
    return result`

// Pseudocode line -> Python line for every line a frame highlights.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 4, 5: 5, 6: 6 }
