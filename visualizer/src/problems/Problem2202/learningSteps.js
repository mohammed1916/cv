// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed teaching inputs for the edge-case scenes. They are authored here, not copied from any problem statement.
export const edgeExamples = {
  noMoves: { nums: [7, 3, 5], k: 0 },
  singleOdd: { nums: [4], k: 1 },
  singleEven: { nums: [4], k: 2 },
  reachOne: { nums: [3, 8, 6, 2], k: 1 },
  moreMoves: { nums: [6, 1, 9], k: 5 },
  zeroTop: { nums: [0, 5, 0, 2], k: 3 },
}

// Each edge-case scene shows one of the examples above.
export const edgeScenes = {
  'edge-no-moves': 'noMoves',
  'edge-single-odd': 'singleOdd',
  'edge-single-even': 'singleEven',
  'edge-one-move': 'reachOne',
  'edge-more-moves': 'moreMoves',
  'edge-zero-value': 'zeroTop',
  'edge-k-equals-length': 'singleOdd',
}

// Trace phases drawn by each implementation scene. Frames of other phases are not shown in that scene.
const IMPLEMENTATION = {
  'impl-start': { phase: 'start', text: 'The code first checks the trivial cases of zero moves and a single value. Otherwise it reads the pile size and the move count.' },
  'impl-scan': { phase: 'scan', text: 'The loop visits each candidate in the window of the first k-1 values, and keeps the best top value seen. When k is less than the pile length, index k is checked as well.' },
  'impl-done': { phase: 'done', text: 'The result is the best candidate found, and the function returns it.' },
}

const FALLBACK = {
  'impl-scan': 'No candidate is scanned for this input, because the moves are zero or the pile has one value. The answer comes from a special case instead.',
}

const TEXT = {
  'input-output': 'The input is a pile of values given as JSON, with the top value first, and a number k of moves. The output is the largest value that can sit on top after exactly k moves. Each move either removes the top or puts back a value that was removed.',
  'expected-answer': 'For the current pile and move count, the visualizer computes the best top value. The answer is the largest value that some sequence of exactly k moves can leave on top. A result of -1 means the top can be left empty.',
  'rule-moves': 'Every move does exactly one of two things: it removes the top value, or it restores a removed value on top. After exactly k moves, the top is what the pile shows. The goal is to make that top as large as possible.',
  'edge-no-moves': 'With zero moves, nothing changes, so the top keeps its original value. The answer is the first value of the pile. This case is checked before any scan.',
  'edge-single-odd': 'A pile with one value and an odd number of moves ends empty, because each move flips the pile between present and empty. An empty top gives the answer -1.',
  'edge-single-even': 'A pile with one value and an even number of moves returns to its start. Each removal is undone by a restore, so the original value is on top again. The answer is that value.',
  'edge-one-move': 'With k equal to 1, the only move must remove the top, so the first value cannot be the answer. The value that can be exposed is the one at index 1, so the scan checks index k separately.',
  'edge-more-moves': 'When k is at least the pile length, index k is past the end, so only the window of the first k-1 values is checked. The answer is the largest value in that window.',
  'edge-k-equals-length': 'When k equals the pile length, index k is just past the end, so there is no exposed value to check. The scan covers only the first k-1 values, and a single value with one move ends empty, giving -1.',
  'edge-zero-value': 'Zero is an ordinary value and can be the answer when it is the best reachable candidate. A zero on top is not an empty pile, so it stays in the scan like any other value.',
  'edge-empty': 'The input must contain at least one value, and the parser rejects an empty pile before any step runs. Without a value there is no top to maximize.',
  'intuition-restore': 'With k moves, you can remove up to k-1 values and then restore one of them, so any of the first k-1 values can end on top. That is why the scan looks at the window of the first k-1 values.',
  'intuition-exposed': 'If all k moves are removals, the new top is the value at index k. That value exists only when k is less than the pile length. It is a candidate for the answer in that case.',
  'intuition-singleton': 'A pile of one value alternates between present and empty on each move. Odd k leaves it empty, and even k leaves it on top. This is why a single value needs its own case.',
  'alt-simulate': 'One approach tries every sequence of k moves, removing or restoring at each step, and keeps the best final top. It is correct because it covers every possible outcome. Its work grows exponentially with k, so it only suits very small k.',
  'alt-track-states': 'A second approach keeps the set of reachable piles after each move, one level at a time. It avoids repeating states, but the set can still be large. The work grows with the number of moves times the number of reachable states.',
  'alt-case-analysis': 'The formula approach checks the trivial cases first, then takes the best of the window and index k. It needs one pass over at most k values. The work is linear in the pile length.',
  'selected-formula': 'The case-analysis formula is chosen. It checks zero moves and the single-value case first, then takes the best of the window and index k. It matches every trace frame and needs only one pass.',
}

// Trace beats for the implementation scenes: one narrated beat per frame of the scene's phase.
export function getLearningSteps({ scene, run }) {
  const implementation = IMPLEMENTATION[scene.id]
  if (implementation) {
    if (!run) return []
    const steps = run.frames.filter(frame => frame.phase === implementation.phase)
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${implementation.text} ${step.message}`.trim(), step }))
    return [{ title: scene.title, narration: FALLBACK[scene.id] ?? implementation.text }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

// The answer for an authored edge example, used by the edge-case scenes.
export function edgeResult(name) {
  return buildTrace(edgeExamples[name]).result
}
