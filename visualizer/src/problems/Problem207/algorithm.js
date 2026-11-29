// Depth-first search with three states per course: 0 unvisited, 1 in progress, 2 finished.
// Reaching an in-progress course means a prerequisite path loops back, so the courses cannot all be finished.
// Official constraints (checked against the local statement archive): 1 <= numCourses <= 2000,
// 0 <= prerequisites.length <= 5000, each pair has two course numbers in range, and pairs are unique.
// Visual limits (not solver limits): this page traces up to VISUAL_COURSE_LIMIT courses and VISUAL_PAIR_LIMIT pairs.
export const VISUAL_COURSE_LIMIT = 12
export const VISUAL_PAIR_LIMIT = 20

export const phases = [
  { id: 'init', label: 'Start', description: 'Ask whether every course can be finished.' },
  { id: 'build', label: 'Add prerequisite', description: 'Each pair [course, prerequisite] is an edge from the course to the course it needs first.' },
  { id: 'start', label: 'Start search', description: 'Begin a depth-first search from the next course that is not finished.' },
  { id: 'visit', label: 'Visit course', description: 'Check the course state. Unvisited courses become in progress.' },
  { id: 'explore', label: 'Follow prerequisite', description: 'Walk one prerequisite edge and search from the course it points to.' },
  { id: 'finish', label: 'Finish course', description: 'All of its prerequisites are finished, so the course becomes finished.' },
  { id: 'cycle', label: 'Cycle', description: 'The search reached an in-progress course, so there is a cycle.' },
  { id: 'done', label: 'Complete', description: 'Report the answer.' },
]

// Input: line 1 is numCourses, line 2 is the prerequisite pairs as a JSON array.
export function parseInput(text) {
  const lines = String(text ?? '').replace(/\r/g, '').split('\n').map(line => line.trim()).filter(Boolean)
  if (lines.length !== 2) throw new Error('Enter numCourses on line 1 and the pairs as a JSON array on line 2.')
  const numCourses = Number(lines[0])
  if (!Number.isInteger(numCourses) || numCourses < 1) throw new Error('numCourses must be a positive whole number.')
  let prerequisites
  try {
    prerequisites = JSON.parse(lines[1])
  } catch {
    throw new Error('The pairs must be a JSON array of [course, prerequisite] pairs.')
  }
  if (!Array.isArray(prerequisites) || !prerequisites.every(pair => Array.isArray(pair) && pair.length === 2 && pair.every(Number.isInteger))) {
    throw new Error('The pairs must be a JSON array of [course, prerequisite] pairs.')
  }
  if (numCourses > VISUAL_COURSE_LIMIT) throw new Error(`This visual traces up to ${VISUAL_COURSE_LIMIT} courses. The official limit is 2,000.`)
  if (prerequisites.length > VISUAL_PAIR_LIMIT) throw new Error(`This visual traces up to ${VISUAL_PAIR_LIMIT} pairs. The official limit is 5,000.`)
  if (!prerequisites.every(([course, prereq]) => course >= 0 && course < numCourses && prereq >= 0 && prereq < numCourses)) {
    throw new Error('Course numbers must be from 0 to numCourses - 1.')
  }
  const seen = new Set()
  for (const [course, prereq] of prerequisites) {
    const key = `${course},${prereq}`
    if (seen.has(key)) throw new Error('Each prerequisite pair must be unique.')
    seen.add(key)
  }
  return { numCourses, prerequisites }
}

export function buildTrace({ numCourses, prerequisites }) {
  const frames = []
  const graph = Array.from({ length: numCourses }, () => [])
  const state = Array(numCourses).fill(0)
  const stack = []
  const finished = []
  const added = []
  // Each frame copies the state, so a frame never shows a later state.
  const snap = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    numCourses,
    node: extra.node ?? null,
    next: extra.next ?? null,
    state: [...state],
    stack: [...stack],
    finished: [...finished],
    added: added.map(([course, prereq]) => ({ course, prereq })),
    result: extra.result ?? null,
    why: extra.why ?? null,
    compare: extra.compare ?? null,
  })

  snap('init', 1, `Can all ${numCourses} courses be finished?`, { why: 'The question asks whether the prerequisite pairs contain a loop that blocks some course.' })
  for (const [course, prereq] of prerequisites) {
    graph[course].push(prereq)
    added.push([course, prereq])
    snap('build', 3, `Course ${course} needs course ${prereq} first, so add that prerequisite.`, { why: 'Each pair is a rule that one course must wait for another, so it becomes a directed edge.' })
  }
  snap('build', 4, 'Every course starts unvisited.', { why: 'Before the search, every course has state 0, meaning it has not been visited yet.' })

  function visit(node) {
    if (state[node] === 2) {
      snap('visit', 6, `Course ${node} is already finished, so there is nothing to redo.`, { node, why: 'A finished course was already checked, so the search does not need to repeat its work.', compare: { left: { label: `State of course ${node}`, value: state[node] }, right: { label: 'Finished', value: 2 }, op: '=', verdict: 'It is finished, so skip it.' } })
      return true
    }
    if (state[node] === 1) {
      snap('cycle', 7, `Course ${node} is still in progress, so a prerequisite path loops back to it.`, { node, why: 'Reaching a course that is still in progress means the path returned to itself, which is a cycle.', compare: { left: { label: `State of course ${node}`, value: state[node] }, right: { label: 'In progress', value: 1 }, op: '=', verdict: 'It is still in progress, so the path loops back.' } })
      return false
    }
    state[node] = 1
    stack.push(node)
    snap('visit', 8, `Mark course ${node} as in progress.`, { node, why: 'An unvisited course is marked in progress before its prerequisites are searched.' })
    for (const next of graph[node]) {
      snap('explore', 9, `Follow the prerequisite from course ${node} to course ${next}.`, { node, next, why: 'The course cannot finish until each prerequisite finishes, so the search must follow this prerequisite first.' })
      if (!visit(next)) return false
    }
    stack.pop()
    state[node] = 2
    finished.push(node)
    snap('finish', 11, `All prerequisites of course ${node} are finished, so mark it finished.`, { node, why: 'Every prerequisite returned without a cycle, so this course can be recorded as finished.' })
    return true
  }

  for (let course = 0; course < numCourses; course++) {
    snap('start', 13, `Search from course ${course}.`, { node: course, why: 'The outer loop searches every course, including ones not reached from earlier searches.' })
    if (!visit(course)) {
      snap('done', 7, 'Cycle found, so not all courses can be finished.', { node: course, result: false, why: 'A cycle means the prerequisites cannot all be met, so the answer is false.' })
      return { input: { numCourses, prerequisites }, result: false, frames }
    }
  }
  snap('done', 15, 'No cycle was found, so every course can be finished.', { result: true, why: 'Every course finished without a cycle, so all of them can be completed.' })
  return { input: { numCourses, prerequisites }, result: true, frames }
}

export const code = [
  'FUNCTION canFinish(numCourses, prerequisites)',
  '  graph ← numCourses empty lists',
  '  FOR EACH [course, prereq] IN prerequisites: APPEND prereq TO graph[course]',
  '  state ← numCourses zeros (0 unvisited, 1 in progress, 2 finished)',
  '  FUNCTION visit(node)',
  '    IF state[node] = 2 THEN RETURN TRUE',
  '    IF state[node] = 1 THEN RETURN FALSE',
  '    state[node] ← 1',
  '    FOR EACH next IN graph[node]',
  '      IF NOT visit(next) THEN RETURN FALSE',
  '    state[node] ← 2',
  '    RETURN TRUE',
  '  FOR course FROM 0 TO numCourses − 1',
  '    IF NOT visit(course) THEN RETURN FALSE',
  '  RETURN TRUE',
]

export const python = `def can_finish(num_courses, prerequisites):
    graph = [[] for _ in range(num_courses)]
    for course, prereq in prerequisites:
        graph[course].append(prereq)
    state = [0] * num_courses
    def visit(node):
        if state[node] == 2:
            return True
        if state[node] == 1:
            return False
        state[node] = 1
        for nxt in graph[node]:
            if not visit(nxt):
                return False
        state[node] = 2
        return True
    for course in range(num_courses):
        if not visit(course):
            return False
    return True`

// Pseudocode line -> Python line.
export const pythonLineMap = { 1: 1, 2: 2, 3: 3, 4: 5, 5: 6, 6: 7, 7: 9, 8: 11, 9: 12, 10: 13, 11: 15, 12: 16, 13: 17, 14: 18, 15: 20 }
