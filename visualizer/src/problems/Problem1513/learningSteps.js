// Pure JavaScript for the guided story: narration, edge-case inputs and the beats for each scene.
import { buildTrace, parseInput } from './algorithm.js'

// Each requirement scene is one edge case the solver treats differently. The answers are checked by the tests.
export const EDGE_CASES = [
  {
    id: 'edge-single-one', input: '1', answer: 1,
    narration: 'The string "1" has one position holding a one, and that position alone is one substring. It is the smallest input with a nonzero answer. The solver returns 1 for it.',
  },
  {
    id: 'edge-single-zero', input: '0', answer: 0,
    narration: 'The string "0" has no ones, so no substring can consist only of ones. The answer is 0 even though the input is as short as allowed. The solver returns 0 for it.',
  },
  {
    id: 'edge-all-zeros', input: '0000', answer: 0,
    narration: 'Every position holds a zero, so the block of ones never grows above length 0. Each zero resets the block, and the total stays at 0. The solver returns 0 for "0000".',
  },
  {
    id: 'edge-one-block', input: '111', answer: 6,
    narration: 'The block "111" has three ending positions, with 1, 2 and 3 substrings ending at them. Each new one extends the block and adds the new block length to the total. The solver returns 6 for "111".',
  },
  {
    id: 'edge-zero-splits', input: '1001', answer: 2,
    narration: 'The two ones sit on opposite sides of the zero, so no substring can cover both of them. Each one forms a block of length 1 on its own, which gives 1 + 1 = 2. The solver returns 2 for "1001".',
  },
  {
    id: 'edge-repeated-zeros', input: '1010101', answer: 4,
    narration: 'Every block of ones has length 1 because a zero follows each one. Four separate ones give four single-character substrings, so the answer is 4. The solver returns 4 for "1010101".',
  },
  {
    id: 'edge-trailing-zero', input: '1110', answer: 6,
    narration: 'The final zero closes the block but does not remove any substring already counted. The three ones before it still contribute 1 + 2 + 3 = 6. The solver returns 6 for "1110".',
  },
  {
    id: 'edge-max-block', input: '1'.repeat(200), answer: 20100,
    narration: 'A block of 200 ones is the longest input the statement allows. Its substrings number 200 times 201 divided by 2, which is 20100. The solver returns 20100 for this input.',
  },
  {
    id: 'edge-modulo-bound', input: '1'.repeat(150) + '0' + '1'.repeat(49), answer: 12550,
    narration: 'For any valid input the answer is at most 20100, far below 1000000007, so the modulo never changes the value. This input has a 150-one block and a 49-one block split by a zero, giving 11325 + 1225 = 12550. The solver still applies the modulo because the statement asks for it.',
  },
]

const TEXT = {
  'input-output': 'The input is one string made only of the characters 0 and 1, with between 1 and 200 characters. Each character is one position, and a substring is any unbroken run of consecutive positions. The solver reads the whole string once, from left to right.',
  'expected-output': 'The answer counts substrings that contain only ones, and two equal-looking substrings at different positions count twice. The count is reported modulo 1000000007 as the statement requires. For this input size the total never reaches that bound.',
  'ending-count': 'Every substring has a last position, so the substrings can be grouped by where they end. At a one that follows r consecutive ones, exactly r substrings end there, because each of those r starts gives a valid substring. Adding those counts over all positions gives the answer without listing any substring.',
  'zero-resets': 'A zero cannot belong to any all-ones substring, so a substring that crosses a zero is never valid. That is why the block length must drop back to 0 at each zero before the next one is counted. Restarting the length is the operation that keeps crossing substrings out.',
  'running-total': 'Adding the current block length to a running total at every one collects the per-position counts in order. The block length is a single number, so memory does not grow with the string. Each character is read once, so the time is linear.',
  'brute-force': 'Try every start and end pair, and check whether all characters between them are ones. With n characters there are about n squared pairs, and a naive check can take up to n steps each, so the cost is O(n cubed). It is the easiest version to trust, but it repeats the same checks for overlapping substrings.',
  'block-formula': 'First find each maximal block of ones with length L, then add L times (L + 1) divided by 2 for that block. This works because a block of length L contains exactly that many all-ones substrings. It runs in O(n) time, but it needs block boundaries first, so it is more bookkeeping than one pass.',
  'split-by-zeros': 'Splitting the string on the character 0 produces the blocks directly, and the block formula is applied to each piece. In many languages this is short to write and runs in O(n) time. It creates new strings, so it uses O(n) extra space that the single pass avoids.',
  'chosen-approach': 'The single pass costs O(n) time and O(1) extra space and needs no splitting or boundary search. It keeps every block count inside one running number, which makes it the simplest correct method here. The solution chooses it over the alternatives.',
}

// Implementation scenes map to one trace phase each. The walkthrough shows every frame of the chosen input.
export const PHASE_SCENES = {
  'start-state': 'start',
  'read-character': 'scan',
  'extend-block': 'extend',
  'add-substrings': 'add',
  'break-block': 'reset',
  finish: 'done',
}

function operationNarration(phase, step) {
  const { index, char, run: block, total } = step.snapshot
  if (phase === 'start') return `Before any character is read, the total is ${total} and the block length is ${block}. Both values start at zero, so the first one has nothing to extend.`
  if (phase === 'scan') return `Position ${index} holds "${char}". The loop branches on whether this character is a one.`
  if (phase === 'extend') return `Position ${index} is a one, so the block length grows to ${block}. That many substrings end at this position, one for each start inside the block.`
  if (phase === 'add') return `Adding ${block} to the total gives ${total}. The total is kept modulo 1000000007 as the statement requires.`
  if (phase === 'reset') return `Position ${index} is a zero, so the block length returns to ${block}. No substring that reaches back across this zero can be counted later.`
  return `The loop has finished. The total ${total} is the answer, and it is the value the solver returns.`
}

export function getLearningSteps({ scene, run }) {
  const edge = EDGE_CASES.find(item => item.id === scene.id)
  if (edge) return [{ title: scene.title, narration: edge.narration, edge: { input: edge.input, answer: edge.answer } }]
  const phase = PHASE_SCENES[scene.id]
  if (phase) {
    const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: 'This operation does not happen for the current input.', phase }]
    return frames.map(step => ({ title: scene.title, narration: operationNarration(phase, step), step, phase }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// Exact answer for any input, used by the tests to check the edge examples.
export function answerOf(input) {
  return buildTrace(parseInput(input)).result
}
