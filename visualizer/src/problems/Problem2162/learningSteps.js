// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are invented for this visual, not copied from any problem statement.
// Expected answers (checked in learningSteps.test.mjs): seconds90 10, seconds119 9, leadingZero 6, repeated 17, tiny 4, large 400.
export const edgeExamples = {
  seconds90: { startAt: 4, moveCost: 3, pushCost: 2, targetSeconds: 90 },
  seconds119: { startAt: 0, moveCost: 1, pushCost: 2, targetSeconds: 119 },
  leadingZero: { startAt: 3, moveCost: 5, pushCost: 1, targetSeconds: 5 },
  repeated: { startAt: 2, moveCost: 1, pushCost: 4, targetSeconds: 1200 },
  tiny: { startAt: 1, moveCost: 9, pushCost: 4, targetSeconds: 1 },
  large: { startAt: 9, moveCost: 100, pushCost: 100, targetSeconds: 6039 },
}

// Which edge example each requirement scene shows.
export const edgeScenes = {
  'edge-seconds-only': 'seconds90',
  'edge-seconds-over-59': 'seconds119',
  'edge-leading-zero': 'leadingZero',
  'edge-repeated-digits': 'repeated',
  'edge-minutes-only': 'repeated',
  'edge-start-on-digit': 'tiny',
  'edge-smallest-target': 'tiny',
  'edge-largest-target': 'large',
}

// Implementation scene -> trace phase whose frames it narrates.
const PHASE_SCENES = {
  'candidate-enumerate': 'candidate',
  'cost-price': 'cost',
  'best-keep': 'best',
  'done-result': 'done',
}

const TEXT = {
  'input-output': 'The input is a JSON object with a starting finger digit, a move cost, a push cost and a target in seconds. The output is the lowest total cost of entering a display time that equals the target. Each cost is an integer from 1 to 100, except the starting digit, which is from 0 to 9.',
  'expected-answer': 'The answer is the cheapest of all valid minute and second pairs. For the example shown, the minimum cost is the number printed below. Every other pair is compared against it.',
  'digit-rule': 'Each digit pressed costs the push cost. If the digit differs from the digit the finger is resting on, the finger first pays the move cost. A repeated digit therefore costs only its push.',
  'edge-seconds-only': 'A target under 60 seconds has the minutes field at zero, so its display is just the seconds digits. Writing it as 1 minute and a shorter second count is another valid pair. The cheapest valid pair is the answer, and this example shows both pairs being priced.',
  'edge-seconds-over-59': 'The seconds field may hold up to 99, so 119 seconds can be shown only as 1 minute and 59 seconds. Writing it as 0 minutes and 119 seconds is not allowed. This example has just one valid pair, so its cost is the answer.',
  'edge-leading-zero': 'A display of 5 seconds is typed as the digits 5 alone, because leading zeros are not pressed. The finger starts on 3, so pressing 5 pays one move and one push. Dropping the zeros is what keeps this cost low.',
  'edge-repeated-digits': 'A target of 1200 seconds is 20 minutes, or 19 minutes and 60 seconds. Repeated zeros cost only a push each, since the finger is already resting on them. Comparing the two representations shows which repeats are cheaper.',
  'edge-minutes-only': 'A target that is an exact number of minutes has seconds equal to zero. Those zeros are typed as digits, and the finger stays on 0 for each of them. This is the same repeated-digit pattern with a different split.',
  'edge-start-on-digit': 'The finger starts on digit 1, and the only display digit is 1. No move is needed, so the cost is just one push. The starting digit is part of the cost, not an extra step.',
  'edge-smallest-target': 'A one-second target has only one valid pair, 0 minutes and 1 second, so the display is the single digit 1. The cost is that one push plus a move only if the finger starts on another digit. In this example the answer is one push.',
  'edge-largest-target': 'The largest target is 6039 seconds, which is 99 minutes and 99 seconds. Its display is 9999, and the finger starts on 9, so no moves are needed. The answer is four pushes at the push cost.',
  'digits-from-time': 'A cooking time is shown as its minutes and seconds written as four digits. Leading zeros are dropped when the digits are pressed. Each candidate pair therefore gives a different digit sequence to press.',
  'finger-cost': 'Pressing a digit always costs the push cost. The finger also pays the move cost when it moves to a different digit. The cheapest sequence is the one with the fewest expensive moves.',
  'many-pairs': 'A target can usually be written as several minute and second pairs, such as 1 minute with 30 seconds or 0 minutes with 90 seconds. Each pair gives a different digit sequence. Every valid pair has to be priced before the cheapest is known.',
  'try-all-minutes': 'The minutes can only be from 0 to 99, so there are at most 100 choices. For each minute value, the seconds are fixed by the target. Trying all of them is quick and covers every valid pair.',
  'try-all-strings': 'One alternative is to try every digit string of up to four digits. That is correct but wasteful, since most strings do not show the target. Checking each string is much more work than the minute enumeration.',
  'dp-over-digits': 'A dynamic program could track the finger digit as it presses each position. That also works, but this problem has so few candidates that the direct method is clearer. The extra state is not needed for the limits.',
  'chosen-strategy': 'Enumerate every valid minute value, price its digit sequence, and keep the cheapest. The candidate count is at most 100, so the work is tiny. This keeps the visual simple and the answer easy to check.',
}

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${step.why ?? ''} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: `No ${phase} step runs for this input, so this scene only describes it.` }]
  }
  const edge = edgeScenes[scene.id]
  if (edge) return [{ title: scene.title, narration: TEXT[scene.id], example: edge }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
