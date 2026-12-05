// Scene-to-beat mapping for the guided story. Pure JS with no imports and no JSX, so the node test can load it directly.

// Six authored input pairs for the edge-case scenes. They are written for this lesson, not taken from any problem statement.
export const edgeExamples = {
  oppositeCancel: [6, -6],
  zeroOperand: [0, -42],
  bothNegative: [-25, -17],
  negativeReduces: [20, -35],
  upperLimit: [100, 100],
  lowerLimit: [-100, 37],
}

// Edge-case scenes: which authored example they show, and the narration for the beat.
const EDGE_SCENES = {
  'edge-opposite-cancel': {
    example: 'oppositeCancel',
    narration: 'Opposite values cancel exactly, so the sum is zero. Six steps up and six steps down bring the total back to where it started. Nothing is left over.',
  },
  'edge-zero-operand': {
    example: 'zeroOperand',
    narration: 'Zero adds nothing, so the other operand is the answer unchanged. Zero is valid in either position, and here 0 plus -42 stays at -42.',
  },
  'edge-both-zero': {
    example: null,
    narration: 'Two zeros add to zero. Each operand contributes nothing, so no movement happens on the number line. The answer is the single point at zero.',
  },
  'edge-both-negative': {
    example: 'bothNegative',
    narration: 'Two negative operands both move down, so their magnitudes add. The sign stays negative, and the result is further below zero than either operand.',
  },
  'edge-negative-reduces': {
    example: 'negativeReduces',
    narration: 'A negative second operand lowers the first. Here 20 moves down 35 steps, so the sum drops below zero even though the first operand is positive.',
  },
  'edge-upper-limit': {
    example: 'upperLimit',
    narration: 'The largest allowed operands are 100 and 100. Their sum is 200, which lies outside the operand range. The limit applies to the inputs, not to the result.',
  },
  'edge-lower-limit': {
    example: 'lowerLimit',
    narration: 'The smallest allowed first operand is -100. Adding 37 moves it up to -63. The bounds themselves are accepted as valid inputs.',
  },
  'edge-invalid-input': {
    example: null,
    narration: 'A value that is not an integer, or lies outside -100 to 100, is rejected before the trace starts. No sum is built for that input, so there is nothing to compare.',
  },
}

const TEXT = {
  'input-output': 'The input is a JSON object with two integers, num1 and num2, each from -100 to 100. The output is one integer, their sum. The visualizer reads both values before the trace begins.',
  'expected-answer': 'The answer is num1 plus num2, computed with ordinary signed arithmetic. A negative operand moves the total below zero, and a positive one moves it up. The expected sum for the current input is shown in the scene.',
  'sum-rule': 'Adding two signed integers combines their signed amounts. The sign of each operand gives its direction, and the magnitude gives its distance. The result is a single integer.',
  'number-line': 'Picture both integers on a number line. Start at num1 and move by num2: right for a positive value, left for a negative one. The stopping point is the sum.',
  'signs-decide-direction': 'The sign of the second operand decides the direction of the move. A positive operand moves right, a negative operand moves left, and zero stays put. The magnitude sets the distance.',
  'order-free': 'Addition does not depend on order, so starting from num2 and moving by num1 reaches the same point. Swapping the operands leaves the sum unchanged.',
  'repeated-steps': 'Start at num1 and take one unit step per unit of num2, in the direction of its sign. This is correct and easy to picture, but the work grows with the size of num2. It is a check, not the chosen method.',
  'bit-adder': 'Add in binary: XOR gives the bits without carries, and AND shifted left gives the carries, repeated until no carry remains. It works on fixed-width integers but needs careful handling of negative values. That complexity buys nothing for two small integers.',
  'direct-addition': 'Use the language addition on the two values. It is one operation no matter how large the numbers are, and these values fit easily in a standard integer. The trace uses this approach.',
  'chosen-strategy': 'Use direct addition: one operation on the two values, with constant time and constant space. No alternative in this lesson is simpler, so none is needed.',
}

// Implementation scenes draw one beat per trace frame in their phase. These notes explain each phase's code.
const PHASE_NOTES = {
  setup: 'The function receives both operands and starts the addition from num1. The sum is computed on the next line, so this step records the inputs.',
  done: 'The return line hands the sum back to the caller. The trace shows the finished value next to both operands.',
}

// One beat per frame for the implementation scenes, and one beat per frame for the walkthrough; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.source === 'algorithm-trace-filtered') {
    if (!run) return []
    const note = PHASE_NOTES[scene.phase] ?? ''
    return run.frames
      .filter(frame => frame.phase === scene.phase)
      .map(step => ({ title: scene.title, narration: `${note} ${step.message}`.trim(), step }))
  }
  if (scene.source === 'algorithm-trace') {
    if (!run) return []
    return run.frames.map(step => ({ title: scene.title, narration: step.message, step }))
  }
  const edge = EDGE_SCENES[scene.id]
  if (edge) {
    if (!edge.example) return [{ title: scene.title, narration: edge.narration }]
    const [num1, num2] = edgeExamples[edge.example]
    return [{ title: scene.title, narration: edge.narration, example: { num1, num2, sum: num1 + num2 } }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
