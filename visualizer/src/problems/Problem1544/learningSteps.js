// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node tests can import it directly.

// Authored teaching inputs for the edge-case scenes. They are not taken from any problem statement.
export const edgeExamples = {
  entireCancel: 'pPqQ',
  single: 'k',
  sameCase: 'bBbb',
  noCancel: 'mNoP',
}

// Text narration for every non-trace scene. Each beat is two to four sentences.
const TEXT = {
  'input-output': [
    'The input is a string of English letters with no spaces. The output is the string that remains after every removable pair is gone.',
    'A removable pair is two neighbouring letters that are the same letter in opposite cases, such as a next to A. Removing one pair can make two new letters neighbours.',
  ],
  'expected-result': [
    'The answer is the string left once no removable pair is left. Its letters keep their original order.',
    'The answer is never longer than the input, and it is the empty string when every letter cancels.',
  ],
  'req-letters-only': [
    'Only English letters take part, so every character is either lowercase or uppercase. The input has no digits, spaces or symbols to handle.',
    'The parser rejects anything else before any step runs, so the trace never sees a character it cannot compare.',
  ],
  'req-opposite-case': [
    'A pair cancels only when both letters are the same letter in opposite cases. Lowercase a and uppercase A cancel, but a and b do not.',
    'Two letters in the same case never cancel, even when they are equal. Two different letters never cancel, whatever their case.',
  ],
  'req-adjacent-only': [
    'Only neighbours can cancel. In xXy, the x and the X touch, so they cancel first and leave the y.',
    'A letter separated from its partner by another letter cannot cancel while that letter is still there.',
  ],
  'req-cascade': [
    'Removing a pair can bring two letters together, and those letters may cancel too. In abBA, removing bB brings a and A together, and they cancel as well.',
    'The answer is therefore the empty string, not abA. The solution must keep checking after each removal.',
  ],
  'edge-entire-cancel': [
    'When every letter cancels, the answer is the empty string. In pPqQ, pP is removed first, then qQ, and nothing is left.',
    'The function must return an empty string in this case, not an error or a placeholder.',
  ],
  'edge-same-case-survives': [
    'Two copies of the same letter in the same case never cancel. In bBbb, the first bB pair cancels, but the two lowercase b letters that follow both stay.',
    'The answer is bb, which shows that a pair must differ in case to be removed.',
  ],
  'edge-single-character': [
    'A single letter has no neighbour, so nothing can cancel it. The stack receives k, nothing comes after it, and the answer is k.',
    'The loop body runs once and never finds a top to compare against.',
  ],
  'edge-no-cancel': [
    'When no two neighbours form an opposite-case pair, nothing is removed and the answer equals the input. In mNoP, m and N are different letters, and so are o and P.',
    'Every letter is pushed onto the stack and kept, so the stack finally holds the whole input.',
  ],
  'stack-prefix': [
    'Read the letters from left to right and keep the letters that survive so far on a stack. That stack is the reduced prefix of the string.',
    'A letter that is pushed never needs to be read again, because only the top of the stack is ever compared with a new letter.',
  ],
  'top-only': [
    'A new letter can only cancel the letter directly beneath it in the reduced prefix, which is the top of the stack. Deeper letters are separated from it by the top, so they cannot touch it.',
    'A stack gives direct access to exactly that top letter, which is why a stack is enough for this rule.',
  ],
  'cascade-after-pop': [
    'After a pop, the letter that is now on top may cancel the next incoming letter. The loop needs no special step for this, because the next comparison uses the new top.',
    'This is how one removal can expose another pair further along the stack.',
  ],
  'alt-rescan': [
    'Scan the string, delete the first removable pair, and start the scan again from the beginning. Each deletion is valid, so the final answer is correct.',
    'One deletion can create a new pair far from where it happened, so many full scans may be needed. The worst case is quadratic in the length of the input.',
  ],
  'alt-pattern-rewrite': [
    'Replace every opposite-case pair with nothing, then repeat the replacement until the string stops changing. The rule is the same as the problem statement, written as a pattern.',
    'Each pass rebuilds the whole string, so a long chain of cascading removals needs many passes.',
  ],
  'alt-single-stack': [
    'Keep the reduced prefix on a stack and make one pass over the input. Each letter either cancels the top or is pushed, and no letter is revisited.',
    'Each letter is pushed or popped at most once, so the work grows linearly with the input.',
  ],
  'chosen-stack-scan': [
    'Choose the single-pass stack. It removes exactly the same pairs as the rescan, but it never rebuilds the string.',
    'Because each letter is pushed or popped at most once, the total work is linear in the length of the input.',
  ],
}

const IMPLEMENTATION = {
  start: 'start',
  inspect: 'inspect',
  cancel: 'cancel',
  push: 'push',
  done: 'done',
}

// Sentences for one trace frame. They come from the frame's own snapshot, so the narration matches the picture.
function traceSentences(phase, step) {
  const snap = step.snapshot ?? {}
  const { char, index, top, stack = [], result } = snap
  if (phase === 'start') return [
    'The stack starts empty, so there is no reduced prefix yet.',
    'Each letter in turn either cancels the letter on top of the stack or is pushed onto it.',
    'Nothing has been read at this point.',
  ]
  if (phase === 'inspect') return [
    `Letter ${char} at position ${index} is read.`,
    top === null
      ? 'The stack is empty, so there is no top letter to cancel against.'
      : `The top of the stack is ${top}, so the question is whether ${char} and ${top} are the same letter in opposite cases.`,
    step.message,
  ]
  if (phase === 'cancel') return [
    step.message,
    'Both letters leave the stack, so the reduced prefix gets shorter.',
    top === null
      ? 'The stack is now empty, so the next letter has nothing to cancel against.'
      : `The new top is ${top}, so it will be compared with the next letter.`,
  ]
  if (phase === 'push') return [
    `${char} does not cancel the top, so it is pushed onto the stack.`,
    'The stack keeps every letter that survives so far.',
    `The stack now holds ${stack.length} letter${stack.length === 1 ? '' : 's'}.`,
  ]
  return [
    'The input is fully read, and the stack holds the answer.',
    result
      ? `The answer is ${result}.`
      : 'The stack is empty, so every letter cancelled and the answer is the empty string.',
    'No more letters are compared after this step.',
  ]
}

// One beat per frame of the phase this scene shows; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    return frames.map(step => ({ title: scene.title, narration: traceSentences(phase, step).join(' '), step }))
  }
  const text = TEXT[scene.id]
  return [{ title: scene.title, narration: (text ?? [scene.title]).join(' ') }]
}
