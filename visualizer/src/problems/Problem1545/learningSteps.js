// Pure scene logic for Problem 1545: narration and edge inputs. No JSX in this file.
// Implementation beats are filtered from the same trace frames that drive the walkthrough.

export const IMPLEMENTATION_SCENES = ['start', 'descend', 'mirror', 'middle', 'done']

// Edge inputs the edge scenes refer to. Authored for this lesson.
export const edgeExamples = [
  { id: 'edge-base', label: 'Base level', input: { n: 1, k: 1 } },
  { id: 'edge-center', label: 'Center of S6', input: { n: 6, k: 32 } },
  { id: 'edge-last-position', label: 'Last position of S5', input: { n: 5, k: 31 } },
  { id: 'edge-max-depth', label: 'Largest depth', input: { n: 20, k: 1048575 } },
]

// Why each implementation phase happens, spoken before the frame's own message.
const PHASE_WHY = {
  start: 'S(n) is S(n-1), then a center 1, then the reversed inverse of S(n-1). We walk down one level at a time.',
  descend: 'A position left of the center is copied unchanged from the prefix S(n-1), so the level drops and the position stays the same.',
  mirror: 'A position right of the center lies in the reversed, inverted suffix, so it maps to 2^n - k in S(n-1) and the inversion flag flips.',
  middle: 'The center of every level is a 1 before any inversion, so the answer is 1 XOR the inversion flags collected on the way down.',
  done: 'Level one is the single bit 0, so the answer is that 0 with every collected inversion applied.',
}

const TEXT = {
  'input-output': 'The input is n and k, with 1 <= k <= 2^n - 1. The output is the single bit at position k of S(n). Nothing else is returned.',
  'bit-string': 'S(1) is "0". Each next string is the previous one, then a 1, then the reversed inverse of the previous one. The string length doubles each time, so we never build it in full.',
  'edge-base': 'With n = 1 the string is just "0", so the only position answers 0. Every walk down the levels must stop here and return the base bit with its inversion flags.',
  'edge-center': 'Position 2^(n-1) is the center of S(n) and always holds a 1 before inversion. Hitting it exactly stops the walk early, so the answer is 1 XOR the flags so far.',
  'edge-last-position': 'The first bit of every S(n) is 0, and the last bit is the inverse of that first bit of S(n-1). So the last position is always 1 once n is at least 2.',
  'edge-max-depth': 'With n = 20 the full string has about a million bits, yet the walk visits at most 20 levels. This is why the descent needs no string at all.',
  'req-left-half': 'A position k below the center keeps its position in the prefix S(n-1). Only the level changes, so the walk moves left without touching any bit.',
  'req-right-half': 'A position k above the center maps to 2^n - k in S(n-1), because the suffix is reversed. The bit read there is then inverted, so the flag toggles.',
  'req-flip-parity': 'Each mirror flips one inversion flag. Only the parity of those flips matters, so the answer uses flips XOR the base bit.',
  'req-single-bit': 'The output is one bit, so the solver never needs to store the string. It only tracks the current level, the position, and the flag.',
  'halving': 'Each level cuts the string into a left prefix, a center, and a right suffix. Knowing which part k falls in tells us which smaller string to look at next.',
  'mirror-idea': 'The right suffix is the previous string reversed and inverted. Reversing turns the position into 2^n - k, and inverting is a single flag we can carry.',
  'parity-idea': 'Inversions cancel in pairs, so the flag is just a parity bit. Tracking one XOR value is enough for the whole walk.',
  'build-whole-string': 'The most direct method builds S(n) fully and reads position k. It is correct but needs about 2^n characters of memory, so it is only a check for small n.',
  'recurse-with-string': 'A recursive version still returns a string or a full bit list at each level. It has the same memory cost and adds call overhead, so the descent is better.',
  'descend-with-parity': 'Walk from level n down to 1, using the halving rule and a single flip flag. Each level costs constant work, so the total is O(n) with O(1) memory.',
  'chosen-descent': 'The chosen method is the descent with a parity flag. It touches one position per level and never builds the string, which fits n up to 20.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (IMPLEMENTATION_SCENES.includes(scene.id)) {
    const frames = run.frames.filter(frame => frame.phase === scene.id)
    if (!frames.length) {
      return [{ title: scene.title, narration: `${PHASE_WHY[scene.id]} This phase does not run for this input, so the walk skips it.`, step: null }]
    }
    return frames.map(step => ({ title: scene.title, narration: `${PHASE_WHY[scene.id]} ${step.message}`, step }))
  }
  const text = TEXT[scene.id]
  if (!text) return [{ title: scene.title, narration: `${scene.title}.`, step: null }]
  return [{ title: scene.title, narration: text, step: null }]
}
