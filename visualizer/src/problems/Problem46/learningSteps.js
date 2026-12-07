// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  oneValue: [5],
  twoValues: [3, -2],
  negativesZero: [0, -3, 10],
  fourValues: [2, 9, 4, 1],
  sixValues: [-10, 10, 0, 3, -7, 6],
}

// Expected number of orderings for each example above. The node test checks them against an independent oracle.
export const edgeAnswers = {
  oneValue: 1,
  twoValues: 2,
  negativesZero: 6,
  fourValues: 24,
  sixValues: 720,
}

// Which authored example each edge scene draws.
export const EDGE_SCENE_EXAMPLE = {
  'edge-one-value': 'oneValue',
  'edge-two-values': 'twoValues',
  'edge-negatives-zero': 'negativesZero',
  'edge-four-values': 'fourValues',
  'edge-six-values': 'sixValues',
}

// Trace phases that feed each implementation scene (see storyGuide.json).
export const PHASE_BY_SCENE = {
  'impl-start': 'init',
  'impl-skip': 'skip',
  'impl-choose': 'choose',
  'impl-record': 'record',
  'impl-undo': 'unchoose',
  'impl-done': 'done',
}

// A phase can run hundreds of times; the story shows the first frames of it, in run order.
export const MAX_BEATS = 12

const TEXT = {
  'input-output': 'The input is a list of distinct integers. The output is every ordering that uses each integer exactly once. A list of n values has n factorial orderings.',
  'expected-answer': 'The answer is a list of orderings, and each ordering has the full length of the input. This visualizer lists them in the order the search finds them.',
  'rule-each-once': 'Each input position is used once in every ordering. A position already placed in the path is marked used, and the search must not pick it again. An ordering is complete only when every position is placed.',
  'edge-one-value': 'With one value there is one position and one ordering. The search chooses that value, records it, and undoes the choice.',
  'edge-two-values': 'Two values give two orderings: one starts with the first value and one starts with the second. The second level has only one free position each time.',
  'edge-negatives-zero': 'Negative values and zero are ordinary values here. The search looks at positions, not at the size of the values, so three values still give six orderings.',
  'edge-four-values': 'Four values give 24 orderings. There are four choices at the first level, three at the second, two at the third and one at the last.',
  'edge-six-values': 'Six values is the largest allowed size, and it gives 720 orderings. The search follows the same choose, record and undo steps, only many more of them.',
  'intuition-depth-choices': 'Each level of the search picks one value for the next place in the path. Going deeper adds a value, and returning removes it. The choices form a tree.',
  'intuition-skip-used': 'A used position must not be chosen again, because its value is already in the path. The loop checks the used flag and moves on without going deeper.',
  'intuition-undo-restores': 'After a branch finishes, its value leaves the path and its position is marked free. The next loop step then starts from the same path the previous step started from.',
  'alt-insert-positions': 'One approach builds the orderings of the first k values, then inserts the next value into every gap of each one. It is correct, but it keeps every partial list in memory at once.',
  'alt-swap-in-place': 'Another approach swaps a value into the current place, recurses, and swaps it back. It needs no used flags, but the order of the output depends on the swaps and is harder to follow.',
  'alt-used-flags': 'The third approach keeps a path and one used flag per position. Each level tries every free position in input order. The path and flags are restored after each branch.',
  'chosen-strategy': 'Backtracking with used flags is chosen because each step changes one flag and one path entry, which is easy to see. Every ordering is produced exactly once. The extra memory is the path and the flags.',
}

function narrate(frame, nums) {
  const path = `[${frame.path.join(', ')}]`
  switch (frame.phase) {
    case 'init': return `The path is empty and all ${nums.length} positions are free. ${frame.message}`
    case 'skip': return `The path is ${path}. ${frame.message} ${frame.why}`
    case 'choose': return `${frame.message} ${frame.why}`
    case 'record': return `${frame.message} ${frame.why} So far ${frame.found} orderings are recorded.`
    case 'unchoose': return `${frame.message} ${frame.why}`
    case 'done': return `${frame.message} ${frame.why}`
    default: return frame.message
  }
}

// One beat per trace frame (up to MAX_BEATS) for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_BY_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.slice(0, MAX_BEATS).map(frame => ({ title: scene.title, narration: narrate(frame, run.input), frame }))
    return [{ title: scene.title, narration: 'This step does not run for the current input, so it is skipped. The next scene continues the same trace.' }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
