// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Six authored teaching inputs. None is copied from a problem statement.
export const edgeExamples = {
  singleIndex: [30],
  loneOne: [1],
  cutOffOne: [6, 1, 35],
  repeated: [9, 9, 9],
  coprimePair: [5, 7],
  bridge: [10, 21, 14],
}

// Implementation scenes draw their beats from these trace phases.
const FRAME_PHASES = {
  'setup-owners': ['setup'],
  'claim-prime': ['own'],
  'join-groups': ['union'],
  'one-stop': ['one'],
  'return-result': ['done'],
}

// Why each trace phase matters; spoken before the frame's own message.
const PHASE_WHY = {
  setup: 'Before any index is read, every index is its own group and no prime has an owner yet. Owners are recorded as primes are claimed.',
  own: 'A prime nobody has claimed yet is recorded with this index, so later indices with the same prime can find it. This index becomes the first owner of that prime.',
  union: 'This index shares a prime with an earlier owner, so the two indices must sit in the same group. Joining them is what lets a path run between them.',
  one: 'A value of 1 has no prime factor, so it shares no gcd above one with any other index. That cuts it off from the rest of the array.',
  done: 'All joins are finished, so the groups are final. Every index must now sit in the group of index 0 for the answer to be true.',
}

const TEXT = {
  'input-output': 'The input is an array nums of 1 to 8 integers, each from 1 to 100, given as JSON. The output is true when every pair of indices can be linked through a chain of pairs whose values share a factor above one.',
  'expected-answer': 'The answer depends on whether all indices end up in one group. Each group is built from shared prime factors, so the answer is a single yes or no for the whole array.',
  'connect-rule': 'Two indices can be linked directly when their values share a common factor greater than one. A path may pass through other indices, so a link does not have to be direct.',
  'edge-single-index': 'An array with one index has no pair to link, so every index is trivially reachable from every other. The answer is true.',
  'edge-lone-one': 'A value of 1 on its own is still a single index. There is no other index to reach, so the answer is true even though 1 has no prime.',
  'edge-one-cuts-off': 'A value of 1 in a larger array shares no factor above one with anything, so it can never be linked. The answer is false as soon as a 1 appears with another index.',
  'edge-repeated-values': 'Equal values share every prime factor, so repeated values link to each other directly. Each copy stays a separate index, but they all join the same group.',
  'edge-coprime-pair': 'Two values with no common prime factor, such as 5 and 7, have a gcd of 1. Nothing links them, so the answer is false.',
  'edge-bridge-through-middle': 'Here the first and last values share no prime with each other, yet the middle value links both. A path through the middle index joins all three.',
  'edge-one-at-end': 'A value of 1 in a later position still cuts the array apart. The position does not matter, only the lack of a shared prime does.',
  'edge-shared-prime-hub': 'When several values share one prime, that prime acts as a hub. Every index touching the hub joins the same group, however far apart they sit.',
  'prime-hubs': 'Primes, not whole values, are the link points. Two indices connect exactly when they touch the same prime, so each prime can be treated as a hub.',
  'first-owner': 'The first index with a prime becomes its owner. Every later index with that prime joins the owner, so one record per prime is enough.',
  'merge-groups': 'Joining two indices merges their groups. Once everything sits in one group, every index is reachable from every other.',
  'pairwise-gcd': 'Checking every pair of indices with a gcd test is correct but slow. The work grows with the square of the array length, and the gcd calls add more cost.',
  'graph-search': 'Build a graph with an edge for each pair that shares a factor, then search from one index. This is clear, but it still needs every pair of indices to be tested first.',
  'prime-union-find': 'Index each prime to its first owner, then merge indices with a union-find structure. Each prime of each value is visited once, so the work is near linear.',
  'chosen-strategy': 'Use prime owners with union-find. Each index is read once, each prime is touched once, and the final check compares every index with the group of index 0.',
  'full-walkthrough': 'The full trace replays every operation in order on the same input. It shows the state after each step, so you can follow the final grouping.',
}

// Implementation scenes are beats taken from the trace; edge scenes and text scenes use a fixed narration.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? PHASE_WHY[step.phase] ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: scene.id === 'one-stop' ? 'No value in this input is 1, so this step does not run.' : scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
