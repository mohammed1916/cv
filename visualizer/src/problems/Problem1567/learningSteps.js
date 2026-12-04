// Pure scene logic for the guided story. Nothing here renders; LearningScenes.jsx draws the pictures.
import { buildTrace } from './algorithm.js'

// Authored edge inputs. Each one is used by one edge scene and is not taken from any statement.
export const edgeExamples = {
  'edge-lone-negative': { label: 'One negative value', input: [-7] },
  'edge-all-zeros': { label: 'Only zeros', input: [0, 0] },
  'edge-even-negatives': { label: 'Four negatives', input: [-2, -5, -1, -8] },
  'edge-odd-negatives': { label: 'Three negatives', input: [-2, -5, -1] },
  'edge-zero-splits': { label: 'Zero in the middle', input: [4, 0, -3, 2, -6, 1] },
  'edge-single-positive': { label: 'One positive value', input: [6] },
}

const sentence = parts => parts.filter(Boolean).join(' ')

// The phase-level narration. Each returns two sentences, built from the trace's own snapshots.
function narrateFrame(frame, before) {
  const s = frame.snapshot
  switch (frame.kind) {
    case 'start':
      return sentence(['Nothing has been read yet, so pos, neg and best all start at 0.',
        'pos will count the longest subarray ending here with a positive product, and neg the longest with a negative product.'])
    case 'read':
      return sentence([`Read ${s.x} at index ${s.index}.`,
        s.x === 0 ? 'Zero erases every product through it, so both running lengths are about to reset.'
          : s.x > 0 ? 'A positive value keeps every sign, so each running length can grow by one.'
            : 'A negative value flips every sign, so the two running lengths swap roles.'])
    case 'zero':
      return sentence([`Zero makes every product through index ${s.index} equal to 0.`,
        'Both pos and neg reset to 0, so no positive run can cross this position.'])
    case 'grow':
      return sentence([`${s.x} is positive, so the signs are kept: pos grows from ${before.pos} to ${s.pos}.`,
        s.neg ? `neg grows from ${before.neg} to ${s.neg}.` : 'No negative run ends here, so neg stays 0.'])
    case 'flip':
      return sentence([`${s.x} is negative, so the signs flip: the old negative run (${before.neg}) becomes the new positive run, and the old positive run (${before.pos}) becomes the new negative run.`,
        `This gives pos = ${s.pos}${before.neg ? '' : ', since there was no negative run to extend'} and neg = ${s.neg}.`])
    case 'best':
      return sentence([`Compare the old best ${before.best} with pos = ${s.pos}, and keep the larger.`,
        `The best so far is now ${s.best}${s.best === before.best ? ', so it did not change' : ''}.`])
    case 'done':
      return sentence([`The loop has read every value, so the answer is the best length, ${s.best}.`,
        'That is the longest stretch whose product is strictly positive.'])
    default:
      return frame.message
  }
}

// Narration for one implementation phase: every frame of that phase, with the frame before it for comparison.
function phaseBeats(run, phase) {
  const beats = []
  run.frames.forEach((frame, k) => {
    if (frame.phase !== phase) return
    const before = run.frames[k - 1]?.snapshot ?? { pos: 0, neg: 0, best: 0 }
    beats.push({ title: phase, narration: narrateFrame(frame, before), step: frame })
  })
  return beats
}

const requirementText = {
  'req-subarray': ['The subarray must be contiguous: a run of neighbouring values, not any picked subset.', 'Every answer in this problem is one unbroken stretch that the scan can extend one value at a time.'],
  'req-positive-product': ['The product only needs to be strictly positive, so its size does not matter.', 'Only the sign of each value and whether any value is zero decide the result.'],
  'req-zero-breaks': ['A zero makes any product that includes it equal to 0, so it can never sit inside a positive subarray.', 'The scan therefore starts fresh after each zero.'],
  'req-negatives-count': ['An even number of negative values inside a subarray gives a positive product, and an odd number gives a negative one.', 'Each negative value flips the sign, which is why the two running lengths swap.'],
}

const problemText = {
  'problem-goal': ['Find the longest subarray whose product is strictly positive.', 'The answer is a length, not the subarray itself.'],
  'problem-input-output': ['The input is an array of 1 to 16 integers from -9 to 9.', 'The output is one number: the length of the longest positive-product subarray, or 0 if none exists.'],
}

const approachText = {
  'alt-brute-force': ['Try every start and end, multiply the signs, and keep the longest positive stretch.', 'That is O(n^2) work, which is fine for 16 values but wastes the structure of the signs.'],
  'alt-sign-window': ['Split the array at zeros, then in each piece find the longest stretch with an even count of negatives.', 'It works, but it needs prefix bookkeeping and two passes over each piece.'],
  'alt-two-lengths': ['Keep pos and neg for each ending position, updated from the previous position alone.', 'One pass and two numbers of memory are enough, and the sign rule is written directly in the update.'],
  'chosen-two-lengths': ['The chosen method is the two running lengths from the last step.', 'It runs in O(n) time and O(1) extra space, and each beat of the walkthrough is one value read.'],
}

const intuitionText = {
  'intuition-running-lengths': ['For each end position, the best positive run and the best negative run are both lengths ending there.', 'Keeping just these two numbers is enough to answer the question for every end position.'],
  'intuition-negative-flips': ['Multiplying by a negative number turns a positive product into a negative one and back.', 'So a new negative value makes the old negative run the new positive one.'],
  'intuition-zero-resets': ['A zero is a wall: every subarray through it has product 0.', 'Both running lengths go back to 0 and the scan starts a fresh run after it.'],
}

function edgeBeats(scene) {
  const example = edgeExamples[scene.id]
  if (!example) return null
  const trace = buildTrace(example.input)
  const last = trace.frames.at(-1)
  return [{ title: scene.title, narration: sentence([
    `For ${JSON.stringify(example.input)}, the answer is ${trace.result}.`,
    scene.id === 'edge-lone-negative' ? 'A single negative value gives a product below zero, so no positive subarray exists.'
      : scene.id === 'edge-all-zeros' ? 'Each zero resets both lengths, so nothing survives and the answer stays 0.'
        : scene.id === 'edge-even-negatives' ? 'With four negatives the whole array has a positive product, so the full length is the answer.'
          : scene.id === 'edge-odd-negatives' ? 'Three negatives make the whole array negative, so the answer is the longest pair that drops one negative.'
            : scene.id === 'edge-zero-splits' ? 'The zero separates the array, so the scan keeps only the stretch after it that has an even count of negatives.'
              : 'One positive value is its own positive subarray, so the answer is 1.',
  ]), step: last, input: example.input }]
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (id in edgeExamples) return edgeBeats(scene)
  if (id in problemText) return [{ title: scene.title, narration: sentence(problemText[id].concat(run ? [`This run reads ${run.input.length} values and returns ${run.result}.`] : [])) }]
  if (id in requirementText) return [{ title: scene.title, narration: sentence(requirementText[id]) }]
  if (id in intuitionText) return [{ title: scene.title, narration: sentence(intuitionText[id]) }]
  if (id in approachText) return [{ title: scene.title, narration: sentence(approachText[id]) }]
  if (id === 'chosen-strategy') return [{ title: scene.title, narration: sentence(approachText['chosen-two-lengths']) }]
  if (run) {
    const phases = { 'impl-start': 'start', 'impl-element': 'element', 'impl-zero': 'zero', 'impl-extend': 'extend', 'impl-done': 'done' }
    const phase = phases[id]
    if (phase) {
      const beats = phaseBeats(run, phase)
      if (beats.length) return beats
      return [{ title: scene.title, narration: 'This input has no frame for this phase, so the step is skipped. The walkthrough shows the rest.' }]
    }
  }
  return [{ title: scene.title, narration: 'Follow the scene while the walkthrough runs. Each step shows one value and its effect.' }]
}
