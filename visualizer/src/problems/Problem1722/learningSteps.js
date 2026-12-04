// Narration for the guided story. Pure JS: no JSX, no React.
// Implementation beats come from the solver's own trace frames, so each beat matches a real operation.

// Authored edge inputs, one per edge scene. None of them is one of the routed examples in algorithm.js.
export const EDGE_INPUTS = [
  { sceneId: 'edge-no-swaps', label: 'No swaps permitted', input: '{"source":[1,2,3],"target":[3,2,1],"allowedSwaps":[]}' },
  { sceneId: 'edge-single-position', label: 'One position', input: '{"source":[6],"target":[6],"allowedSwaps":[]}' },
  { sceneId: 'edge-full-component', label: 'One component matches a permutation', input: '{"source":[2,4,1],"target":[1,2,4],"allowedSwaps":[[0,1],[1,2]]}' },
  { sceneId: 'edge-repeated-supply', label: 'Repeated value supplies are limited', input: '{"source":[1,1,2],"target":[1,2,2],"allowedSwaps":[[0,2]]}' },
]

const TEXT = {
  'problem-statement': 'You get two arrays of the same length, source and target. You also get index pairs where a swap is allowed. Rearrange source with those swaps so it differs from target in as few positions as possible.',
  'input-output': 'The input is the two arrays and the allowed pairs. The output is one number: the smallest Hamming distance that can be reached. Hamming distance counts the positions where the arrangement and the target disagree.',
  'req-positions': 'The distance is counted position by position: a position costs one when its value differs from the target at that index. A swap moves values, so a position can match even though its source value differs. Only the final arrangement counts.',
  'req-undirected': 'An allowed pair [a, b] lets the values at a and b trade places, and the trade works in either direction. The order inside a pair does not matter. A pair is a permission, not an obligation to swap.',
  'req-repeatable': 'Each allowed swap can be used any number of times, including zero. The reachable arrangements are closed under every allowed trade. The question becomes which arrangements those trades can produce.',
  'req-chains': 'If 0 can swap with 1 and 1 with 2, the values at 0 and 2 can also exchange through 1. Any connected set of positions can therefore be shuffled into any order. The connected components are the real units of work.',
  'req-independent': 'Positions in different components never exchange values, so each component is an independent sub-problem. A value from one component cannot fix a mismatch in another. The total distance is the sum of the component costs.',
  'req-output': 'The answer is a whole number from 0 to the array length. Zero means the arrangement can match the target exactly. Every scene after this is about finding the smallest such count.',
  'edge-no-swaps': 'With no allowed swaps, every position is its own component and keeps its source value. The distance is the count of positions where source and target differ. For [1, 2, 3] against [3, 2, 1] that count is 2.',
  'edge-single-position': 'A single position has no partner, so it cannot move. The distance is 0 when its values match and 1 when they do not. The same grouping code handles this as a one-item group, with no special case.',
  'edge-full-component': 'When the swaps connect every position, one component holds all the source values. Any permutation of the source is reachable, so the distance is 0 when the two multisets match. Here the source is a rotation of the target.',
  'edge-repeated-supply': 'Repeated values are limited by how many copies a component holds. If the target asks for two copies of a value and the component holds one, one position must stay wrong. Count supplies, not just whether a value is present.',
  'intuition-components': 'Find the connected components of the swap graph with union-find. Each component is a set of positions whose values can be permuted freely among themselves. Components merge whenever an allowed pair joins them.',
  'intuition-pool': 'Inside a component, the source values form a multiset: a pool with a count for each value. A target value at a position is satisfied by taking one copy from the pool. Pools are per component, so values elsewhere do not count.',
  'intuition-unavoidable': 'A target value the pool cannot supply forces a mismatch at that position, and no reordering inside the component changes that. Every unmatched position adds one to the distance. Matching every available copy removes as many mismatches as possible.',
  'alt-brute-force': 'Try every arrangement reachable by the allowed swaps and keep the one closest to the target. That is correct but grows very fast, because many swaps reach many permutations. It is only a check for very small inputs.',
  'alt-global-pool': 'Count the values over the whole array and match everything in one pool. That ignores components, so it can pair a value with a position the value can never reach. The count it reports can be too low.',
  'alt-pairwise-greedy': 'Fix mismatches one swap at a time, accepting any swap that helps. A local swap can miss an arrangement that needs a longer chain of swaps. Such local choices can get stuck at a worse count.',
  'chosen-components': 'Build components with union-find, then match each component\'s target values against its own source pool. The unmatched positions are the answer. This is exact because each component is fully permutable and its pool holds everything the swaps allow.',
  'impl-join': 'Join every pair of positions linked by an allowed swap. Each union merges two sets, so the result is one group per connected set of positions.',
  'impl-group': 'Open the group\'s pool by counting its source values. Only the positions in this group contribute values to the pool.',
  'impl-match': 'Walk the group\'s positions and look up each target value. A matched position takes one copy from the pool; an unmatched position adds to the distance.',
  'impl-done': 'All groups are processed, so the distance is final. It is the sum of the unmatched positions across every group.',
}

const PHASE_OF_SCENE = { 'impl-join': 'join', 'impl-group': 'group', 'impl-match': 'match', 'impl-done': 'done' }
const TITLE_OF = { 'impl-join': 'Join positions', 'impl-group': 'Open a pool', 'impl-match': 'Match a position', 'impl-done': 'Report the distance' }

function narrationFor(scene, frame) {
  const base = TEXT[scene.id] ?? scene.title
  if (!frame) return base
  if (frame.phase === 'match') {
    const extra = frame.kind === 'matched'
      ? 'The pool still holds this value, so the position costs nothing and one copy is used up.'
      : 'The pool has run out of this value, so this position is one forced mismatch.'
    return `${base} ${frame.message} ${extra}`
  }
  return `${base} ${frame.message}`
}

// Every scene yields at least one beat. Implementation scenes yield one beat per trace frame of their phase.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase && run) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length) return frames.map(frame => ({ title: TITLE_OF[scene.id], narration: narrationFor(scene, frame), step: frame }))
  }
  return [{ title: TITLE_OF[scene.id] ?? scene.title, narration: narrationFor(scene, null) }]
}
