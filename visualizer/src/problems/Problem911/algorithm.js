export function parseInput(text) {
  const v = JSON.parse(text)
  if (!v || typeof v !== 'object' || !Array.isArray(v.persons) || !Array.isArray(v.times) || !Array.isArray(v.queries)) throw new Error('Enter {"persons": [0,1,1], "times": [0,5,10], "queries": [3,12]}.')
  const { persons, times, queries } = v
  if (!persons.length || persons.length > 60 || persons.length !== times.length) throw new Error('persons and times must have the same length, 1 to 60 (capped for visualization).')
  if (persons.some(p => !Number.isInteger(p) || p < 0 || p > 1000)) throw new Error('persons must be integers between 0 and 1000.')
  if (times.some((t, i) => !Number.isInteger(t) || t < 0 || t > 1000000 || (i && t <= times[i - 1]))) throw new Error('times must be strictly increasing integers up to 1,000,000.')
  if (queries.length > 40 || queries.some(t => !Number.isInteger(t) || t < times[0] || t > 1000000)) throw new Error('queries must be at most 40 integers, each at least times[0] and at most 1,000,000.')
  return { persons: [...persons], times: [...times], queries: [...queries] }
}
export function buildTrace({ persons, times, queries }) {
  const leaders = []
  const counts = {}
  let lead = -1
  const frames = [{ phase: 'start', pythonLine: 4, activeLine: L('Process the votes'), vote: -1, leaders: [], counts: {}, qDone: 0, answers: [], compare: null,
    why: 'We process the votes in time order and record the leader after each one. Then every query only has to look up the leader at its time.', message: 'Process the votes in time order, recording who leads after each one. Ties go to the most recent vote.' }]
  for (let i = 0; i < persons.length; i++) {
    const p = persons[i]
    counts[p] = (counts[p] ?? 0) + 1
    const leadBefore = lead
    const takes = lead === -1 || counts[p] >= counts[lead]
    if (takes) lead = p
    leaders.push(lead)
    frames.push({ phase: 'vote', pythonLine: takes ? 10 : 9, activeLine: takes ? L('set lead to p') : L('if lead is -1'), vote: i, leaders: [...leaders], counts: { ...counts }, qDone: 0, answers: [],
      why: `Vote ${i} goes to person ${p}, who now has ${counts[p]} vote(s). ${leadBefore === -1 ? 'There is no leader yet, so this vote takes the lead.' : `The leader has ${counts[leadBefore]}.`} A tie goes to this newer vote, so the lead moves when ${p} has at least as many.`,
      compare: { left: { label: `Votes for ${p}`, value: counts[p] }, right: { label: 'Leader votes', value: leadBefore === -1 ? 0 : counts[leadBefore] }, op: takes ? '>=' : '<', verdict: takes ? 'At least as many, so the lead changes.' : 'Fewer, so the leader keeps the lead.' },
      message: `t=${times[i]}: person ${p} now has ${counts[p]} vote(s). ${takes ? `That ties or beats the leader, so ${p} leads.` : `The leader keeps the lead.`}` })
  }
  const answers = []
  queries.forEach((t, qi) => {
    let lo = 0, hi = times.length
    while (lo < hi) { const mid = (lo + hi) >> 1; if (times[mid] <= t) lo = mid + 1; else hi = mid }
    const i = lo - 1
    answers.push(leaders[i])
    frames.push({ phase: 'query', pythonLine: 12, activeLine: L('return the recorded leader'), vote: i, leaders: [...leaders], counts: { ...counts }, qIndex: qi, qDone: qi + 1, answers: [...answers],
      why: `Query t = ${t} asks who led at that time. Binary search finds the last vote at or before ${t}: index ${i}, time ${times[i]}. The leader recorded there is ${leaders[i]}.`,
      compare: { left: { label: 'Vote time used', value: times[i] }, right: { label: 'Query time', value: t }, op: '<=', verdict: 'The vote is not after the query, so it counts.' },
      message: `q(${t}): binary search finds the last vote at or before ${t}, index ${i} (time ${times[i]}); the leader then was ${leaders[i]}.` })
  })
  frames.push({ phase: 'done', pythonLine: 12, activeLine: L('return the recorded leader'), vote: -1, leaders: [...leaders], counts: { ...counts }, qDone: queries.length, qIndex: queries.length - 1, answers: [...answers], compare: null,
    why: `The loop stops here because every query has been answered. The answers, in order, are [${answers.join(', ')}].`, message: `Answers: [${answers.join(', ')}].` })
  return { input: { persons, times, queries }, leaders, result: answers, frames }
}
export const code = `Process the votes in time order, with lead set to -1 and no votes counted
for each vote i with person p
  add one to the vote count of p
  if lead is -1 or the count of p is at least the count of lead
    set lead to p
  record lead as the leader after vote i
for each query time t
  binary search for the last vote index i with times[i] <= t
  return the recorded leader at index i`.split('\n').map((text, index) => ({ line: index + 1, text }))
const L = s => code.findIndex(c => c.text.includes(s)) + 1

export const python = `from bisect import bisect_right

def top_voted_candidates(persons, times, queries):
    leaders = []
    counts = {}
    lead = -1
    for p in persons:
        counts[p] = counts.get(p, 0) + 1
        if lead == -1 or counts[p] >= counts[lead]:
            lead = p
        leaders.append(lead)
    return [leaders[bisect_right(times, t) - 1] for t in queries]`
