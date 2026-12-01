// Independently written teaching model. The sample inputs are invented for this visualization.
export const code = [
  'function camelMatch(queries, pattern):',
  '  answer = []',
  '  for query in queries:',
  '    answer.push(matches(query, pattern))',
  '  return answer',
  '',
  'function matches(query, pattern):',
  '  j = 0',
  '  for ch in query:',
  '    if j < length(pattern) and ch == pattern[j]: j = j + 1',
  '    else if ch is uppercase: return false',
  '  return j == length(pattern)',
].map((text, index) => ({ line: index + 1, text }))

export const python = `def camel_match(queries, pattern):
    answer = []
    for query in queries:
        answer.append(matches(query, pattern))
    return answer

def matches(query, pattern):
    j = 0
    for ch in query:
        if j < len(pattern) and ch == pattern[j]:
            j += 1
        elif ch.isupper():
            return False
    return j == len(pattern)`

const PSEUDO = code.map(line => line.text)
const PY_LINES = python.split('\n')
function lineOf(lines, key) {
  const index = lines.findIndex(text => text.includes(key))
  if (index < 0) throw new Error(`Missing line: ${key}`)
  return index + 1
}
const frame = (phase, pseudoKey, pyKey, message, snapshot, why, compare = null) => ({
  phase,
  activeLine: lineOf(PSEUDO, pseudoKey),
  pythonLine: lineOf(PY_LINES, pyKey),
  message,
  snapshot,
  why,
  compare,
})

export const phases = [
  { id: 'start', label: 'Start', description: 'Prepare an empty answer list and a pattern pointer at zero.' },
  { id: 'inspect', label: 'Read a character', description: 'Move through one query, one character at a time.' },
  { id: 'update', label: 'Match or skip', description: 'Advance the pattern on a match, skip lowercase letters, or reject an unmatched capital.' },
  { id: 'done', label: 'Result', description: 'Return one boolean per query.' },
]

export const inputLabel = 'JSON object with queries and pattern, for example {"queries":["ApplePie"],"pattern":"AP"}'
export const complexity = 'O(total query length) per pattern check, with a single left-to-right pass over each query. The visualizer accepts up to 12 queries of up to 24 letters.'
export const examples = [
  { label: 'Two capital pivots', input: '{"queries":["MonBox","MaskBlock","MeBtBx","MB","bMB"],"pattern":"MB"}' },
  { label: 'Inserted lowercase', input: '{"queries":["FooBarTest","FootBall","FrameBuffer"],"pattern":"FB"}' },
  { label: 'Unmatched capital', input: '{"queries":["AbCd","ABcd"],"pattern":"AC"}' },
  { label: 'Pattern exhausted early', input: '{"queries":["Mon","MonX"],"pattern":"MX"}' },
  { label: 'Single letter query', input: '{"queries":["A"],"pattern":"A"}' },
  { label: 'Equal queries repeat', input: '{"queries":["AB","AB","AB"],"pattern":"AB"}' },
  { label: 'Longest allowed pattern', input: '{"queries":["ABCDEFGHIJKLMNOPQRSTUVWX","aAbBcCdDeEfFgGhHiIjJkK","abcdefghijklmnopqrstuvwx"],"pattern":"ABCDEFGHIJKLMNOPQRSTUVWX"}' },
  { label: 'Long run: 12 queries', input: '{"queries":["oUPUXeLftafFxDECf","cOjhVeJRKEOjcSNSF","aLDwaJlQsEcDAUqq","dVXzgoUpgEQmlr","msjObDnQPMYhJig","xyxVcDeoE","keDACrFMXIEiafqBA","CBPpcWRuRBFTcBIHtKw","QlYddAAHppwMnoh","XjOsWsXzTKAR","haiblYLWXa","UmYaoijUmMi"],"pattern":"Ab"}' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || typeof input !== 'object' || !Array.isArray(input.queries) || typeof input.pattern !== 'string') {
    throw new Error('Use {"queries": [...], "pattern": "..."}.')
  }
  if (input.queries.length < 1 || input.queries.length > 12) throw new Error('Use between 1 and 12 queries.')
  const letters = /^[A-Za-z]{1,24}$/
  if (!input.pattern.match(letters)) throw new Error('The pattern must be 1 to 24 letters.')
  for (const query of input.queries) {
    if (typeof query !== 'string' || !letters.test(query)) throw new Error('Each query must be 1 to 24 letters.')
  }
  return { queries: [...input.queries], pattern: input.pattern }
}

const isCapital = ch => ch >= 'A' && ch <= 'Z'

export function buildTrace({ queries, pattern }) {
  const frames = []
  const answer = []
  frames.push(frame('start', 'answer = []', 'answer = []', `Start with pattern ${pattern}.`, { pattern, answer: [] },
    `The pattern ${pattern} is the fixed string every query is compared against. Nothing has been checked yet.`, null))
  queries.forEach((query, queryIndex) => {
    frames.push(frame('inspect', 'for query in queries', 'for query in queries', `Check query ${queryIndex + 1}: ${query}.`, { pattern, query, answer: [...answer] },
      `Each query is checked on its own from the start of the pattern, so the pattern pointer restarts at 0 for ${query}.`, null))
    let j = 0
    let verdict = null
    let scannedAll = true
    for (let index = 0; index < query.length && verdict === null; index++) {
      const ch = query[index]
      const expected = j < pattern.length ? pattern[j] : '(none)'
      const readCompare = {
        left: { label: 'Query letter', value: ch },
        right: { label: 'Pattern letter', value: expected },
        op: '==',
        verdict: ch === expected ? 'Equal, so this letter matches the next pattern letter.'
          : (isCapital(ch) ? 'Not equal, and it is a capital, so this query fails.' : 'Not equal, and it is lowercase, so it can be skipped.'),
      }
      frames.push(frame('inspect', 'for ch in query', 'for ch in query', `Read ${ch} with pattern position ${j}.`, { pattern, query, index, j, answer: [...answer] },
        `Letter ${index + 1} of ${query} is ${ch}. The next pattern letter to match is ${expected}.`, readCompare))
      if (j < pattern.length && ch === pattern[j]) {
        j += 1
        frames.push(frame('update', 'j = j + 1', 'j += 1', `${ch} matches pattern letter ${j}.`, { pattern, query, index, j, answer: [...answer] },
          `${ch} is the next pattern letter, so the pattern pointer advances to ${j} of ${pattern.length}.`, null))
      } else if (ch >= 'A' && ch <= 'Z') {
        verdict = false
        frames.push(frame('update', 'else if ch is uppercase', 'elif ch.isupper()', `${ch} is an unmatched capital, so this query fails.`, { pattern, query, index, j, answer: [...answer] },
          `${ch} is a capital, and capitals cannot be inserted. The pattern needed ${expected} here, so the query cannot match.`, null))
        frames.push(frame('update', 'return false', 'return False', 'Return false for this query.', { pattern, query, index, j, answer: [...answer] },
          'A capital that does not match ends the check, so the query is answered false without reading the rest.', null))
      } else {
        frames.push(frame('update', 'else if ch is uppercase', 'elif ch.isupper()', `${ch} is lowercase, so it can be skipped.`, { pattern, query, index, j, answer: [...answer] },
          `${ch} is lowercase and is not the next pattern letter, so it is an inserted letter and the pointer stays at ${j}.`, null))
      }
    }
    if (verdict === null) verdict = j === pattern.length
    else scannedAll = false
    frames.push(frame('update', 'for ch in query', 'for ch in query', scannedAll ? `The loop stops here because every letter of ${query} has been read.` : `The loop stops here because ${query} already failed.`,
      { pattern, query, j, answer: [...answer] },
      scannedAll ? `The last letter is read, so the pattern pointer ${j} is compared with the pattern length next.` : 'The failing capital ended the scan early, so the remaining letters are not read.', null))
    answer.push(verdict)
    frames.push(frame('update', 'answer.push(matches', 'answer.append(matches', `${query} ${verdict ? 'can' : 'cannot'} be formed from ${pattern}.`, { pattern, query, j, answer: [...answer] },
      verdict ? `All ${pattern.length} pattern letters were matched in order, so the answer is true.` : 'The query did not match, so its answer is false.',
      scannedAll ? {
        left: { label: 'Pattern letters matched', value: j },
        right: { label: 'Pattern length', value: pattern.length },
        op: '==',
        verdict: `${j} ${j === pattern.length ? 'equals' : 'does not equal'} ${pattern.length}, so the query is ${verdict ? 'a match' : 'not a match'}.`,
      } : null))
  })
  frames.push(frame('done', 'return answer', 'return answer', 'Every query has been checked.', { pattern, answer: [...answer], result: [...answer] },
    'Each query has its own boolean, in the same order as the query list.', null))
  return { input: { queries, pattern }, result: answer, frames }
}
