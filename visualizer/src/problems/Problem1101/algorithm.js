// Own union-find walkthrough. The sample logs are invented for this visualization.
const CODE_TEXT = `function earliestFullLink(n, logs) {
  const sorted = [...logs].sort((x, y) => x[0] - y[0])
  const parent = Array.from({ length: n }, (_, i) => i)
  const find = x => { while (parent[x] !== x) x = parent[x]; return x }
  let groups = n
  for (const [time, a, b] of sorted) {
    const ra = find(a)
    const rb = find(b)
    if (ra !== rb) {
      parent[ra] = rb
      groups--
    }
    if (groups === 1) return time
  }
  return -1
}`

export const python = `def earliest_full_link(n, logs):
    logs = sorted(logs)
    parent = list(range(n))
    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x
    groups = n
    for time, a, b in logs:
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[ra] = rb
            groups -= 1
        if groups == 1:
            return time
    return -1`

const PY = python.split('\n')
export const code = CODE_TEXT.split('\n').map((text, index) => ({ line: index + 1, text }))

const STEP = {
  start: ['const parent = Array.from', 'parent = list('],
  pick: ['for (const [time, a, b]', 'for time, a, b'],
  find: ['const ra = find(a)', 'ra, rb = find'],
  merge: ['parent[ra] = rb', 'parent[ra] = rb'],
  skip: ['if (ra !== rb)', 'if ra != rb'],
  done: ['return time', 'return time'],
  none: ['return -1', 'return -1'],
}
function lineOf(lines, key) {
  const index = lines.findIndex(line => line.includes(key))
  if (index < 0) throw new Error(`Missing line: ${key}`)
  return index + 1
}
const frame = (phase, step, message, snapshot, narration = {}) => ({
  phase,
  activeLine: lineOf(CODE_TEXT.split('\n'), STEP[step][0]),
  pythonLine: lineOf(PY, STEP[step][1]),
  message,
  snapshot,
  ...narration,
})

export const phases = [
  { id: 'start', label: 'Start', description: 'Every person begins as a separate group.' },
  { id: 'inspect', label: 'Inspect', description: 'Find the group of each person in the next log.' },
  { id: 'update', label: 'Merge', description: 'Join two different groups and reduce the group count.' },
  { id: 'done', label: 'Result', description: 'The first time one group remains is the answer.' },
]

export const inputLabel = 'JSON with n and logs as [time, a, b] triples, e.g. {"n":3,"logs":[[5,0,1],[2,1,2]]}'
export const complexity = 'O(m log m + m α(n)) time for sorting and union-find operations, where m is the number of logs. The visualizer accepts up to 8 people and 12 logs.'
export const examples = [
  { label: 'Sample', input: '{"n":4,"logs":[[30,0,1],[10,2,3],[50,1,2],[70,0,3]]}' },
  { label: 'Isolated person', input: '{"n":3,"logs":[[1,0,1],[2,0,1]]}' },
  { label: 'Two people', input: '{"n":2,"logs":[[9,1,0]]}' },
  { label: 'Simultaneous logs', input: '{"n":3,"logs":[[5,0,1],[5,1,2]]}' },
  { label: 'Largest time value', input: '{"n":2,"logs":[[1000000,1,0]]}' },
  { label: 'Never joins into one group', input: '{"n":4,"logs":[[1,0,1],[2,2,3]]}' },
  { label: 'Long run: 8 people, 12 logs', input: '{"n":8,"logs":[[25104,7,6],[10991,4,5],[10002,5,6],[5096,1,0],[10369,0,1],[28414,3,5],[23899,3,0],[28137,0,4],[1901,0,5],[3946,1,7],[31890,1,0],[11636,0,1]]}' },
]

export function parseInput(text) {
  const input = JSON.parse(text)
  if (!input || !Number.isInteger(input.n) || !Array.isArray(input.logs)) throw new Error('Use {"n":people,"logs":[[time,a,b],...]}.')
  if (input.n < 2 || input.n > 8) throw new Error('Use 2 to 8 people for the visualization.')
  if (input.logs.length > 12) throw new Error('Use at most 12 logs.')
  const logs = input.logs.map(log => {
    if (!Array.isArray(log) || log.length !== 3 || !log.every(Number.isInteger)) throw new Error('Each log must be [time, a, b] with integers.')
    const [time, a, b] = log
    if (time < 0 || time > 1000000) throw new Error('Times must be from 0 to 1000000.')
    if (a < 0 || b < 0 || a >= input.n || b >= input.n) throw new Error('People are numbered from 0 to n-1.')
    if (a === b) throw new Error('A log must connect two different people.')
    return [time, a, b]
  })
  return { n: input.n, logs }
}

export function buildTrace(input) {
  const { n } = input
  const logs = [...input.logs].sort((x, y) => x[0] - y[0])
  const parent = Array.from({ length: n }, (_, i) => i)
  const find = x => { while (parent[x] !== x) x = parent[x]; return x }
  let groups = n
  const groupsOf = () => {
    const members = new Map()
    for (let i = 0; i < n; i++) {
      const root = find(i)
      if (!members.has(root)) members.set(root, [])
      members.get(root).push(i)
    }
    return [...members.values()]
  }
  const snap = extra => ({ n, groups, parent: [...parent], clusters: groupsOf(), ...extra })
  const frames = [frame('start', 'start', `${n} people start in ${n} separate groups.`, snap(), { why: `We do this step and repeat it, log by log in time order, until one group remains. Each log joins two groups or does nothing. Here all ${n} people are alone, so there are ${n} groups.` })]
  let result = -1
  for (const [time, a, b] of logs) {
    const ra = find(a)
    const rb = find(b)
    frames.push(frame('inspect', 'find', `At time ${time}, person ${a} is in group ${ra} and person ${b} is in group ${rb}.`, snap({ time, a, b }), {
      why: `The log at time ${time} links person ${a} and person ${b}. Their group roots are ${ra} and ${rb}; only different roots mean the groups must be joined.`,
      compare: { left: { label: 'Group of person ' + a, value: ra }, right: { label: 'Group of person ' + b, value: rb }, op: ra !== rb ? '≠' : '=', verdict: ra !== rb ? 'Different groups, so they will merge.' : 'Same group already, so nothing changes.' } }))
    if (ra !== rb) {
      parent[ra] = rb
      groups -= 1
      frames.push(frame('update', 'merge', `Merge the two groups. ${groups} group${groups === 1 ? '' : 's'} remain.`, snap({ time, a, b }), {
        why: `Group ${ra} is attached under group ${rb}, so the number of groups drops by one to ${groups}.` }))
    } else {
      frames.push(frame('inspect', 'skip', `They are already together; this friendship changes nothing.`, snap({ time, a, b }), {
        why: `Persons ${a} and ${b} already share a group, so this log does not reduce the count of ${groups}.` }))
    }
    if (groups === 1) {
      result = time
      frames.push(frame('done', 'done', `One group remains at time ${time}; that is the earliest answer.`, snap({ time }), {
        why: `The loop stops here because one group remains at time ${time}. Later logs cannot give an earlier answer, so the search is over.`,
        compare: { left: { label: 'Groups', value: groups }, right: { label: 'Target', value: 1 }, op: '=', verdict: 'The loop returns this time immediately.' } }))
      return { input, result, frames }
    }
  }
  frames.push(frame('done', 'none', 'Logs end with more than one group, so return -1.', snap(), {
    why: `Every log has been read and ${groups} groups remain, so no time connects everyone. The answer is -1.`,
    compare: { left: { label: 'Groups', value: groups }, right: { label: 'Target', value: 1 }, op: '>', verdict: 'More than one group, so the answer is -1.' } }))
  return { input, result, frames }
}
