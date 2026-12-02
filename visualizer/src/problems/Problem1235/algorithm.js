export function parseInput(text) {
  const obj = JSON.parse(text)
  if (!obj || typeof obj !== 'object' || !Array.isArray(obj.startTime) || !Array.isArray(obj.endTime) || !Array.isArray(obj.profit)) {
    throw new Error('Use {"startTime": [...], "endTime": [...], "profit": [...]} with equal-length arrays.')
  }
  const n = obj.startTime.length
  if (n < 1 || n > 10) throw new Error('Use 1 to 10 jobs.')
  if (obj.endTime.length !== n || obj.profit.length !== n) throw new Error('startTime, endTime and profit must have the same length.')
  for (let i = 0; i < n; i++) {
    const s = obj.startTime[i]
    const e = obj.endTime[i]
    const p = obj.profit[i]
    if (![s, e, p].every(Number.isInteger)) throw new Error('Times and profits are integers.')
    if (s < 0 || e > 20 || s >= e) throw new Error('Each job needs 0 <= start < end <= 20.')
    if (p < 1 || p > 100) throw new Error('Each profit is an integer from 1 to 100.')
  }
  return { startTime: obj.startTime, endTime: obj.endTime, profit: obj.profit }
}

export function buildTrace(input) {
  const { startTime, endTime, profit } = input
  const jobs = startTime.map((start, i) => ({ start, end: endTime[i], profit: profit[i] })).sort((a, b) => a.end - b.end)
  const n = jobs.length
  const best = [0]
  const frames = [{ phase: 'start', activeLine: L('jobs.sort('), pythonLine: PY('jobs = sorted'), k: 0, p: null, take: null, skip: null, best: [0], message: 'Sort the jobs by end time. best[k] is the most profit from the first k jobs.', why: 'Jobs are handled in end-time order, so every job that could come before a given job is already decided when that job is reached.', compare: null }]
  for (let k = 1; k <= n; k++) {
    const job = jobs[k - 1]
    let p = 0
    while (p < k - 1 && jobs[p].end <= job.start) p++
    const take = job.profit + best[p]
    const skip = best[k - 1]
    best[k] = Math.max(take, skip)
    frames.push({ phase: 'job', activeLine: L('best[k] = Math.max'), pythonLine: PY('best[k] = max'), k, p, take, skip, best: best.slice(), jobs: jobs.slice(0, k), message: `Job ${k} (${job.start} to ${job.end}, profit ${job.profit}): ${p} earlier jobs end by its start. Take ${take}, skip ${skip}, keep ${best[k]}.`,
    why: 'Skipping job k keeps the best of the first k-1 jobs. Taking it adds its profit to the best among the p jobs that finish before it starts.',
    compare: { left: { label: 'Take', value: take }, right: { label: 'Skip', value: skip }, op: take >= skip ? '>=' : '<',
      verdict: take >= skip ? 'Taking job k is at least as good, so it is kept.' : 'Skipping job k is better, so the skip value is kept.' } })
  }
  frames.push({ phase: 'done', activeLine: L('return best[n]'), pythonLine: PY('return best[n]'), k: n, p: null, take: null, skip: null, best: best.slice(), message: `Maximum profit: ${best[n]}.`, why: 'Every job has been decided, so the last entry of best is the maximum profit.', compare: null })
  return { input, jobs, result: best[n], frames }
}

export const code = `function jobScheduling(startTime, endTime, profit) {
  const jobs = startTime.map((start, i) => ({ start, end: endTime[i], profit: profit[i] }))
  jobs.sort((a, b) => a.end - b.end)
  const n = jobs.length
  const best = Array(n + 1).fill(0)
  for (let k = 1; k <= n; k++) {
    const job = jobs[k - 1]
    let p = 0
    while (p < k - 1 && jobs[p].end <= job.start) p++
    best[k] = Math.max(best[k - 1], job.profit + best[p])
  }
  return best[n]
}`

export const python = `def job_scheduling(startTime, endTime, profit):
    jobs = sorted(zip(endTime, startTime, profit))
    n = len(jobs)
    best = [0] * (n + 1)
    for k in range(1, n + 1):
        end, start, value = jobs[k - 1]
        p = 0
        while p < k - 1 and jobs[p][0] <= start:
            p += 1
        best[k] = max(best[k - 1], value + best[p])
    return best[n]
`

const L = s => {
  const index = code.split('\n').findIndex(line => line.includes(s))
  if (index < 0) throw new Error('Missing solution line: ' + s)
  return index + 1
}

const PY = (s, nth = 0) => {
  let hits = -1
  const i = python.split('\n').findIndex(line => line.includes(s) && ++hits === nth)
  if (i < 0) throw new Error(`no Python line: ${s}`)
  return i + 1
}
