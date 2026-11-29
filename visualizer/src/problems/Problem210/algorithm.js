// Kahn's algorithm: repeatedly take a course whose prerequisites are all finished.
// If every course is taken, the order is valid; otherwise a cycle blocks some courses.

export const phases = [
  { id: 'init', label: 'Start', description: 'Create an empty adjacency list and zero indegrees for every course.' },
  { id: 'build', label: 'Add edge', description: 'Each prerequisite [course, pre] adds the arrow pre → course and raises indegree[course].' },
  { id: 'seed', label: 'Seed queue', description: 'Courses with indegree 0 have no unfinished prerequisites, so they can start.' },
  { id: 'pop', label: 'Take course', description: 'Remove the front course from the queue and append it to the order.' },
  { id: 'relax', label: 'Unlock check', description: 'Each course that depends on the taken one loses one unfinished prerequisite.' },
  { id: 'enqueue', label: 'Enqueue', description: 'A dependent whose indegree reached 0 is ready and joins the queue.' },
  { id: 'done', label: 'Complete', description: 'Return the order when every course was taken; otherwise a cycle exists and the answer is [].' },
]

// Visual limit (not an official constraint): the graph is drawn with a fixed layout and full snapshots are stored.
export const MAX_COURSES = 14

// Input form: "numCourses, [[course, pre], ...]". Edge endpoints must be valid course indices and differ.
export function parseInput(text) {
  const match = /^\s*(\S+?)\s*,(.*)$/s.exec(String(text ?? ''))
  if (!match) throw new Error('Use the form: numCourses, [[course, pre], ...], for example 3, [[1,0],[2,1]].')
  const countText = match[1]
  if (!/^\d+$/.test(countText) || Number(countText) < 1) throw new Error('numCourses must be a positive integer.')
  const numCourses = Number(countText)
  if (numCourses > MAX_COURSES) throw new Error(`The visual supports at most ${MAX_COURSES} courses.`)

  let prerequisites
  try {
    prerequisites = JSON.parse(match[2])
  } catch {
    throw new Error('prerequisites must be a JSON array of [course, pre] pairs.')
  }
  if (!Array.isArray(prerequisites)) throw new Error('prerequisites must be an array.')
  prerequisites.forEach((edge, index) => {
    if (!Array.isArray(edge) || edge.length !== 2 || !edge.every(Number.isInteger)) {
      throw new Error(`prerequisites[${index}] must be a pair of integers.`)
    }
    const [course, pre] = edge
    if (course < 0 || pre < 0 || course >= numCourses || pre >= numCourses) {
      throw new Error(`prerequisites[${index}] must use course indices from 0 to ${numCourses - 1}.`)
    }
    if (course === pre) throw new Error(`prerequisites[${index}] cannot require a course to precede itself.`)
  })
  return { numCourses, prerequisites: prerequisites.map(([course, pre]) => [course, pre]) }
}

export function buildTrace({ numCourses, prerequisites }) {
  const frames = []
  const adj = Array.from({ length: numCourses }, () => [])
  const indegree = Array(numCourses).fill(0)
  const edges = []
  const queue = []
  const order = []

  // Each frame copies every array so later steps never change an earlier snapshot.
  const frame = (phase, activeLine, message, extra = {}) => frames.push({
    phase,
    activeLine,
    message,
    numCourses,
    edges: edges.map(edge => [...edge]),
    indegree: [...indegree],
    queue: [...queue],
    order: [...order],
    node: null,
    nxt: null,
    ok: null,
    why: null,
    compare: null,
    ...extra,
  })

  frame('init', 2, `Start with ${numCourses} course${numCourses === 1 ? '' : 's'}, each with no unfinished prerequisites counted yet.`, { why: 'Each course needs a count of unfinished prerequisites, and a queue will hold the ready ones.' })

  for (const [course, pre] of prerequisites) {
    adj[pre].push(course)
    indegree[course] += 1
    edges.push([pre, course])
    frame('build', 4, `Course ${course} needs course ${pre}, so it now has ${indegree[course]} unfinished prerequisite(s).`, { edge: [pre, course], why: 'Each pair is an arrow from the prerequisite to the course that needs it, so that course gains one unfinished prerequisite.' })
  }

  for (let course = 0; course < numCourses; course++) if (indegree[course] === 0) queue.push(course)
  frame('seed', 5, `Put the courses with no unfinished prerequisites in the queue: [${queue.join(', ')}].`, { why: 'A course with a count of zero has nothing blocking it, so it can be taken first.' })

  while (queue.length > 0) {
    const node = queue.shift()
    order.push(node)
    frame('pop', 7, `Take course ${node} from the queue; the order so far is [${order.join(', ')}].`, { node, why: 'The front of the queue has no unfinished prerequisites, so it is safe to take now.' })

    for (const nxt of adj[node]) {
      indegree[nxt] -= 1
      frame('relax', 9, `Course ${nxt} loses its prerequisite ${node}, leaving ${indegree[nxt]} unfinished.`, { node, nxt, why: 'Taking this course satisfies one prerequisite of each course that depends on it, so each count drops by one.', compare: { left: { label: `Unfinished for course ${nxt}`, value: indegree[nxt] }, right: { label: 'Ready', value: 0 }, op: indegree[nxt] === 0 ? '=' : '≠', verdict: indegree[nxt] === 0 ? 'Zero, so it is ready.' : 'Not zero, so it still waits.' } })
      if (indegree[nxt] === 0) {
        queue.push(nxt)
        frame('enqueue', 10, `Course ${nxt} has no unfinished prerequisites left, so add it to the queue.`, { node, nxt, why: 'Its count reached zero, so every prerequisite has been taken and it can join the queue.' })
      }
    }
  }

  const ok = order.length === numCourses
  const result = ok ? [...order] : []
  frame('done', 11, ok
    ? `All ${numCourses} courses are taken, so return [${result.join(', ')}].`
    : `Only ${order.length} of ${numCourses} courses could be taken, because a cycle blocks the rest. Return an empty list.`, { ok, why: 'The order is valid only if every course was taken, which shows whether a cycle blocked some courses.', compare: { left: { label: 'Courses taken', value: order.length }, right: { label: 'Courses in total', value: numCourses }, op: ok ? '=' : '≠', verdict: ok ? 'All courses are taken, so return the order.' : 'Some courses are left, so return an empty list.' } })

  return { input: { numCourses, prerequisites: prerequisites.map(edge => [...edge]) }, result, frames }
}

export const code = [
  'FUNCTION findOrder(numCourses, prerequisites)',
  '  adj ← numCourses empty lists; indegree ← numCourses zeros',
  '  FOR EACH [course, pre] IN prerequisites',
  '    ADD course TO adj[pre]; indegree[course] ← indegree[course] + 1',
  '  queue ← every course with indegree 0; order ← []',
  '  WHILE queue is not empty',
  '    node ← REMOVE the front of queue; APPEND node TO order',
  '    FOR EACH nxt IN adj[node]',
  '      indegree[nxt] ← indegree[nxt] - 1',
  '      IF indegree[nxt] = 0 THEN ENQUEUE nxt',
  '  RETURN order IF length(order) = numCourses ELSE []',
]

export const python = `def find_order(num_courses, prerequisites):
    adj = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indegree[course] += 1
    queue = [i for i in range(num_courses) if indegree[i] == 0]
    order = []
    while queue:
        node = queue.pop(0)
        order.append(node)
        for nxt in adj[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                queue.append(nxt)
    return order if len(order) == num_courses else []`

// Pseudocode line -> Python line, so Python highlights follow the same operation.
export const pythonLineMap = { 1: 1, 2: 2, 3: 4, 4: 5, 5: 7, 6: 9, 7: 10, 8: 12, 9: 13, 10: 14, 11: 16 }
