// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs, least significant digit first. None of them is copied from a problem statement.
export const edgeExamples = {
  unequal: { l1: [3, 1], l2: [6, 8, 2] },
  finalCarry: { l1: [5, 5], l2: [5, 5] },
  carryChain: { l1: [9, 9, 9], l2: [1] },
  bothZero: { l1: [0], l2: [0] },
  single: { l1: [7], l2: [2] },
  leadingZeros: { l1: [0, 0, 1], l2: [0] },
}

// Implementation scenes, one per trace phase. Each scene shows the frames of its phase.
const PHASE_SCENES = {
  'setup': ['init'],
  'loop-check': ['check_loop'],
  'read-digits': ['get_vals'],
  'sum-column': ['sum'],
  'carry-digit': ['carry'],
  'append-digit': ['append'],
  'advance-pointers': ['advance'],
  'return-result': ['done'],
}

const TEXT = {
  'input-output': 'The input is two digit lists, each given least significant digit first. The output is one digit list holding the sum in the same order. The lists in this run are shown in the scene.',
  'expected-answer': 'The answer is the digit list of the sum of the two numbers. It is produced by the same column steps that the algorithm trace follows.',
  'digit-order-rule': 'Index 0 of each list is the ones digit, so the digits line up by position from the start. Reading the lists in this order lets the carry move to the next position as the loop runs. The result is written in the same order.',
  'edge-empty-list': 'The problem gives each number as at least one digit, so an empty list has no value to add. The visualizer rejects an empty list before any step runs. A list of one zero is the smallest valid number.',
  'edge-digit-range': 'Each entry must be a whole digit from 0 to 9. A value such as 10 would break the column arithmetic, so the input check rejects it before the run. Two digits and a carry add up to at most 19, so one carry is always enough.',
  'column-alignment': 'Because both lists start with the ones digit, the digit at index i in each list sits in the same column. Adding those two digits is the correct first step for every column. A missing digit in the shorter list is treated as zero.',
  'carry-hand-off': 'A column sum of ten or more leaves a carry of one for the next column. Only that single number needs to pass from one column to the next. The loop keeps passing it on until no carry is left.',
  'digit-and-carry-split': 'Dividing a column sum by ten gives the carry, and the remainder after dividing by ten gives the digit kept in this column. For a sum of 13, the carry is 1 and the digit is 3. Both values are computed from the same sum.',
  'convert-to-number': 'The lists could be turned into whole numbers, added, and turned back into digits. This is easy to read, but a fixed-width integer type cannot hold very long inputs. It also needs an extra pass to rebuild the digit list.',
  'pad-and-add': 'The shorter list can be padded with zeros to the same length, and the columns then added in one fixed loop. The idea is the same as the chosen method, but the padded zeros cost extra memory. It is a useful way to see that a missing digit is simply zero.',
  'recursive-tails': 'Each call adds the first digits of both lists and the carry, then recurses on the rest of both lists. The recursion stops when both lists are empty and no carry is left. The call depth equals the longer list length, which can be large for long inputs.',
  'chosen-approach': 'Walk both lists once, from the ones digit upward, keeping one carry. Each column does constant work, so the time is proportional to the longer list. The result is built as you go, so no separate pass is needed.',
}

const EDGE = {
  'edge-unequal-lengths': 'The first list has two digits and the second has three. Once the first list runs out, its missing digits count as zero, so the last column is just the leftover digit of the longer list plus the carry. This keeps the length of the result equal to the longer input.',
  'edge-final-carry': 'Both lists end, but the last column still produces a carry of one. That carry becomes a new most significant digit in the result. The result is therefore one digit longer than either input.',
  'edge-carry-chain': 'Adding one to a list of nines makes every column produce ten, so the carry runs through the whole list. The loop has to keep going past the end of the longer list until the carry is cleared. The sum has one more digit than the longer input.',
  'edge-both-zero': 'Both lists hold a single zero, so the first column sum is zero and there is no carry. The loop runs once and the result is a single zero. This input confirms that zero is treated as a real digit, not as an empty list.',
  'edge-single-digit': 'Each list has one digit, so the loop runs once. The sum is 9 with no carry, so the result is one digit. This is the simplest case for checking the column rule.',
  'edge-leading-zeros': 'The first list is the number 100, so its two higher-order digits are zeros stored at the end of the array. Those columns add nothing, so the result keeps them and has the same length as the longer list. The output is not trimmed.',
}

// One beat per frame for the implementation scenes, with the frame's reason and its message.
export function getLearningSteps({ scene, run }) {
  const phases = PHASE_SCENES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `${scene.title} does not run for this input.` }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
