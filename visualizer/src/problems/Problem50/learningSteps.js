// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  zeroExponent: { x: 3.5, n: 0 },
  negativeExponent: { x: 2, n: -3 },
  negativeBaseOdd: { x: -2, n: 5 },
  negativeBaseEven: { x: -3, n: 4 },
  zeroBase: { x: 0, n: 7 },
  fractionBase: { x: 0.5, n: 4 },
  hugeExponent: { x: 1, n: 2147483647 },
}

// Expected powers for the inputs above, checked by the node tests against Math.pow.
export const edgeAnswers = {
  zeroExponent: 1,
  negativeExponent: 0.125,
  negativeBaseOdd: -32,
  negativeBaseEven: 81,
  zeroBase: 0,
  fractionBase: 0.0625,
  hugeExponent: 1,
}

// The input the rule scene draws: a negative exponent on a non-integer base.
export const RULE_EXAMPLE = { x: 4, n: -2 }

// Which authored input each edge scene draws.
export const EDGE_FOR_SCENE = {
  'edge-zero-exponent': 'zeroExponent',
  'edge-negative-exponent': 'negativeExponent',
  'edge-negative-base-odd': 'negativeBaseOdd',
  'edge-negative-base-even': 'negativeBaseEven',
  'edge-zero-base': 'zeroBase',
  'edge-fraction-base': 'fractionBase',
  'edge-huge-exponent': 'hugeExponent',
}

// Trace frames that feed each implementation scene (see storyGuide.json).
export const FRAME_FILTERS = {
  'sign': frame => frame.phase === 'setup',
  'start': frame => frame.phase === 'init',
  'loop-check': frame => frame.phase === 'check',
  'bit-multiply': frame => (frame.phase === 'bit' && frame.bit === 1) || frame.phase === 'multiply',
  'bit-skip': frame => frame.phase === 'bit' && frame.bit === 0,
  'square': frame => frame.phase === 'square',
  'shift': frame => frame.phase === 'shift',
  'done': frame => frame.phase === 'done',
}

// The exponent has at most 31 bits, so a scene shows at most this many frames and the walkthrough shows the rest.
export const MAX_BEATS = 16

const TEXT = {
  'input-output': 'The input is a number x and an integer n. The output is x raised to the power n. x may be a fraction or negative, and n may be negative or zero.',
  'expected-answer': 'For the current input, the expected power is shown below. A very large result can overflow and show as Infinity, and a very small one can round to 0.',
  'rule-integer-exponent': 'n can be any 32-bit integer, so it may be negative, zero or more than two billion. A negative n means one divided by x to the power minus n. In this example 4 to the power -2 is one sixteenth.',
  'edge-zero-exponent': 'Any x to the power 0 is 1. The exponent has no bits to read, so the result stays at its starting value.',
  'edge-negative-exponent': 'A negative exponent is turned around first: the base becomes 1/x and the exponent becomes positive. Then the usual loop runs.',
  'edge-negative-base-odd': 'A negative base raised to an odd power stays negative. The sign is carried along by the multiplications, so no special step is needed.',
  'edge-negative-base-even': 'A negative base raised to an even power becomes positive. Squaring always gives a positive power, and only even counts of negative factors are multiplied in.',
  'edge-zero-base': 'Zero to any positive power is 0. The first multiplication by the power makes the result 0, and it stays 0. A negative exponent with base zero is rejected, because it would divide by zero.',
  'edge-fraction-base': 'A base between 0 and 1 shrinks as the exponent grows. The same loop works, and the result gets smaller with each multiplication.',
  'edge-huge-exponent': 'The largest n has 31 bits, all set to 1. The loop still runs only 31 times, one per bit, instead of two billion times.',
  'intuition-bits': 'Write n in binary. x to the power n is the product of x to the power 2 to the k, for every bit k that is 1.',
  'intuition-squares': 'Squaring x to the power 2 to the k gives x to the power 2 to the k + 1. So one squaring per bit produces every power the product might need.',
  'intuition-negative-flip': 'For a negative n, x to the power n equals 1/x to the power minus n. Flipping the base once at the start lets the loop work only with a positive exponent.',
  'alt-repeat-multiply': 'One approach multiplies x by itself n times. It is simple, but for n near two billion it needs two billion multiplications.',
  'alt-recursive-halving': 'Another approach computes x to the power n/2 recursively and squares it, multiplying by x once more when n is odd. It is logarithmic, but it uses a call stack as deep as the number of bits.',
  'alt-iterative-bits': 'The third approach reads the bits of n in a loop, squaring the power each time and multiplying it in when the bit is 1. It is logarithmic and uses constant memory.',
  'chosen-strategy': 'Flip the base when n is negative, then read the exponent bit by bit, squaring the power each time. The loop runs once per bit, so the time is logarithmic in n. The memory is a few numbers.',
}

const IMPLEMENTATION_TEXT = {
  'sign': 'The sign of n decides whether the base is flipped first.',
  'start': 'The result starts at 1, and the power starts at the base.',
  'loop-check': 'The loop continues while the remaining exponent still has bits.',
  'bit-multiply': 'The lowest bit is 1, so the current power is multiplied into the result.',
  'bit-skip': 'The lowest bit is 0, so the current power is left out.',
  'square': 'The power is squared, ready for the next bit.',
  'shift': 'The remaining exponent is halved, which drops the bit just read.',
  'done': 'No bits remain, so the accumulated result is the answer.',
}

const MISSING_TEXT = {
  'loop-check': 'The exponent of the current input is 0, so the loop condition is checked once and the loop body never runs.',
  'bit-multiply': 'The exponent of the current input is 0, so no bit is 1 and nothing is multiplied in.',
  'bit-skip': 'Every bit of the current exponent is 1, so no multiplication is skipped.',
  'square': 'The exponent of the current input is 0, so the power is never squared.',
  'shift': 'The exponent of the current input is 0, so there is no bit to drop.',
}

// One beat per trace frame (up to MAX_BEATS) for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const filter = FRAME_FILTERS[scene.id]
  if (filter) {
    if (!run) return []
    const frames = run.frames.filter(filter)
    if (!frames.length) return [{ title: scene.title, narration: MISSING_TEXT[scene.id] ?? 'This step does not run for the current input. The next scene continues the same trace.' }]
    const shown = frames.slice(0, MAX_BEATS)
    return shown.map((frame, index) => {
      const more = index === shown.length - 1 && frames.length > shown.length
        ? ` The walkthrough shows the other ${frames.length - shown.length} steps of this kind.` : ''
      return { title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}${more}`, frame }
    })
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
