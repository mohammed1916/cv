// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching examples. They are written for this lesson and are not copied from any problem statement.
export const edgeExamples = {
  single: [7],
  pair: [4, 4],
  triple: [2, 2, 2],
  seven: [3, 3, 3, 3, 3, 3, 3],
  mixed: [4, 4, 9],
  twoGroups: [1, 1, 1, 1, 1, 8, 8, 8],
}

// Count how many tasks share each difficulty, in order of first appearance.
export function tally(tasks) {
  const counts = new Map()
  tasks.forEach(t => counts.set(t, (counts.get(t) ?? 0) + 1))
  return [...counts]
}

// Split one difficulty's count into threes and twos. A count of one cannot be split, so it returns null.
export function split(count) {
  if (count < 2) return null
  const remainder = count % 3
  if (remainder === 0) return { threes: count / 3, twos: 0, rounds: count / 3 }
  if (remainder === 2) return { threes: (count - 2) / 3, twos: 1, rounds: (count - 2) / 3 + 1 }
  return { threes: (count - 4) / 3, twos: 2, rounds: (count - 4) / 3 + 2 }
}

// Total rounds for a task list, or -1 when some difficulty has a single task.
export function minimumRounds(tasks) {
  let total = 0
  for (const [, count] of tally(tasks)) {
    const parts = split(count)
    if (!parts) return -1
    total += parts.rounds
  }
  return total
}

// Trace phase each implementation scene draws from.
const SCENE_PHASE = {
  'count-tasks': 'count',
  'add-rounds': 'add',
  'stuck-return': 'stuck',
  'result': 'done',
}

const WHY = {
  count: 'The map must hold the final count for each difficulty before any rounds are decided.',
  add: 'Each group is independent, so its rounds are added to the running total.',
  stuck: 'A round needs two or three tasks of one difficulty, so a lone task blocks the whole answer.',
  done: 'Every difficulty has been covered, so the running total is the answer.',
}

const TEXT = {
  'input-output': 'The input is an object with a tasks array of difficulties. The output is the fewest rounds that finish every task, or -1 when that is impossible. Each round takes two or three tasks that share one difficulty.',
  'expected-answer': 'The answer depends only on how many tasks share each difficulty. Two groups with the same counts give the same answer, whatever their difficulty numbers are.',
  'round-rule': 'A round finishes exactly two or three tasks of the same difficulty. Tasks of different difficulties can never share a round. A count of one can never be finished.',
  'edge-singleton': 'A difficulty with a single task cannot fill a round of two or three. The whole answer is therefore -1, even when every other difficulty is easy.',
  'edge-pair': 'Two equal tasks fill exactly one round of two. The count of two is the smallest count that can be finished.',
  'edge-triple': 'Three equal tasks fill one round of three. A count that is a multiple of three never needs a two.',
  'edge-four': 'Four equal tasks cannot be one round, because a round holds at most three. They split into two rounds of two, which is the fewest possible.',
  'edge-five': 'Five equal tasks split into one round of three and one round of two. Two rounds is the fewest, since one round holds at most three.',
  'edge-six': 'Six equal tasks split into two rounds of three. Taking threes first keeps the number of rounds as small as possible.',
  'edge-seven': 'Seven equal tasks need three rounds: two rounds of two and one round of three. Taking threes first leaves a remainder of one, which is rewritten as two twos; no other split uses fewer rounds.',
  'edge-mixed-singleton': 'The difficulties are independent, so the example with two equal groups and one lone task still fails. One lone task makes the answer -1 even when the other groups are fine.',
  'count-first': 'Count every difficulty before deciding any rounds. A difficulty’s final count is only known after the whole array has been read.',
  'split-into-threes': 'Once a count is known, take as many threes as possible. Each three finishes three tasks in one round, which is the most work a round can do.',
  'leftover-pair': 'A count that leaves a remainder of one after taking threes needs two twos, and a remainder of two needs one two. These leftovers are what make the rule work.',
  'try-all-splits': 'One approach tries every way to write each count as twos and threes. It is correct, but it checks many combinations for each difficulty.',
  'dynamic-programming': 'A table can store the fewest rounds for every count from one upward. Each entry builds on smaller entries, so the work is proportional to the largest count.',
  'greedy-threes': 'Taking as many threes as possible, then adding one or two twos for the leftover, gives the minimum directly. It needs one formula per difficulty, with no search.',
  'chosen-strategy': 'Count each difficulty with a map, then apply the formula to each count. The rounds for a count c are ceil(c / 3), and any count of one returns -1.',
  'walkthrough': 'The full trace runs the same steps as the algorithm, one operation at a time. Each frame shows the counts, the rounds so far and the answer when it is known.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = SCENE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${WHY[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `No difficulty in this input runs this step. ${WHY[phase]}` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
