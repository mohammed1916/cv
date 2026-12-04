// Pure data and narration for the guided story. No JSX here, so the tests can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed example piles for the requirement scenes. The test checks each stated answer against the solver.
export const EDGE_CASES = {
  'one-stone': { n: 1, answer: true },
  'two-stones': { n: 2, answer: false },
  'three-stones': { n: 3, answer: true },
  'square-pile': { n: 25, answer: true },
  'every-reply-wins': { n: 5, answer: false },
  'first-win-stops': { n: 16, answer: true },
  'largest-pile': { n: 60, answer: true },
}

// Scene text. Every entry is two to four full sentences in original wording.
export const TEXT = {
  question: 'Two players share one pile of stones and take turns. On a turn, a player removes a nonzero square number of stones, such as 1, 4, 9 or 16. The player who cannot move loses, and the task is to say whether the first player wins.',
  'input-output': 'The input is one whole number n from 1 to 60, the size of the pile. The output is true when the first player wins with n stones and false when the first player loses.',
  'one-stone': 'The smallest legal pile has one stone. The only move removes that stone and leaves the opponent with zero stones. A pile with no stones loses for the player to move, so one stone is a win.',
  'two-stones': 'With two stones, the only square that fits is one. Removing one leaves one stone for the opponent, and one stone is a win for them. Every move hands the opponent a win, so two stones is a loss.',
  'three-stones': 'With three stones, again only the square one fits. Removing one leaves two stones, which is a losing count for the opponent. So three stones is a win for the player to move.',
  'square-pile': 'A pile of 25 is itself a square, so one move can empty it. The solver tries 1, 4, 9 and 16 first, and each of those leaves a winning count for the opponent. Removing all 25 is the last try, it leaves zero stones, and so 25 is a win.',
  'every-reply-wins': 'With five stones the legal moves remove one or four stones. Removing one leaves four, and four is a win for the opponent. Removing four leaves one, which is also a win for the opponent, so five is a loss.',
  'first-win-stops': 'With sixteen stones, removing one leaves fifteen, which is a losing count for the opponent. The solver stops at that first winning move and never needs the move that removes all sixteen. The answer stays a win, so the early stop does not change it.',
  'largest-pile': 'Sixty stones allow squares up to 49, which gives seven candidate moves. The solver tries 1, 4, 9 and then 16. Removing sixteen leaves forty-four, a losing count, so the search stops and sixty is a win.',
  'rejected-input': 'Only whole numbers from 1 to 60 are accepted. Zero, 61 and values such as 2.5 are rejected before any table is built. The message names the allowed range so the reader can fix the entry.',
  'win-means-opponent-loses': 'A position is a win when some move leaves the opponent in a losing position. The program therefore checks each square move and asks one question about the count it leaves behind.',
  'smaller-counts-first': 'Each move removes stones, so every result is a smaller count. Filling the table from 1 upward means every answer a move needs is already known when that move is checked.',
  'one-good-move-is-enough': 'One move that leaves a losing count already decides that the pile is a win. The search for that count can stop there, because no other move can change the answer.',
  'brute-force': 'Brute force plays out every line of moves with no saved answers. The same counts get solved again and again, so the work grows exponentially with n. It is simple to write from the rule, but it is far too slow for piles near 60.',
  'memoized-recursion': 'This is the same recursion, but each count is saved the first time it is solved. The time is O(n√n) and the saved table takes O(n) space. The call stack can reach depth n, so a deep recursion is the cost of this version.',
  'bottom-up-table': 'The table is filled from 0 upward with a loop and no recursion. The time is O(n√n) and the space is O(n). Every move reads only a smaller count, so the table is complete by the time it is needed.',
  'chosen-approach': 'The bottom-up table is chosen. It has the same time as the memoized version but no deep recursion. Each count depends only on smaller counts, so one pass in increasing order gives the answer.',
}

// Frame phases behind the implementation scenes, in the order the trace produces them.
const PHASE_SCENES = {
  setup: { phase: 'setup', reason: 'The table starts with the empty pile marked as a loss.' },
  'stone-count': { phase: 'pos', reason: 'Each pile size from 1 to n is decided in increasing order.' },
  'try-square': { phase: 'move', reason: 'A square move that leaves a winning count for the opponent is not useful, so the search continues.' },
  'winning-count': { phase: 'win', reason: 'One move that leaves a losing count is enough to make this pile a win.' },
  'losing-count': { phase: 'lose', reason: 'No square move reached a losing count, so this pile is a loss.' },
  report: { phase: 'done', reason: 'The answer is the table entry for n.' },
}

export const IMPLEMENTATION_PHASES = Object.fromEntries(Object.entries(PHASE_SCENES).map(([id, v]) => [id, v.phase]))

// Fixed list of frames for one trace, used when no run is supplied.
export function beatsFor(scene, run) {
  const spec = PHASE_SCENES[scene.id]
  const frames = (run?.frames ?? []).filter(frame => frame.phase === spec.phase)
  if (!frames.length) return [{ title: scene.title, narration: spec.reason }]
  return frames.map(step => ({ title: scene.title, narration: `${spec.reason} ${step.message}`, step }))
}

export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  if (PHASE_SCENES[scene.id]) return beatsFor(scene, run ?? buildTrace(9))
  const text = TEXT[scene.id]
  if (text) return [{ title: scene.title, narration: text }]
  return [{ title: scene.title, narration: scene.title }]
}
