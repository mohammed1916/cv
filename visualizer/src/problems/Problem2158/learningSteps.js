// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are not copied from any problem statement.
export const edgeExamples = {
  repeat: [[1, 4], [1, 4]],
  touching: [[0, 2], [2, 4]],
  nested: [[1, 6], [2, 4]],
  partial: [[1, 4], [2, 6], [0, 3]],
  gap: [[0, 1], [5, 7]],
  boundary: [[0, 60], [59, 60]],
}

// Which example each edge-case scene explains. The scene shows that example's first or chosen day.
export const edgeScenes = {
  'edge-single-cell': { plans: edgeExamples.gap, day: 0 },
  'edge-repeat': { plans: edgeExamples.repeat, day: 1 },
  'edge-touching': { plans: edgeExamples.touching, day: 1 },
  'edge-nested': { plans: edgeExamples.nested, day: 1 },
  'edge-partial': { plans: edgeExamples.partial, day: 2 },
  'edge-gap': { plans: edgeExamples.gap, day: 1 },
  'edge-full-range': { plans: edgeExamples.boundary, day: 0 },
  'edge-last-cell': { plans: edgeExamples.boundary, day: 1 },
}

const FRAME_PHASES = {
  day: ['day'],
  paint: ['paint'],
  skip: ['skip'],
  done: ['done'],
}

const PHASE_WHY = {
  day: 'A new day starts with its own half-open range. The start cell is painted and the end cell is not.',
  paint: 'Only an unpainted cell adds area. A pointer jumps over cells that an earlier day already painted.',
  skip: 'The day has walked its whole range, so its count is final. The count goes to the end of the result list.',
  done: 'Every day has been processed. The result list is the answer, in day order.',
}

const TEXT = {
  'input-output': 'The input is a list of days, one [start, end) pair per day, with at most 15 days. The output is one number per day: how many cells that day paints for the first time. The end cell of each pair is not painted.',
  'expected-answer': 'Each day contributes exactly the cells that no earlier day painted. The answer is the list of those counts, in day order, so the answer for the current input is shown below.',
  'paint-rule': 'A range [start, end) includes start and excludes end, so [1, 4) paints cells 1, 2 and 3. A day counts only cells that were unpainted before it started. Overlap with earlier days is not counted twice.',
  'cells-once': 'Each cell can add area on one day only, the first day that paints it. Once a cell is painted, every later day ignores it. This is why the total never counts the same cell twice.',
  'mark-as-you-go': 'While a day walks its range, it marks each unpainted cell as painted and counts it. Later days read those marks and count only what is still unpainted. The marks carry the history forward.',
  'skip-painted': 'A day that covers a long painted run should not walk every cell in it. A pointer from each cell to the next unpainted cell lets the day jump over the whole run in one hop.',
  'brute-force-mark': 'The direct method marks every cell for every day and counts the new marks. It is easy to check, but it repeats work on cells that are already painted. Its cost grows with the total length of all ranges.',
  'sort-and-merge': 'Sorting the ranges and merging overlaps gives the union of painted cells. The new area for each day then needs the overlap with the union built so far. This is more bookkeeping than the cell marks need.',
  'pointer-skip': 'Next-unpainted pointers answer "where is the first unpainted cell at or after x?" quickly. A day then visits only the cells it will newly paint, plus one jump per painted run it crosses.',
  'chosen-strategy': 'Use a cell array with next-unpainted pointers. Each day finds its first unpainted cell and paints forward until it reaches the end of its range. Each cell is painted at most once across all days.',
  'edge-single-cell': 'A range of one cell, [0, 1), paints exactly one cell. Its count is one when the cell is new. Input like this confirms that the end is exclusive.',
  'edge-repeat': 'Repeating an interval paints nothing new on the second day. Every cell in it is already painted by the first day. The count for the repeat is zero.',
  'edge-touching': 'Intervals [0, 2) and [2, 4) touch at 2 but share no cell. Each day adds its full length, so both days count two new cells. Touching does not count as overlap.',
  'edge-nested': 'A later interval nested inside an earlier one adds nothing, because all of its cells are already painted. Here [2, 4) lies entirely inside the first day’s [1, 6). The second count is zero.',
  'edge-partial': 'A partially overlapping day counts only the cells beyond what is painted. In the example, the third day reaches back to cell 0, which is new, while cells 1 and 2 are already painted. Only the new cell is counted.',
  'edge-gap': 'Days with a gap between them do not affect each other. Cells 1 to 4 are never painted, so the later day [5, 7) is counted in full. The gap cells add nothing.',
  'edge-full-range': 'A single day can paint the whole range, from cell 0 through cell 59. In the example the first day paints all 60 cells, and the count for that day is final. Nothing else can add area to a full range.',
  'edge-last-cell': 'The end cell of the range is excluded, so a day ending at 60 never paints cell 60. A later day that covers only cell 59 finds it already painted and adds nothing.',
}

// Trace beat: the phase explanation followed by the frame's own message.
function traceBeat(scene, step) {
  return { title: scene.title, narration: `${PHASE_WHY[step.phase] ?? ''} ${step.message}`.trim(), step }
}

// Requirement, intuition, alternative and selection scenes return one text beat. Implementation scenes
// return one beat per matching trace frame; the walkthrough stage is driven by the solver itself.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    const steps = run ? run.frames.filter(frame => phases.includes(frame.phase)) : []
    if (steps.length) return steps.map(step => traceBeat(scene, step))
    return [{ title: scene.title, narration: PHASE_WHY[scene.id] ?? scene.title }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

