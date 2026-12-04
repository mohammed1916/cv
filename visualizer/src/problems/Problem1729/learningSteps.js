// Scene-to-trace mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { parseInput } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  single: [{ user_id: 4, follower_id: 1 }],
  oneFollowerManyUsers: [{ user_id: 2, follower_id: 1 }, { user_id: 3, follower_id: 1 }, { user_id: 5, follower_id: 1 }],
  manyFollowers: [{ user_id: 6, follower_id: 1 }, { user_id: 6, follower_id: 2 }, { user_id: 6, follower_id: 3 }],
  absentUser: [{ user_id: 9, follower_id: 2 }, { user_id: 4, follower_id: 2 }],
  numericOrder: [{ user_id: 100000, follower_id: 3 }, { user_id: 20, follower_id: 3 }, { user_id: 100000, follower_id: 8 }],
  equalCounts: [{ user_id: 8, follower_id: 1 }, { user_id: 3, follower_id: 1 }, { user_id: 8, follower_id: 2 }, { user_id: 3, follower_id: 4 }],
}

// Expected outputs for the examples above, so the scenes can state the answer they show.
export const edgeAnswers = {
  single: [{ user_id: 4, followers_count: 1 }],
  oneFollowerManyUsers: [{ user_id: 2, followers_count: 1 }, { user_id: 3, followers_count: 1 }, { user_id: 5, followers_count: 1 }],
  manyFollowers: [{ user_id: 6, followers_count: 3 }],
  absentUser: [{ user_id: 4, followers_count: 1 }, { user_id: 9, followers_count: 1 }],
  numericOrder: [{ user_id: 20, followers_count: 1 }, { user_id: 100000, followers_count: 2 }],
  equalCounts: [{ user_id: 3, followers_count: 2 }, { user_id: 8, followers_count: 2 }],
}

// Count the follow rows per user, then list the users in numeric user_id order.
export function tally(rows) {
  const counts = new Map()
  for (const row of rows) counts.set(row.user_id, (counts.get(row.user_id) ?? 0) + 1)
  const result = [...counts].sort((a, b) => a[0] - b[0]).map(([user_id, followers_count]) => ({ user_id, followers_count }))
  return { counts: [...counts], result }
}

// Each implementation scene draws its beats from the trace frames with these phases.
// COUNT has no frame of its own in the trace: its beats are the running totals carried by the GROUP frames.
const IMPLEMENTATION = {
  'from': ['from'],
  'group': ['group'],
  'count': ['group'],
  'done': ['done'],
}

const TEXT = {
  'input-output': 'Input: a JSON array of 1 to 30 follow rows. Each row has an integer user_id and follower_id, and the two ids differ. Output: one row per user that has at least one follower, with user_id and followers_count.',
  'expected-answer': 'For the current input, the answer lists each user that appears as a user_id. Each followers_count is the number of rows that name that user.',
  'one-bucket-per-user': 'Each follow row names the user being followed. Rows that name the same user belong to one bucket. The size of that bucket is the followers count.',
  'count-as-rows-arrive': 'Instead of collecting all rows first, add one to a user\'s count when its row is read. One pass over the rows is enough. The work grows with the number of rows.',
  'sort-the-output': 'After counting, only the output order is left. Sort the distinct user_ids in ascending numeric order and print one row for each. Sorting depends only on the number of distinct users.',
  'rescan-per-user': 'For each distinct user, scan every row and count the matches. This is simple and correct, but it reads the whole table once per user. The work grows with rows times users.',
  'sort-then-count-runs': 'Sort the rows by user_id, then count each run of equal user_ids. This avoids a map, but the sort costs about n log n before counting starts.',
  'single-pass-map': 'Keep one counter per user in a map and update it while reading each row. The rows are read once, and memory is needed only for the distinct users.',
  'chosen-strategy': 'The single pass with a map reads each row once. Sorting only the distinct users at the end gives the required order.',
}

const EDGE = {
  'edge-single-follower': 'One follow row gives its user a count of 1. The output has exactly one row for that user. Nothing else in the input can change that count.',
  'edge-one-follower-many-users': 'One follower can follow several users. Each followed user gets its own bucket, so the same follower_id is counted once in each bucket. The output has one row per followed user.',
  'edge-many-followers': 'A user with several follow rows gets a count equal to the number of rows in its bucket. Each row adds one, so three rows give a count of 3.',
  'edge-user-without-followers': 'A user that appears in no row has no bucket, so it has no output row. The output lists only users that have at least one follower row.',
  'edge-numeric-order': 'The output is ordered by user_id as a number, so 20 comes before 100000. Sorting the ids as text would place 100000 before 20.',
  'edge-equal-counts': 'Two users can have the same count. Both rows still appear, and the order is by user_id, so 3 comes before 8.',
  'edge-self-follow': 'The visualizer input check rejects a row where user_id equals follower_id. A rejected input never starts a run, so no trace is drawn.',
  'edge-empty': 'An empty array is rejected, because the visualizer needs at least one follow row to draw a trace. With no rows there is no bucket and no output row to show.',
}

// Narration for one trace frame, written from the frame's own fields.
function narrate(id, step, run) {
  const total = run.input.length
  if (id === 'from') return `${step.message} This is row ${step.index + 1} of ${total}. The FROM stage only reads the row, so no count changes yet.`
  if (id === 'group') return `${step.message} The row goes into the bucket for user ${step.snapshot.current}. Only that user's bucket changes.`
  if (id === 'count') {
    const user = step.snapshot.current
    const count = step.snapshot.counts[user]
    return `The running count for user ${user} is now ${count} after row ${step.index + 1}. COUNT adds one for each follow row in the bucket. Other users keep their counts.`
  }
  return `${step.message} Each output row is one user_id with its followers_count. The rows are in numeric user_id order.`
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = IMPLEMENTATION[scene.id]
  if (phases) {
    if (!run) return []
    return run.frames
      .filter(frame => phases.includes(frame.phase))
      .map(step => ({ title: scene.title, narration: narrate(scene.id, step, run), step }))
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}

// Used by the scene for the self-follow edge case: the message the input check actually produces.
export function rejectionMessage(text) {
  try {
    parseInput(text)
    return null
  } catch (error) {
    return error.message
  }
}
