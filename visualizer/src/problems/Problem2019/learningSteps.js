// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  singleOperation: { s: '3+4', answers: [7, 12, 0] },
  allAdditions: { s: '1+2+3', answers: [6, 5, 0] },
  zeroProduct: { s: '2+0*4', answers: [2, 0, 8] },
  repeatedAnswers: { s: '2*3+4', answers: [10, 10, 14, 7] },
  mixedGrades: { s: '9+9*9', answers: [90, 162, 0] },
  maximumDigits: { s: '9*9*9*9*9*9*9*9*9', answers: [0, 81] },
}

// Which authored example each edge-case scene explains. The invalid-input scene has no valid example by design.
export const edgeSceneExample = {
  'edge-single-operation': 'singleOperation',
  'edge-all-additions': 'allAdditions',
  'edge-zero-product': 'zeroProduct',
  'edge-zero-answer': 'zeroProduct',
  'edge-repeated-answers': 'repeatedAnswers',
  'edge-mixed-grades': 'mixedGrades',
  'edge-maximum-digits': 'maximumDigits',
}

// Phase scenes: each scene draws its beats from the trace frames with the same phase id.
const PHASE_SCENES = {
  start: 'The correct value follows the usual precedence rules: multiplications happen first, then additions from left to right. This value is the only one worth 5 points. The trace records it before any other order is considered.',
  orders: 'Every other grouping of the same operators is a possible student mistake. The trace collects the values that some grouping can reach, and an answer in that set earns 2 points.',
  grade: 'Each answer is graded on its own. An exact match earns 5, a reachable wrong value earns 2, and anything else earns 0.',
  done: 'The score is the sum of the points for every answer. Repeated answers are counted once for each time they appear.',
}

const TEXT = {
  'input-output': 'The input is a string of single digits joined by plus and multiplication signs, such as 3+4*2, plus a list of student answers. The output is one whole number: the total points for all answers.',
  'expected-answer': 'For the current input, each answer is graded and the points are added up. The total below is the answer this visualizer returns.',
  'grading-rule': 'Points go to each answer, not to each distinct value. The correct value earns 5 points, a value reachable in a wrong order earns 2 points, and every other answer earns 0 points.',
  'edge-invalid-input': 'The input must be single digits separated by + or *, with at least one operator, and up to 20 answers that are whole numbers from 0 to 1000. Anything else is rejected before any step runs.',
  'precedence-idea': 'A student may apply the operators in the wrong order, so the same digits can produce several values. The grader has to know which values such mistakes can reach. The correct value is only one of them.',
  'split-idea': 'Any expression with operators can be split at one operator. The left part and the right part are evaluated separately, and then combined with that operator. Every grouping is one such split, repeated.',
  'reachable-set': 'Each contiguous run of digits has a set of values it can reach. Combining the sets of its two halves at every split gives the set for the whole run. The set for the whole expression is the one the grader needs.',
  'enumerate-groupings': 'One approach writes out every full grouping of the operators and evaluates each one. It is correct, but the number of groupings grows very quickly as the expression gets longer.',
  'interval-dp': 'Interval dynamic programming stores the reachable values for every contiguous run of digits. Short runs are filled in first, and longer runs reuse the sets of their smaller parts. Each split is visited once per run.',
  'memo-recursion': 'A recursive version splits the expression the same way and caches the reachable set for each run. It follows the same idea as interval DP, written from the top down instead of the bottom up.',
  'chosen-strategy': 'Evaluate the correct value once with a left-to-right scan that respects precedence. Then build reachable value sets over the runs of digits with interval DP, which covers every grouping without listing each one.',
}

const EDGE = {
  'edge-single-operation': 'With one operator there is only one grouping. The correct value is the only reachable value, so any other answer earns 0 points.',
  'edge-all-additions': 'When every operator is a plus, every grouping gives the same sum. Only the correct value is reachable, so answers either earn 5 points or 0 points.',
  'edge-zero-product': 'Multiplying by zero can change which values are reachable. Here one grouping gives 8 while the correct value is 2, so the answer 8 earns 2 points.',
  'edge-zero-answer': 'An answer of 0 is not the correct value and is not reachable in this input, so it earns 0 points. Zero is still a normal number to compare.',
  'edge-repeated-answers': 'The same answer can appear more than once in the list. Each copy is graded on its own, so both copies of 10 earn 5 points each.',
  'edge-mixed-grades': 'One input can produce all three grades at once: an exact match, a reachable wrong value, and an unreachable value. Each answer receives its own grade.',
  'edge-maximum-digits': 'With nine multiplications, every grouping gives the same product, so only one value is reachable. The answers in the list do not match it, so the total is 0.',
}

const IMPLEMENTATION_PHASE = {
  start: 'start',
  orders: 'orders',
  grade: 'grade',
  done: 'done',
}

// One beat per trace frame for the implementation scenes; a text beat when no frame matches.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION_PHASE[scene.id]) {
    const note = PHASE_SCENES[scene.id]
    const steps = run ? run.frames.filter(frame => (frame.kind ?? frame.phase) === scene.id) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${note} ${step.message}`, step }))
    return [{ title: scene.title, narration: note }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
