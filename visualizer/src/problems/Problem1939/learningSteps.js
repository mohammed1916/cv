// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs (rows of [user_id, time_stamp, action]). They are written for this visualizer, not copied from a statement.
export const edgeExamples = {
  exactDay: [[1, '2024-03-01 09:00:00', 'confirmed'], [1, '2024-03-02 09:00:00', 'timeout']],
  oneSecondOver: [[2, '2024-03-01 09:00:00', 'confirmed'], [2, '2024-03-02 09:00:01', 'timeout']],
  noRequests: [[5, '2024-03-05 12:00:00', 'confirmed']],
  mixed: [
    [3, '2024-05-10 08:30:00', 'confirmed'], [3, '2024-05-11 08:30:00', 'timeout'],
    [1, '2024-05-10 17:00:00', 'confirmed'], [1, '2024-05-10 18:00:00', 'timeout'],
    [5, '2024-05-01 06:00:00', 'confirmed'], [5, '2024-05-09 06:00:00', 'timeout'],
    [2, '2024-05-10 09:00:00', 'timeout'],
  ],
}

// Runs the trace for a list of rows, without the text parser.
export function exampleRun(rows) {
  return buildTrace({ confirmations: rows.map(([user, time, action]) => ({ user, time, action })) })
}

// One narrated sentence block per implementation phase. Each beat adds the frame's own message.
const PHASE_TEXT = {
  source: 'Each row is one confirmation request with a user, a timestamp and an action. The trace reads the table as it is, because the rule needs no change to the rows.',
  join: 'Each pair of requests from the same user is kept when the later one is after the earlier one and at most 86400 seconds later. Both ends of the window count, so exactly one day qualifies.',
  group: 'Only the user IDs from kept pairs are collected, and a set removes repeats. A user with several qualifying pairs still appears once.',
  order: 'The collected IDs are sorted in ascending order to match the expected output. This sort is the last step before the answer is returned.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with a confirmations list of 1 to 12 rows. Each row is [user_id, "YYYY-MM-DD HH:MM:SS", action], and the output is the sorted list of qualifying user IDs.',
  'expected-answer': 'The answer is a list of distinct user IDs in ascending order. An empty list means no user has two requests within the window.',
  'req-window-rule': 'Two requests from the same user qualify when the later one is at most 24 hours after the earlier one. The gap is measured in seconds, using the full timestamp rather than the calendar date.',
  'req-same-user': 'Requests from different users never form a pair, even when they are close in time. Only rows with the same user_id are compared.',
  'req-action-ignored': 'The action column, confirmed or timeout, does not change whether a pair qualifies. Both kinds of request count toward the two-request rule.',
  'edge-exact-day': 'Exactly one day qualifies, whatever the actions are. In the example, user 1 requests at 09:00 on March 1 and again at 09:00 on March 2, so user 1 qualifies.',
  'edge-one-second-over': 'One second beyond a day does not qualify. In the example, user 2 requests at 09:00:00 and again at 09:00:01 the next day, so user 2 is not listed.',
  'edge-no-requests': 'A registered user with no confirmation requests has no rows, so the self join never sees that user. In the example, user 5 has one request only, so the answer is an empty list.',
  'req-distinct-output': 'A user is listed once even if several pairs qualify for that user. The output is a set of users, not a list of pairs.',
  'req-sorted-output': 'The output lists user IDs in ascending order. The trace sorts the distinct IDs before returning them.',
  'int-group-user': 'Only requests from the same user can form a pair, so the first grouping is by user_id. Requests from other users are never compared with each other.',
  'int-neighbours': 'Once one user’s times are sorted, a close pair of any two requests implies a close pair of neighbours. So checking neighbours is enough to decide the rule.',
  'int-seconds': 'Each timestamp becomes a number of seconds, so the 24-hour limit is one subtraction and one comparison with 86400. Two rows of the same user cannot share a timestamp, because the parser rejects that duplicate.',
  'alt-pairwise': 'Compare every pair of rows and keep the same-user pairs inside the window. This is the direct reading of the rule, but the work grows with the square of the row count.',
  'alt-neighbours': 'Sort each user’s times and compare only neighbours. The check is linear after sorting, but it needs a grouping step first.',
  'alt-index': 'A database can answer the self join with an index on user_id and time_stamp, so each row looks up its own window. The visualizer does not use this; it shows the join directly.',
  'chosen-strategy': 'The visualizer keeps the self join because it states the rule directly and each step stays visible. The neighbour check is a faster alternative that the complexity note mentions.',
}

// Implementation scenes: one scene per trace phase, each beat taken from the frames of that phase.
const IMPLEMENTATION = Object.keys(PHASE_TEXT)

export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.includes(scene.id)) {
    const frames = run ? run.frames.filter(frame => frame.phase === scene.id) : []
    if (!frames.length) return [{ title: scene.title, narration: PHASE_TEXT[scene.id] }]
    return frames.map(step => ({ title: scene.title, narration: `${PHASE_TEXT[scene.id]} ${step.message}`, step }))
  }
  const text = TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
