import { buildTrace, parseInput } from './algorithm.js'

// Authored edge inputs. Each one is tied to an edge scene so the scene can show it.
export const edgeExamples = [
  { sceneId: 'edge-single-letter', label: 'One letter', input: '{"s":"q"}' },
  { sceneId: 'edge-cancel-pair', label: 'Pair exposes a neighbour', input: '{"s":"cabd"}' },
  { sceneId: 'edge-circular-az', label: 'a and z wrap around', input: '{"s":"bzaq"}' },
  { sceneId: 'edge-no-cancel', label: 'No consecutive pair', input: '{"s":"aceg"}' },
  { sceneId: 'edge-full-cancel', label: 'Everything cancels', input: '{"s":"mnop"}' },
  { sceneId: 'edge-long-run', label: 'Long run: 20 letters', input: '{"s":"tqbpdwmfrxzkacnhtsgv"}' },
]

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-check': frame => frame.at >= 0,
  'impl-remove': frame => frame.phase === 'remove',
  'impl-push': frame => frame.phase === 'push',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty stack, because nothing has been read yet.',
  'impl-check': 'For each letter, compare it with the top of the stack when the stack is not empty. The two letters are consecutive when their codes differ by 1, or by 25 for a and z.',
  'impl-remove': 'The letter and the top letter are consecutive, so both are removed. Only the top was removed, and the letter below it is now the new top.',
  'impl-push': 'The letter does not cancel the top, so it is pushed and waits for a later neighbour.',
  'impl-done': 'Every letter has been read, so the stack holds the answer in order from bottom to top.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an object with one field s, a string of 1 to 20 lowercase letters. The output is the string that remains after no more adjacent consecutive letters can be removed. An empty remainder is returned as an empty string.',
  'expected-answer': 'The answer is the letters that never cancel, in their original relative order. Two letters cancel only when they are neighbours in the current string at that moment. If every letter cancels, the answer is the empty string.',
  'req-consecutive': 'Two letters are consecutive when they are next to each other in the alphabet, such as c and d. The alphabet is treated as a circle, so a and z are also consecutive. Any other pair of letters does not cancel.',
  'req-adjacent-removal': 'Only two letters that touch in the current string can be removed together. Removing a pair can bring two letters that were far apart next to each other. Those new neighbours can cancel too, so the check must continue after every removal.',
  'req-leftmost-result': 'The rule removes the leftmost cancelling pair at each step, and the order changes the answer. In bcd, removing b and c leaves d, but removing c and d leaves b. The stack follows the leftmost rule, so its answer is the one the problem asks for.',
  'edge-single-letter': 'With one letter there is no pair, so nothing is removed. The stack holds that letter and it is returned unchanged. This case checks that the code never looks for a neighbour that does not exist.',
  'edge-cancel-pair': 'In cabd, a and b cancel first, which brings c next to d. Those two then cancel too, so the result is empty. A single pass works because each new neighbour is checked against the top when it is revealed.',
  'edge-circular-az': 'In bzaq, z and a are neighbours only because the alphabet wraps around. They cancel, which leaves b next to q. The letters b and q are not consecutive, so both stay and the result is bq.',
  'edge-no-cancel': 'In aceg, every neighbouring pair is two letters apart, so no pair cancels. Every letter is pushed and the string comes back unchanged. This is the case where the answer equals the input.',
  'edge-full-cancel': 'In mnop, the pairs m and n cancel, then o and p cancel. Nothing is left, so the answer is an empty string. An empty result is a valid output, not an error.',
  'edge-long-run': 'A 20-letter string with mixed neighbours checks many push and cancel decisions in one pass. Each letter is compared only with the top of the stack. The final stack shows what survives after every cancellation.',
  'intuition-top-is-neighbour': 'Only the letter on top of the stack can be next to a new letter, because the letters below it are hidden. Checking the top is therefore enough to decide whether the new letter cancels. A stack gives this access in constant time.',
  'intuition-cancel-reveals': 'When the top letter cancels, the letter below it becomes the new top. That letter may be a neighbour of the next incoming letter. The stack handles this without rescanning the whole string.',
  'intuition-push-or-cancel': 'Each incoming letter is either cancelled against the top or pushed. Both choices happen once per letter, so the whole string takes one pass. Nothing is removed from the middle of the stack.',
  'alt-repeat-scan': 'Scan the string, remove the first cancelling pair, and start the scan again until nothing cancels. Every removal needs another scan, so long strings can take O(n squared) time. It follows the rule exactly but repeats work.',
  'alt-rebuild-string': 'Build a new string letter by letter, and after each addition check the new last letters. This is close to the stack idea, but copying strings again and again costs extra time. A list avoids those copies.',
  'alt-two-passes': 'Mark the cancelling pairs in one pass and remove the marked letters in a second pass. A pair that only forms after a removal is never marked, so the answer can be wrong. One pass that checks the top is needed.',
  'chosen-strategy': 'The stack keeps the letters that remain and checks only the top letter. It makes one pass with O(n) time and O(n) space, and each letter is pushed or popped once. The repeat-scan method gives the same answer but does more work.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export function traceFor(input) {
  return buildTrace(parseInput(input))
}
