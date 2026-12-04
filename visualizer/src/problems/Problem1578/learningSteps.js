// Pure JS narration for the guided story of Problem 1578. No JSX here.
// Text scenes are fixed prose; implementation scenes are drawn from the same trace frames as the walkthrough.

// Edge example inputs, one per edge requirement scene. Authored for this site.
export const edgeExamples = {
  'edge-no-repeats': '{"colors":"mnop","neededTime":[9,9,9,9]}',
  'edge-one-run': '{"colors":"ssssss","neededTime":[3,1,4,1,5,9]}',
  'edge-one-balloon': '{"colors":"q","neededTime":[7]}',
  'edge-equal-costs': '{"colors":"aaaa","neededTime":[1,1,1,1]}',
}

const TEXT = {
  'input-output': [
    'You receive a string colors and a list neededTime of the same length.',
    'Balloon i has colour colors[i] and takes neededTime[i] seconds to remove.',
    'The output is the least total time spent removing balloons so that no two neighbours share a colour.',
  ],
  'expected-result': [
    'The answer is a single number: the minimum total removal time.',
    'Removing a balloon only adds cost, so the goal is to remove as little as possible.',
    'A valid result leaves no two neighbouring balloons with the same colour.',
  ],
  'req-one-per-run': [
    'A run is a maximal block of adjacent balloons with the same colour.',
    'Inside one run at most one balloon may stay, because two kept balloons there would be neighbours of the same colour.',
    'Keeping one balloon is always cheaper than keeping none, since every removal time is at least 1.',
  ],
  'req-neighbours-only': [
    'Two balloons of the same colour conflict only if they end up next to each other.',
    'Removing the balloons between them can separate them, so the check is local.',
    'This is why the problem can be solved one run at a time.',
  ],
  'req-keep-costliest': [
    'Inside a run, the balloon to keep should be the one with the greatest removal time.',
    'Every other balloon in that run has to go, so its time is paid whichever one stays.',
    'Keeping the costliest balloon therefore minimises the payment for that run.',
  ],
  'req-removal-cost': [
    'The cost of a removal is the time stored for that balloon, not a count of removals.',
    'A run with total time T whose kept balloon takes K seconds costs T minus K.',
    'The answer adds these costs over every run.',
  ],
  'edge-no-repeats': [
    'When no two neighbours share a colour, every run has length one.',
    'Nothing has to be removed, so the answer is 0.',
    'The solver still reads each balloon once and adds nothing to the total.',
  ],
  'edge-one-run': [
    'A single run of six balloons keeps only its costliest balloon.',
    'The removal cost is the run total minus that maximum.',
    'Here the times sum to 23 and the maximum is 9, so the answer is 14.',
  ],
  'edge-one-balloon': [
    'A single balloon has no neighbour, so nothing can conflict with it.',
    'It stays without any removal.',
    'The answer is 0.',
  ],
  'edge-equal-costs': [
    'When costs tie, any balloon with the top cost can be the one kept.',
    'Four balloons of time 1 form one run: total 4, keep one, pay 3.',
    'The answer is 3 whichever balloon stays.',
  ],
  'run-boundaries': [
    'Scan the string from left to right and mark each place where the colour changes.',
    'Each block of equal colour between two changes is a run.',
    'Runs are the unit of work for the rest of the method.',
  ],
  'keep-maximum': [
    'Within a run, the balloon kept is the costliest one, because it is the one we would not pay to remove.',
    'Every other balloon in the run is removed and its time is added to the total.',
    'So the removed sum for a run is its total time minus its maximum.',
  ],
  'runs-independent': [
    'Two adjacent runs always differ in colour, so a kept balloon at the end of one run never clashes with the start of the next.',
    'The plan for each run can therefore be chosen without looking at the others.',
    'Adding the per-run costs gives the answer.',
  ],
  'try-every-subset': [
    'One option is to try every subset of balloons to keep, and reject any subset that leaves equal neighbours.',
    'This is correct but needs about 2 to the power n checks, which is far too slow at 30 balloons.',
    'It is useful only to check a very small case by hand.',
  ],
  'dp-last-kept': [
    'A dynamic programme can record the cheapest cost up to each balloon, with the colour of the last kept balloon as state.',
    'It is also correct, but every transition must compare colours carefully.',
    'The run view reaches the same answer with less bookkeeping.',
  ],
  'one-pass-run-max': [
    'Walk the string once and, for each run, add the run total and subtract its maximum.',
    'This needs only a running sum and a running maximum for the current run, so the extra memory is constant.',
    'Each step is easy to check by reading the code.',
  ],
  'chosen-strategy': [
    'We choose the one-pass run method: for every run, add its total time and subtract its maximum.',
    'It takes O(n) time and O(1) extra space.',
    'Every choice respects the neighbour rule, because runs are separated by colour changes.',
  ],
}

const PHASE_SENTENCE = {
  start: 'Set the total to 0 before reading any balloon.',
  group: 'Scan forward while the colour stays the same to find one run.',
  keep: 'Each balloon in the run is compared with the costliest one seen so far.',
  remove: 'The run pays its total time minus the kept maximum.',
  done: 'The running total is the minimum removal time.',
}

// Implementation beats: one per trace frame whose phase matches the scene id.
const PHASE_SCENES = new Set(Object.keys(PHASE_SENTENCE))

export function getLearningSteps({ scene, run }) {
  if (PHASE_SCENES.has(scene.id)) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(frame => ({
        title: scene.title,
        narration: `${PHASE_SENTENCE[scene.id]} ${frame.message}`,
        step: frame,
      }))
  }
  const lines = TEXT[scene.id]
  if (!lines) return [{ title: scene.title, narration: scene.title + '.' }]
  return [{ title: scene.title, narration: lines.join(' ') }]
}
