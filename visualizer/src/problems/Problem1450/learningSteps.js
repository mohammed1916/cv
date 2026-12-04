import { buildTrace, parseInput } from './algorithm.js'

// Fixed inputs for the requirement scenes. Each one isolates a single rule the solver applies.
export const edgeExamples = {
  'edge-start-boundary': '{"start":[4,6],"end":[9,9],"query":4}',
  'edge-end-boundary': '{"start":[1,5],"end":[4,9],"query":4}',
  'edge-point-interval': '{"start":[7],"end":[7],"query":7}',
  'edge-just-outside': '{"start":[8,1],"end":[10,6],"query":7}',
  'edge-repeated-intervals': '{"start":[3,3,3],"end":[5,5,5],"query":4}',
  'edge-everyone-busy': '{"start":[1,2,3,4],"end":[10,10,10,10],"query":5}',
  'edge-nobody-busy': '{"start":[10,20],"end":[12,25],"query":5}',
  'edge-single-student': '{"start":[3],"end":[8],"query":2}',
}

// The answer each edge scene states in its narration.
export const edgeAnswers = {
  'edge-start-boundary': 1,
  'edge-end-boundary': 1,
  'edge-point-interval': 1,
  'edge-just-outside': 0,
  'edge-repeated-intervals': 3,
  'edge-everyone-busy': 4,
  'edge-nobody-busy': 0,
  'edge-single-student': 0,
}

// Implementation scenes draw their beats from trace frames with this phase.
export const implementationPhases = {
  'impl-start': 'start',
  'impl-check': 'check',
  'impl-busy': 'busy',
  'impl-idle': 'idle',
  'impl-done': 'done',
}

const implementationWhy = {
  start: 'The count begins at zero because no student has been counted yet.',
  check: 'Each student needs the same two-sided test, so the loop checks them one at a time.',
  busy: 'The query lies inside the interval, so this student is doing homework at that moment.',
  idle: 'The query lies outside the interval, so this student does not change the count.',
  done: 'The loop has seen every student, so the running count is the answer.',
}

const text = {
  'problem-question': 'Each student has a homework interval, and the question is how many intervals contain one query time. The answer is a count, not a list of students. Every student is either busy at the query time or not.',
  'problem-io': 'The input gives a start and an end for each student, plus the query time. The output is one integer, the number of students whose interval covers the query. Both endpoints of an interval count as covered.',
  'edge-start-boundary': 'A student whose homework starts at exactly the query time is busy at that moment. The first student here starts at 4 and the query is 4, so they count. The second starts at 6, after the query, so they do not, and the answer is 1.',
  'edge-end-boundary': 'A student whose homework ends at exactly the query time is still busy at that moment. The first student ends at 4 and the query is 4, so they count. The second starts at 5, after the query, so the answer is 1.',
  'edge-point-interval': 'An interval can be a single minute when start and end are equal. Here the only student is busy for exactly minute 7, and the query is 7. Equal endpoints still count, so the answer is 1.',
  'edge-just-outside': 'A query one minute before a start or one minute after an end is not covered. The first student starts at 8, and the query is 7. The second ends at 6, before the query, so neither counts and the answer is 0.',
  'edge-repeated-intervals': 'Students can have identical intervals, and each one still counts separately. All three students here are busy from 3 to 5, and the query is 4. Equal intervals do not merge, so the answer is 3.',
  'edge-everyone-busy': 'The extreme case is a query that every student covers. All four intervals run from an early start through minute 10, and the query is 5. Every student counts, so the answer equals the number of students, 4.',
  'edge-nobody-busy': 'The other extreme is a query before every start, so no interval contains it. The first student starts at 10 and the query is 5. Nobody is busy, so the answer is 0.',
  'edge-single-student': 'With only one student, the answer is either 0 or 1, and the scene shows the 0 case. The student is busy from 3 to 8, and the query is 2, which is before that span. So the single student does not count and the answer is 0.',
  'intuition-predicate': 'A student is busy at the query exactly when start is at most the query and the query is at most end. That single comparison answers the question for one student. So the whole problem is counting how many students pass that comparison.',
  'intuition-independent': 'One student schedule tells us nothing about another student schedule. Each student contributes either one or zero to the total, and the contributions simply add up. Because they add up, the order in which students are checked does not change the result.',
  'intuition-single-pass': 'Every student needs exactly one comparison, so the work grows with the number of students. Sorting would not help, since no check compares one student with another. One pass over the list is therefore enough.',
  'alt-minute-scan': 'The brute force walks every minute of every student interval and records whether the query minute appears. It is correct and easy to explain. However, each student costs time proportional to the length of their interval, which can add up across all students.',
  'alt-difference-array': 'This approach marks +1 at each start and -1 just after each end on a time line, then reads the running total at the query. It takes time proportional to the number of students plus the length of the time range. It pays off only when many queries share the same timeline, which this problem does not ask for.',
  'alt-sort-events': 'This approach sorts every start and end, then sweeps the sorted events while tracking how many intervals are open at the query. The sort costs O(n log n) time. It works, but it is more machinery than one query needs.',
  'chosen-single-pass': 'The single pass compares each student once and keeps one counter. It uses O(n) time and O(1) extra space, with no sorting and no helper array. For one query, that is the least work and the simplest code.',
}

const STUDENT_COUNT_NOTE = 'Each student is checked once in order.'

// Requirement scenes always show their own fixed input, not the learner's current input.
export function edgeRun(id) {
  return buildTrace(parseInput(edgeExamples[id]))
}

export function runFor(scene, run) {
  return edgeExamples[scene.id] ? edgeRun(scene.id) : run
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  if (edgeExamples[id]) {
    return [{ title: scene.title, narration: text[id] }]
  }
  if (implementationPhases[id]) {
    const phase = implementationPhases[id]
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (!steps.length) return [{ title: scene.title, narration: 'This operation is not needed for the current input.' }]
    return steps.map(step => ({
      title: scene.title,
      narration: `${implementationWhy[phase]} ${step.message}`,
      step,
    }))
  }
  if (id === 'intuition-single-pass') return [{ title: scene.title, narration: `${text[id]} ${STUDENT_COUNT_NOTE}` }]
  return [{ title: scene.title, narration: text[id] ?? scene.title }]
}
