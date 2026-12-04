// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. None is copied from a problem statement.
const DAY = '2026-06-01'
export const edgeExamples = {
  adjacent: [
    { emp_id: 7, event_day: DAY, in_time: 3, out_time: 10 },
    { emp_id: 7, event_day: DAY, in_time: 10, out_time: 15 },
  ],
  oneMinute: [{ emp_id: 1, event_day: DAY, in_time: 5, out_time: 6 }],
  sameEmployeeTwoDays: [
    { emp_id: 4, event_day: DAY, in_time: 100, out_time: 130 },
    { emp_id: 4, event_day: '2026-06-02', in_time: 200, out_time: 260 },
  ],
  twoEmployeesOneDay: [
    { emp_id: 2, event_day: DAY, in_time: 1, out_time: 4 },
    { emp_id: 9, event_day: DAY, in_time: 1, out_time: 10 },
  ],
  // Out of time order, with a gap between the first and second visit (minutes 20 to 50 are not in the office).
  unordered: [
    { emp_id: 3, event_day: DAY, in_time: 50, out_time: 60 },
    { emp_id: 3, event_day: DAY, in_time: 10, out_time: 20 },
    { emp_id: 3, event_day: DAY, in_time: 30, out_time: 40 },
  ],
  fullDay: [{ emp_id: 5, event_day: DAY, in_time: 1, out_time: 1440 }],
}

// Total per employee and day, computed with the same trace the visualizer runs.
export function totalsOf(rows) {
  return buildTrace(rows).result
}

const total = (rows, empId) => totalsOf(rows).filter(r => r.emp_id === empId).map(r => r.total_time)

const TEXT = {
  'input-output': 'The input is a JSON array of entry and exit rows, from 1 to 30 entries. Each row holds an employee id, a day, an in_time and an out_time in minutes. The output has one row per employee and day, with the total minutes spent in the office.',
  'expected-answer': 'For the current input, the answer is the list of totals shown below. Each output row names the day, the employee and the summed minutes. Rows are returned in any order.',
  'group-key': 'Visits belong together only when both the employee and the day match. The same employee on two different days forms two separate groups. Two employees on the same day also form separate groups.',
  'running-total': 'Each row is read once and its stay is added to the running total of its own group. Other groups are left unchanged. When the rows end, each group holds its final total.',
  'stays-add': 'Addition does not depend on order, so the rows can come in any sequence. Only the membership of a row in a group matters. This is why unordered input still gives the same totals.',
  'nested-scan': 'One way is to pick a group and scan every row to find the ones that match it. This is correct but repeats the scan for every group. With many groups, the work grows quickly.',
  'sort-then-runs': 'Sorting rows by employee and day puts each group in one contiguous run. Then one pass adds each run. Sorting costs more than a single pass when the rows are already grouped.',
  'one-pass-map': 'A map from the key of employee and day to a running total needs one pass over the rows. Each row is read once and its stay is added to its key. This is the approach the visualizer uses.',
  'chosen-strategy': 'Use one pass with a map keyed by employee and day. The stay of each row is out_time minus in_time. The work is linear in the number of rows.',
}

// Requirement edge scenes: one scene per edge case, each yields its own beat from an authored input.
const EDGE = {
  'edge-adjacent-boundary': {
    rows: () => edgeExamples.adjacent,
    text: () => `Visits that touch, with one leaving at minute 10 and the next arriving at minute 10, do not overlap. Their stays are 7 and 5 minutes. The employee's total is ${total(edgeExamples.adjacent, 7)[0]} minutes.`,
  },
  'edge-one-minute': {
    rows: () => edgeExamples.oneMinute,
    text: () => `A visit from minute 5 to minute 6 lasts one minute, because the stay is out_time minus in_time. The total is ${total(edgeExamples.oneMinute, 1)[0]} minute, not zero. A visit is never empty since in_time is before out_time.`,
  },
  'edge-same-employee-two-days': {
    rows: () => edgeExamples.sameEmployeeTwoDays,
    text: () => `Employee 4 has one visit on each of two days. The day is part of the group key, so the two stays are not merged. The totals are ${total(edgeExamples.sameEmployeeTwoDays, 4).join(' and ')} minutes.`,
  },
  'edge-two-employees-one-day': {
    rows: () => edgeExamples.twoEmployeesOneDay,
    text: () => `Employees 2 and 9 both visit on the same day. Each employee is its own group, so the totals stay apart at ${total(edgeExamples.twoEmployeesOneDay, 2)[0]} and ${total(edgeExamples.twoEmployeesOneDay, 9)[0]} minutes. Sharing a day does not merge employees.`,
  },
  'edge-unordered-rows': {
    rows: () => edgeExamples.unordered,
    text: () => `The three rows for employee 3 are not sorted by time. The rows are still grouped by employee and day, so the total is ${total(edgeExamples.unordered, 3)[0]} minutes. Input order does not change the answer.`,
  },
  'edge-gap-between-visits': {
    rows: () => edgeExamples.unordered,
    text: () => `Minutes 20 to 30 and 40 to 50 are not in the office, so they are not counted. The stays of 10 minutes each add to ${total(edgeExamples.unordered, 3)[0]} minutes in total. Only out_time minus in_time is added, never the span between visits.`,
  },
  'edge-full-day': {
    rows: () => edgeExamples.fullDay,
    text: () => `A visit from minute 1 to minute 1440 covers the whole day. The stay is 1440 minus 1, which is ${total(edgeExamples.fullDay, 5)[0]} minutes. The formula is the difference of the two times, not a count of minutes that includes both ends.`,
  },
  'edge-no-records': {
    rows: () => [],
    text: () => 'With no visit records, no group forms and the output is an empty list. The visualizer input check asks for at least one entry, so this case is described here rather than run as an input.',
  },
}

const IMPLEMENTATION = {
  from: 'Read this entry from the table. Its stay is out_time minus in_time, which is only the time inside the office.',
  sum: 'The key is the employee and the day, so this stay joins only its own group. The stay length is added to the running total of that group.',
  done: 'Every group now holds its final total. Each group becomes one output row with the day, the employee and the total_time.',
}

const sceneTitle = scene => scene.title ?? scene.id

// Beats for a scene. Implementation scenes take one beat per trace frame whose phase matches the scene id.
export function getLearningSteps({ scene, run }) {
  const title = sceneTitle(scene)
  if (IMPLEMENTATION[scene.id]) {
    const frames = run ? run.frames.filter(frame => frame.phase === scene.id) : []
    if (!frames.length) return [{ title, narration: `${IMPLEMENTATION[scene.id]} No frame in this run has this phase.` }]
    return frames.map(step => ({ title, narration: `${IMPLEMENTATION[scene.id]} ${step.message}`, step }))
  }
  if (EDGE[scene.id]) return [{ title, narration: EDGE[scene.id].text() }]
  return [{ title, narration: TEXT[scene.id] ?? title }]
}
