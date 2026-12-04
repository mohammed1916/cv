// Pure scene logic for the guided story. No JSX here: narration comes from the same trace the walkthrough uses.
import { buildTrace } from './algorithm.js'

// Authored inputs, one per edge scene. None is copied from a problem statement.
export const EDGE_EXAMPLES = [
  { sceneId: 'edge-single-letter', label: 'Single letters', input: { a: 'k', b: 't' }, expected: true },
  { sceneId: 'edge-meet', label: 'Ends meet', input: { a: 'ab', b: 'ba' }, expected: true },
  { sceneId: 'edge-no-match', label: 'No matching ends', input: { a: 'abc', b: 'xyz' }, expected: false },
  { sceneId: 'edge-whole-palindrome', label: 'Whole palindrome', input: { a: 'level', b: 'pqrst' }, expected: true },
  { sceneId: 'edge-both-directions', label: 'Other direction', input: { a: 'cabab', b: 'bbbcx' }, expected: true },
  { sceneId: 'edge-middle-fails', label: 'Middle fails', input: { a: 'abcde', b: 'fedcg' }, expected: false },
]

export const DEFAULT_INPUT = { a: 'abxcd', b: 'dcyba' }

const TEXT = {
  'problem-io': [
    'Two lowercase strings a and b have the same length.',
    'For a cut k, the question is whether a[0:k] + b[k:] or b[0:k] + a[k:] reads the same forwards and backwards.',
    'The output is yes if some cut and some direction work, otherwise no.',
  ],
  'problem-answer': [
    'A yes needs only one cut that works in one of the two directions.',
    'Every other cut and direction can be ignored once one of them is a palindrome.',
  ],
  'req-equal-length': [
    'Both strings have the same length, so position i in a lines up with position i in b.',
    'That shared length is what lets the two ends be compared as mirror pairs.',
  ],
  'req-input-limits': [
    'Each string holds 1 to 24 lowercase letters, and both strings have the same length.',
    'The visualizer rejects anything else before any pointer moves.',
  ],
  'intuition-mirror': [
    'A palindrome reads the same from both ends, so its first and last letters must match.',
    'Matching a[i] with b[j] from the outside in is the same test applied to the joined string.',
  ],
  'intuition-middle': [
    'When the outer pair finally disagrees, the letters on both sides are fixed and cannot be matched further.',
    'What remains between the pointers has to be a palindrome inside one of the original strings.',
  ],
  'intuition-forced': [
    'The matching from both ends is forced, because no cut can skip a mismatched outer pair.',
    'So the solver spends its effort on the outside walk, then one scan of the middle.',
  ],
  'alt-every-cut': [
    'Trying every cut and joining the pieces directly is correct but costs O(n^2) over the whole input.',
    'It serves as the reference answer that the faster method must match.',
  ],
  'alt-one-direction': [
    'Checking only a[0:k] + b[k:] misses cases where the palindrome comes from b first.',
    'Both directions must be tried, which is why the solver runs the check twice.',
  ],
  'alt-two-pointers': [
    'Match from both ends inward and stop at the first disagreement.',
    'Then check only the leftover middle, which costs one more linear scan.',
  ],
  'chosen-method': [
    'Use two pointers from the outside, then one palindrome test on the middle, once per direction.',
    'The total work is linear in the length, and each direction is handled by the same check.',
  ],
}

const IMPL = {
  'impl-start': { phase: 'start', lead: 'The solver reads the shared length and prepares both directions before any pointer moves.' },
  'impl-outside': { phase: 'outside', lead: 'The two pointers start at opposite ends and move inward while the mirrored letters agree.' },
  'impl-middle': { phase: 'middle', lead: 'When the ends disagree, the leftover middle must be a palindrome inside one of the strings.' },
  'impl-done': { phase: 'done', lead: 'The answer is yes if either direction succeeded, otherwise no.' },
}

const EDGE = Object.fromEntries(EDGE_EXAMPLES.map(edge => [edge.sceneId, edge]))

function edgeNarration(edge) {
  const { a, b } = edge.input
  const result = buildTrace(edge.input).result
  const verdict = result ? 'The answer is yes.' : 'The answer is no.'
  const lead = `Take a = "${a}" and b = "${b}".`
  return [lead, verdict]
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const trace = run ?? buildTrace(DEFAULT_INPUT)
  if (IMPL[scene.id]) {
    const { phase, lead } = IMPL[scene.id]
    return trace.frames.filter(frame => frame.phase === phase).map(frame => ({
      title: scene.title,
      narration: `${lead} ${frame.message}`,
      step: frame,
    }))
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: edgeNarration(EDGE[scene.id]).join(' ') }]
  const lines = TEXT[scene.id]
  if (!lines) return []
  return [{ title: scene.title, narration: lines.join(' ') }]
}
