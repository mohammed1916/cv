// Fewest semesters when any course whose prerequisites are finished may run in a semester.
// Layered topological sort: each semester takes every course that is currently unlocked.
// If some course never unlocks, the prerequisites contain a cycle and the answer is -1.

const COURSE_LIMIT = 10
const RELATION_LIMIT = 15

export const phases = [
  { id: 'start', label: 'Start', description: 'Count the unmet prerequisites of each course.' },
  { id: 'unlock', label: 'Unlocked', description: 'Courses with no unmet prerequisites can run in this semester.' },
  { id: 'semester', label: 'Semester', description: 'Run every unlocked course and release the courses that depended on them.' },
  { id: 'done', label: 'Result', description: 'Return the number of semesters, or -1 if a course is never released.' },
]

export function parseInput(text) {
  let obj = text
  if (typeof obj === 'string') {
    try { obj = JSON.parse(obj) } catch { throw new Error('Use a JSON object with courses and relations.') }
  }
  if (!obj || typeof obj !== 'object' || !Number.isInteger(obj.courses) || !Array.isArray(obj.relations)) {
    throw new Error('Use an object with an integer courses and a list relations of [before, after].')
  }
  const { courses, relations } = obj
  if (courses < 1 || courses > COURSE_LIMIT) throw new Error(`courses must be from 1 to ${COURSE_LIMIT} in this visualization.`)
  if (relations.length > RELATION_LIMIT) throw new Error(`At most ${RELATION_LIMIT} relations in this visualization.`)
  for (const rel of relations) {
    if (!Array.isArray(rel) || rel.length !== 2) throw new Error('Each relation is [before, after].')
    if (!rel.every(c => Number.isInteger(c) && c >= 1 && c <= courses)) throw new Error('Relation entries are course numbers from 1 to courses.')
  }
  return { courses, relations }
}

export const code = `function minimumSemesters(courses, relations) {
  const indegree = Array(courses + 1).fill(0)
  const neededBy = Array.from({ length: courses + 1 }, () => [])
  for (const [before, after] of relations) {
    neededBy[before].push(after)
    indegree[after]++
  }
  let available = []
  for (let c = 1; c <= courses; c++) if (indegree[c] === 0) available.push(c)
  let semesters = 0
  let finished = 0
  while (available.length) {
    semesters++
    const upcoming = []
    for (const c of available) {
      finished++
      for (const d of neededBy[c]) {
        indegree[d]--
        if (indegree[d] === 0) upcoming.push(d)
      }
    }
    available = upcoming
  }
  return finished === courses ? semesters : -1
}`.split('\n').map((text, index) => ({ line: index + 1, text }))

export const python = `def minimum_semesters(courses, relations):
    indegree = [0] * (courses + 1)
    needed_by = [[] for _ in range(courses + 1)]
    for before, after in relations:
        needed_by[before].append(after)
        indegree[after] += 1
    available = [c for c in range(1, courses + 1) if indegree[c] == 0]
    semesters = finished = 0
    while available:
        semesters += 1
        upcoming = []
        for c in available:
            finished += 1
            for d in needed_by[c]:
                indegree[d] -= 1
                if indegree[d] == 0:
                    upcoming.append(d)
        available = upcoming
    return semesters if finished == courses else -1
`

const P = text => python.split('\n').findIndex(line => line.includes(text)) + 1

export function buildTrace(input) {
  const { courses, relations } = parseInput(input)
  const indegree = Array(courses + 1).fill(0)
  const neededBy = Array.from({ length: courses + 1 }, () => [])
  for (const [before, after] of relations) {
    neededBy[before].push(after)
    indegree[after]++
  }
  const counts = () => Object.fromEntries(indegree.slice(1).map((c, i) => [i + 1, c]))
  const frames = [{
    phase: 'start', activeLine: 2, pythonLine: P('indegree = [0]'),
    why: 'We repeat semester by semester until no course is ready. First, count how many prerequisites each course still waits for. A course with a count of zero can run in the first semester.',
    compare: null,
    message: 'Count how many unfinished prerequisites each course has.',
    snapshot: { unmet: counts(), available: [], semester: 0, finished: [], current: [] },
  }]
  let available = []
  for (let c = 1; c <= courses; c++) if (indegree[c] === 0) available.push(c)
  let semesters = 0
  const finished = []
  while (available.length) {
    semesters++
    frames.push({
      phase: 'unlock', activeLine: 12, pythonLine: P('available = [c for'),
      why: `The loop runs again because ${available.length} course${available.length === 1 ? ' is' : 's are'} ready. Semester ${semesters} takes exactly the courses whose unmet count is zero: ${available.join(', ')}.`,
      compare: { left: { label: 'Ready courses', value: available.length }, right: { label: 'Needed to continue', value: 1 }, op: '>=', verdict: 'At least one course is ready, so this semester runs.' },
      message: `Semester ${semesters}: courses ${available.join(', ')} have no unmet prerequisites.`,
      snapshot: { unmet: counts(), available: [...available], semester: semesters, finished: [...finished], current: [...available] },
    })
    const upcoming = []
    for (const c of available) {
      finished.push(c)
      for (const d of neededBy[c]) {
        indegree[d]--
        if (indegree[d] === 0) upcoming.push(d)
      }
    }
    frames.push({
      phase: 'semester', activeLine: 19, pythonLine: P('for d in needed_by'),
      why: upcoming.length
        ? `Each finished course lowers the unmet count of the courses that need it. ${upcoming.join(', ')} reached zero, so they are ready for semester ${semesters + 1}.`
        : `Each finished course lowers the unmet count of the courses that need it. None reached zero, so there is no new layer.`,
      compare: null,
      message: upcoming.length ? `Finishing semester ${semesters} unlocks ${upcoming.join(', ')} for the next semester.` : `Finishing semester ${semesters} unlocks nothing new.`,
      snapshot: { unmet: counts(), available: [...upcoming], semester: semesters, finished: [...finished], current: [...available] },
    })
    available = upcoming
  }
  const result = finished.length === courses ? semesters : -1
  frames.push({
    phase: 'done', activeLine: 24, pythonLine: P('return semesters if'),
    why: `The loop stops here because no course is left to unlock. ${finished.length} of ${courses} courses finished, and the final check decides the answer.`,
    compare: { left: { label: 'Finished courses', value: finished.length }, right: { label: 'Total courses', value: courses }, op: finished.length === courses ? '=' : '≠', verdict: finished.length === courses ? 'Every course finished, so return the semester count.' : 'Some course never unlocked, so the answer is -1.' },
    message: result === -1 ? `Only ${finished.length} of ${courses} courses could be finished, so the prerequisites form a cycle.` : `All ${courses} courses are finished in ${result} semester${result === 1 ? '' : 's'}.`,
    snapshot: { unmet: counts(), available: [], semester: semesters, finished: [...finished], current: [] },
  })
  return { input: { courses, relations }, result, frames }
}
