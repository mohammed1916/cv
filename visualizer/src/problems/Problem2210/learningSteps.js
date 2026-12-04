// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs. They are our own arrays, chosen to show one idea each; none is copied from a problem statement.
export const edgeExamples = {
  constantPlateau: [4, 4, 4, 4],
  monotone: [1, 3, 3, 6, 8, 8, 9],
  oneHill: [2, 2, 5, 5, 3],
  oneValley: [9, 9, 1, 1, 1, 6],
  shortest: [5, 1, 5],
  zigzag: [0, 9, 9, 1, 6, 6, 0],
}

// Collapse runs of equal neighbours, then judge each interior position against its two neighbours.
export function compress(nums) {
  return nums.filter((v, i) => i === 0 || v !== nums[i - 1])
}

export function judge(nums) {
  const compact = compress(nums)
  const positions = []
  for (let i = 1; i < compact.length - 1; i++) {
    const [left, mid, right] = [compact[i - 1], compact[i], compact[i + 1]]
    if (mid > left && mid > right) positions.push({ at: i, kind: 'hill' })
    else if (mid < left && mid < right) positions.push({ at: i, kind: 'valley' })
  }
  return { compact, positions, count: positions.length }
}

const FRAME_PHASES = {
  compact: ['compact'],
  check: ['check'],
  done: ['done'],
}

const TEXT = {
  'input-output': 'The input is an array of integers from 0 to 9, with 3 to 14 values. The output is the number of hills and valleys. A hill is a plateau higher than both of its neighbouring plateaus, and a valley is a plateau lower than both.',
  'expected-answer': 'The answer is a count, not a list of positions. For the array shown in this scene, the count is the number of interior plateaus that are either higher or lower than both neighbours.',
  'hill-valley-rule': 'A hill or valley is judged on plateaus, not on single cells. A run of equal values counts as one position, so a flat top of three equal values is still one hill. Positions at the very start and end cannot be hills or valleys.',
  'edge-constant-plateau': 'Every value is the same here, so there is only one plateau after compression. With no second height to compare against, nothing can be a hill or a valley. The answer is zero.',
  'edge-monotone': 'The heights only rise or stay level, so each interior plateau has a lower neighbour on one side and a higher one on the other. Neither a hill nor a valley needs both neighbours on the same side. The answer is zero.',
  'edge-one-hill': 'After the run of 2s and the run of 5s collapse, the heights read 2, 5, 3. The plateau at 5 is higher than both neighbours, so it is one hill. The answer is one.',
  'edge-one-valley': 'The run of 1s is lower than the 9s before it and the 6 after it. Collapsing the runs gives 9, 1, 6, and the single plateau at 1 is one valley. The answer is one.',
  'edge-shortest-input': 'Three values leave exactly one interior position. Here the ends are 5 and 5, and the middle is 1, so that middle position is a valley. The answer is one.',
  'edge-extreme-values': 'Zero and nine are ordinary heights for this rule. The sequence 0, 9, 9, 1, 6, 6, 0 compresses to 0, 9, 1, 6, 0, and the 9, 1 and 6 positions each decide on their own. The answer is three.',
  'edge-ends-never-count': 'The first and last values each have only one neighbour, so they never qualify. Only the middle value of 5, 1, 5 is judged. Ends still matter because they are the neighbours that the interior positions compare against.',
  'edge-equal-neighbours': 'Repeated neighbours are merged before any comparison. The run 9, 9 and the run 1, 1, 1 each become one position, so the 6 can be compared with the single 1 next to it. Merging first stops a run from being counted twice.',
  'compress-runs': 'Adjacent equal values are one flat step, so the first thing to do is collapse each run to one value. After that, every neighbour is a different height. This turns a messy array into a clean sequence of changes.',
  'neighbour-triple': 'Once runs are collapsed, a position has a left neighbour and a right neighbour that differ from it. Looking at three consecutive compressed heights is enough to decide whether the middle one is a hill or a valley.',
  'strict-comparison': 'A hill needs the middle to be strictly greater than both neighbours, and a valley needs it strictly less than both. A middle value that equals a neighbour is ruled out by the compression, so the strict test is the only one needed.',
  'plateau-once': 'Each plateau is counted at its one compressed position. Counting every raw index inside a flat top would count the same hill several times, which is the mistake that compression prevents.',
  'raw-neighbours': 'The first idea compares each raw value with the raw values beside it. This breaks on a plateau: a value next to an equal value looks like it is neither higher nor lower on that side. The result undercounts or miscounts flat tops.',
  'nearest-different': 'For each position, search left and right for the nearest value that differs, then compare. This is correct because it skips the equal run. It works, but repeating the search for every position can cost time proportional to the square of the length.',
  'compress-then-scan': 'Compress once, then check each interior compressed position with its two neighbours. Each position is touched a constant number of times, so the scan is linear. This is the method the rest of the story builds.',
  'chosen-strategy': 'We choose to compress first and then scan the compressed array once. Compression takes one pass, and the scan takes one more, so the whole method is linear in the input length.',
  'compact': 'Compression runs first and keeps one value from each run of equal neighbours. Watch how the array shrinks to the sequence of real height changes before any hill or valley is decided.',
  'check': 'Each interior compressed position is compared with its left and right neighbours. A strict rise on both sides marks a hill, a strict fall on both sides marks a valley, and anything else adds nothing to the count.',
  'done': 'After every interior position has been judged, the count is final and is returned. Positions that were not hills or valleys never change the count.',
}

// Why each phase exists, spoken before the frame's own message so every implementation beat has two sentences.
const PHASE_REASON = {
  compact: 'Runs of equal neighbours are one position, so they are merged before any comparison.',
  check: 'Each interior position is judged against its two neighbours in the compressed sequence.',
  done: 'Every interior position has been judged, so the count is final.',
}

// Trace beats for an implementation scene, filtered to its own phase.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: `${step.why ?? PHASE_REASON[step.phase]} ${step.message}`,
        step,
      }))
    }
    return [{ title: scene.title, narration: 'This input has no interior plateau to check, so this check does not run. The count stays at zero.' }]
  }
  const text = TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration: text }]
}
