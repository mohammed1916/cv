// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs (target and maxDoubles). They are invented for this visualizer, not copied from any statement.
export const edgeExamples = {
  single: { target: 1, maxDoubles: 0 },
  noDoublings: { target: 7, maxDoubles: 0 },
  powerOfTwo: { target: 16, maxDoubles: 4 },
  oddStart: { target: 9, maxDoubles: 1 },
  surplus: { target: 8, maxDoubles: 10 },
  runOut: { target: 26, maxDoubles: 3 },
}

// Each edge-case scene shows one of the examples above (or none, for a text-only scene).
export const edgeScenePlan = {
  'edge-target-one': 'single',
  'edge-no-doublings': 'noDoublings',
  'edge-power-of-two': 'powerOfTwo',
  'edge-odd-start': 'oddStart',
  'edge-surplus-doublings': 'surplus',
  'edge-doublings-run-out': 'runOut',
  'edge-limit-reached': 'runOut',
}

// Trace phases drawn by each implementation scene.
const TRACE_PHASES = {
  'halve-step': ['halve'],
  'decrement-step': ['decrement'],
  'finish-step': ['finish'],
  'done-step': ['done'],
}

const PHASE_NARRATION = {
  halve: 'The current value is even, so its last move could have been a doubling. Undoing it halves the value and spends one doubling.',
  decrement: 'The current value is odd, or no doublings are left, so the last move must have been an increment. Undoing it subtracts one and counts one move.',
  finish: 'No doublings remain, so every earlier move must be an increment. The rest of the path costs one move per unit above one.',
  done: 'The value has been undone down to one. The answer is the moves counted so far plus the increments needed for what remains.',
}

const FALLBACK = {
  'halve-step': 'This input never needs to undo a doubling, so the halving step does not run. The path is already settled by the other steps.',
  'decrement-step': 'This input has no odd value to undo while doublings remain, so the decrement step does not run. Every backward move is a halving.',
  'finish-step': 'The doublings are enough to reach one, so no increments are left to count. This step does not run for this input.',
  'done-step': 'The total is reported once the trace finishes. This input has no separate result step to show.',
}

const TEXT = {
  'input-output': 'The input is a target score and a limit on doublings, given as a JSON object. The output is the fewest moves needed to reach the target from one.',
  'expected-answer': 'The answer is one number: the smallest count of moves that reaches the target. Only the target and the doubling limit decide it.',
  'move-rule': 'Starting from one, each move either adds one or doubles the value. Working backward, an even value may have come from doubling, while an odd value must have come from adding one.',
  'edge-target-one': 'A target of one is already the starting value, so no moves are needed. The answer is zero and no backward step runs.',
  'edge-no-doublings': 'With no doublings allowed, every move is an increment. The answer is the target minus one, because each step from one adds exactly one.',
  'edge-power-of-two': 'A power of two can be reached by repeated doubling, so each backward step halves the value. The doublings are spent exactly when the value reaches one.',
  'edge-odd-start': 'An odd target cannot have come from doubling, so the first backward move subtracts one. After that, the remaining value is even and can be halved while doublings last.',
  'edge-surplus-doublings': 'When more doublings are allowed than the target needs, the extra allowance is never used. The answer depends only on how many halvings reach one.',
  'edge-doublings-run-out': 'Once the doublings are spent, the remaining value cannot be halved. Every further backward move is a decrement, so the rest costs one move per unit above one.',
  'edge-limit-reached': 'The limit can run out in the middle of the path. The moves before that point are doublings and decrements, and the moves after it are only increments.',
  'edge-large-target': 'A target near one billion would take too many steps one at a time. Halving shrinks the value quickly, so the work grows with the logarithm of the target.',
  'work-backwards': 'Starting from the target and working toward one is easier than building forward. Each backward move has to undo a single forward move.',
  'halve-when-even': 'When the value is even and a doubling remains, halving it is the cheaper way back. Keeping the value even only when it helps is what keeps the path short.',
  'increments-after-budget': 'When no doublings remain, the only forward move left is adding one. The path from the current value to one is then a fixed number of increments.',
  'forward-search': 'One approach tries every sequence of add and double moves from one. It is correct, but the number of sequences grows very quickly with the target.',
  'forward-table': 'A table indexed by the value and the doublings used would record the fewest moves for each state. It is correct, but the table can be large for big targets.',
  'backward-branching': 'Working backward, each value could undo either a doubling or a decrement when both are possible. Trying both branches at every step is correct but multiplies the work.',
  'chosen-strategy': 'Work backward with a greedy rule: halve an even value while doublings remain, and subtract one otherwise. Once the doublings are gone, count the remaining increments directly.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = TRACE_PHASES[scene.id]
  if (phases) {
    const frames = (run?.frames ?? []).filter(frame => {
      const kind = frame.kind ?? frame.phase
      // The opening frame has no move yet; it is not an undo step.
      return phases.includes(kind) && !(frame.phase === 'halve' && frame.rows.length === 0)
    })
    if (frames.length) return frames.map(frame => ({ title: scene.title, narration: `${PHASE_NARRATION[frame.phase]} ${frame.message}`, step: frame }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] }]
  }
  const text = TEXT[scene.id] ?? scene.title
  return [{ title: scene.title, narration: text }]
}
