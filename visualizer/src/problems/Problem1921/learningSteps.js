// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  tie: { dist: [1, 1], speed: [1, 1] },
  exactLoss: { dist: [1, 2, 2], speed: [1, 1, 1] },
  single: { dist: [9], speed: [2] },
  mixed: { dist: [5, 9, 3], speed: [2, 3, 10] },
  unsorted: { dist: [6, 2, 4], speed: [1, 1, 1] },
  maxSize: { dist: [1, 2, 3, 4, 5, 6, 7, 8], speed: [1, 1, 1, 1, 1, 1, 1, 1] },
}

// Arrival minute of each monster: it reaches the city at ceil(distance / speed).
export function arrivalsOf(dist, speed) {
  return dist.map((d, i) => Math.ceil(d / speed[i]))
}

// The answer, by the same rule as the solver: the first sorted arrival that is not after its shot ends the run.
export function answerOf(dist, speed) {
  const times = arrivalsOf(dist, speed).sort((a, b) => a - b)
  const loss = times.findIndex((t, i) => t <= i)
  return loss < 0 ? times.length : loss
}

// Edge-case beats. Each one is fixed text that matches the authored example it names (checked by the node test).
const EDGE = {
  'edge-tie': 'Two monsters both arrive at minute 1. The shot at minute 0 takes one of them, and the other reaches the city at the minute 1 shot, which is a loss. The answer is 1.',
  'edge-exact-loss': 'A monster that arrives at minute 2 meets the shot fired at minute 2. An arrival at the exact firing minute counts as a loss, so the answer is 2 and not 3.',
  'edge-immediate': 'Every distance is at least 1, so every monster arrives at minute 1 or later. The shot at minute 0 is always in time for one monster. Here the only monster arrives at minute 5, and the answer is 1.',
  'edge-round-up': 'A distance of 5 at speed 2 takes 2.5 minutes, so the monster arrives at minute 3, not minute 2. Arrival minutes round up, which matters for every fractional trip.',
  'edge-fast': 'The third monster has distance 3 and speed 10, so it arrives in minute 1, the earliest possible arrival. It has to be shot first, before the slower monsters.',
  'edge-unsorted': 'The input lists arrivals 6, 2, 4 in that order. Sorting gives 2, 4, 6, and the shots follow the sorted order, not the input order. Every monster is eliminated, so the answer is 3.',
  'edge-max-size': 'The visualizer accepts at most 8 monsters, so every shot can be traced one by one. With 8 monsters at distance 1 to 8 and speed 1, each arrival is one minute after the previous one and the answer is 8.',
  'edge-all-eliminated': 'If the i-th sorted arrival is after minute i for every i, all n monsters are eliminated and the answer is n. With distances 1 to 8 at speed 1, the arrivals are 1 to 8 and the answer is 8.',
}

const TEXT = {
  'input-output': 'The input is two arrays of equal length: distances and speeds, each with 1 to 8 integers. The answer is how many monsters can be shot before one reaches the city.',
  'expected-answer': 'The answer is a count, from 0 to n. It depends on when each monster arrives, not on the order it was listed in.',
  'arrival-minute': 'A monster reaches the city at ceil(distance / speed) minutes. Rounding up is required because a monster that is partway through a minute has not arrived yet.',
  'shot-schedule': 'The weapon is charged at the start and fires once per minute, so the i-th shot happens at minute i. A monster arriving at minute t must be shot at a minute before t.',
  'first-loss': 'Sort the arrival minutes and compare each one with its shot minute. The first index where the arrival is not after the shot is the first loss, and the count before it is the answer.',
  'minute-simulation': 'Simulate minute by minute, shooting the nearest remaining monster each time. This is correct, but it repeats work for every minute, so it is slower than sorting once.',
  'counting-buckets': 'Arrival minutes are small integers, so counting how many monsters arrive at each minute avoids a full sort. It is correct, but it needs room for the largest arrival minute.',
  'try-every-order': 'Trying every order of shots checks all possibilities, but the number of orders grows factorially with n. It is too slow even for the 8 monsters the visualizer allows.',
  'chosen-strategy': 'Compute each arrival once, sort the arrivals, and scan them with the shot index. One pass over the sorted list finds the first loss, so the total work is dominated by the sort.',
}

const PHASE_CONTEXT = {
  arrive: 'Each monster reaches the city at ceil(distance / speed) minutes.',
  shoot: 'The shot at index i fires at minute i, and the sorted arrival is compared with it.',
  done: 'The scan stops at the first loss, or after every monster when there is none.',
}

// Implementation beats come from the trace frames whose phase matches the scene.
export function getLearningSteps({ scene, run }) {
  if (PHASE_CONTEXT[scene.id]) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === scene.id)
    return steps.map(step => ({
      title: scene.title,
      narration: `${PHASE_CONTEXT[scene.id]} ${step.message}`,
      step,
    }))
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
