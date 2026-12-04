// Pure scene logic for the guided story (no JSX). Beats are built from the same trace frames the walkthrough uses.

// Edge inputs for the requirement scenes. None of these appear in algorithm.js examples.
export const EDGE_EXAMPLES = [
  { id: 'no-production', label: 'No production', input: '{"apples":[0,0,0],"days":[1,2,3]}' },
  { id: 'expire-next-day', label: 'Apples rot after one day', input: '{"apples":[5],"days":[1]}' },
  { id: 'continue-after-production', label: 'Eating continues after production ends', input: '{"apples":[2,1],"days":[5,1]}' },
]

export const PHASE_SCENES = ['grow', 'rot', 'eat', 'done']

const TEXT_BEATS = {
  'input-output': [
    'You get two equal-length arrays: apples[i] is how many apples grow on day i, and days[i] is how many days that batch stays fresh.',
    'You may eat at most one apple per day, and the answer is the total number of apples you eat.',
  ],
  goal: [
    'A batch that arrives on day i rots on day i plus days[i].',
    'The goal is the largest total you can eat before each batch rots.',
  ],
  'no-production': [
    'Some inputs have apples[i] equal to zero on every day.',
    'Nothing ever enters the heap, so no apple can be eaten and the answer is 0.',
    'The loop must stop without waiting for batches that never exist.',
  ],
  'expire-next-day': [
    'A batch with days[i] equal to 1 rots one day after it arrives.',
    'It can only be eaten on its arrival day, because the next day its rot day has been reached.',
    'So a single apple from this batch can count once and no more.',
  ],
  'zero-day-batch': [
    'A batch with days[i] equal to 0 is already rotten on the day it arrives.',
    'It must be discarded and never eaten, even though it holds apples.',
  ],
  'rot-before-eat': [
    'A batch can rot while it waits in the heap behind fresher batches.',
    'Rotten batches are removed at the start of each day, before any apple is eaten.',
    'So the apple eaten on a day always comes from a batch that is still fresh.',
  ],
  'one-apple-per-day': [
    'On each day at most one apple can be eaten, however many are available.',
    'The loop takes one apple from the top batch or none at all.',
    'The eaten count therefore grows by at most one each day.',
  ],
  'continue-after-production': [
    'Production stops after the last input day, but apples already stored can still be eaten.',
    'The loop keeps going while the heap has batches, so the days counted can run past n.',
    'The stop condition is an empty heap, not the end of the input.',
  ],
  'earliest-rot-first': [
    'When several batches are fresh, the one rotting soonest must be eaten first.',
    'Eating a longer-lasting batch first could let the soonest one rot unused.',
    'Eating the soonest-rotting batch keeps the longer-lived ones available for later days.',
  ],
  'equal-expiry': [
    'Two batches may share the same rot day.',
    'Either one can be eaten first, and the total is the same, because both expire together.',
    'The heap still needs one top, so ties are resolved by its ordering.',
  ],
  'intuition-batches': [
    'Think of each arrival as a stack of apples with a use-by day.',
    'On any given day only the batches that are still fresh matter.',
    'Grouping the batches by use-by day shows which one is the most urgent.',
  ],
  'intuition-rot-first': [
    'Eating the batch that rots soonest costs nothing, because that apple would otherwise be lost.',
    'A batch that lasts longer can still be eaten on a later day.',
    'So the soonest rot is the batch to use first.',
  ],
  'intuition-discard': [
    'Rotten batches stay stored until something removes them.',
    'Clearing them first means the top of the heap is always fresh.',
    'Then each day needs only one check and at most one eat.',
  ],
  'alt-any-fresh': [
    'One option is to eat from any fresh batch, such as the most recently arrived one.',
    'That can leave a batch that rots before it is used, which wastes apples.',
    'This choice does not always reach the maximum.',
  ],
  'alt-latest-first': [
    'Another option is to eat the batch that lasts longest first.',
    'This keeps the soonest-rotting batches for later, and they go bad unused.',
    'It is the opposite of the rule we need.',
  ],
  'alt-rescan': [
    'A simpler plan rescans every batch each day and picks the minimum rot day.',
    'It finds the same answer, but it repeats the search on every day.',
    'A heap keeps the soonest batch on top, so that search is not repeated.',
  ],
  'chosen-earliest-rot': [
    'Use a min-heap keyed by rot day, discard rotten tops, and eat one apple from the top each day.',
    'This is the greedy rule: the soonest rot goes first.',
    'Each heap operation costs O(log n), so the whole loop is O(D log n).',
  ],
}

const FRAME_NARRATION = {
  grow: (step, run) => {
    const expire = step.day + run.input.days[step.day]
    return [
      step.message,
      `The heap is ordered by rot day, so this batch is placed by day ${expire}, not by arrival order.`,
      `Its shelf life is fixed on arrival: day ${step.day} plus ${run.input.days[step.day]} days.`,
    ].join(' ')
  },
  rot: step => [
    step.message,
    'A batch leaves the heap when its rot day is today or earlier, or when no apples remain in it.',
    'Only batches that are still fresh stay available for today\'s apple.',
  ].join(' '),
  eat: step => [
    step.message,
    'The apple comes from the top of the heap, the batch rotting soonest.',
    `Eaten so far: ${step.snapshot.eaten}.`,
  ].join(' '),
  done: step => [
    'Days keep running past the last production day while fresh batches remain.',
    'The loop stops once the heap is empty, so no later apple can be eaten.',
    `The final count is ${step.result}, and that is the answer.`,
  ].join(' '),
}

const FALLBACK = {
  grow: 'No batch arrives on any day for this input, so nothing joins the heap. The heap stays empty from start to finish. This step is shown so the order of stages stays the same for every input.',
  rot: 'No batch leaves the heap by rotting for this input, so the rot step removes nothing. Every batch that arrives is still fresh when it is needed. The check still runs each day, it just finds nothing to discard.',
  eat: 'No fresh apple is available on any day for this input, so nothing is eaten. The heap is empty or holds only batches that have rotted. The total stays at zero for this run.',
  done: 'The day loop has finished because no batch is left in the heap. The eaten total is reported as the answer. Nothing else changes after this point.',
}

function implementationBeats(scene, run) {
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  return frames.map(step => ({ title: scene.title, narration: FRAME_NARRATION[scene.id](step, run), step }))
}

// One call per scene. Implementation scenes return one beat per matching frame; text scenes return one beat.
export function getLearningSteps({ scene, run }) {
  const id = scene?.id
  if (PHASE_SCENES.includes(id)) return implementationBeats(scene, run)
  const lines = TEXT_BEATS[id]
  if (!lines) return []
  return [{ title: scene.title, narration: lines.join(' ') }]
}
