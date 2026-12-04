// Pure JS narration for the guided story. Every implementation beat comes from the same trace frames as the walkthrough.

export const EDGE_SCENE_IDS = ['different-lengths', 'equal-strings', 'repeated-shift-deadline', 'wrap-around']

// Authored inputs for the edge scenes. Each is a plain object the parser accepts (s, t, k).
export const edgeExamples = {
  'different-lengths': { s: 'ab', t: 'abc', k: 5 },
  'equal-strings': { s: 'xyz', t: 'xyz', k: 0 },
  'repeated-shift-deadline': { s: 'aaa', t: 'bbb', k: 52 },
  'wrap-around': { s: 'z', t: 'c', k: 3 },
}

// Implementation scene id -> trace frame phase.
export const IMPLEMENTATION_PHASES = {
  'impl-start': 'start',
  'impl-inspect': 'inspect',
  'impl-schedule': 'schedule',
  'impl-reject': 'reject',
  'impl-done': 'done',
}

// One sentence per phase, giving the reason for the step before its trace message.
const PHASE_REASON = {
  start: 'Equal lengths are required, because each position in s must line up with the same position in t.',
  inspect: 'Each differing position needs one shift amount, and the earlier positions with that shift decide its move number.',
  schedule: 'Taking the next lane for this shift keeps the moves for one shift in the order d, d + 26, d + 52.',
  reject: 'The next lane for this shift is above k, and no other assignment can use a smaller number for this position.',
  done: 'Every differing position received a lane within k, so the greedy assignment succeeded.',
}

const NARRATION = {
  'input-output': 'The input gives two lowercase strings s and t, plus an integer k. The answer is true when s can be turned into t within k moves. Otherwise the answer is false.',
  'expected-output': 'Each position is checked on its own, and a position that already matches needs no move. A position that differs needs a shift from 1 to 25. The answer is true only when all of these moves fit within k.',
  'different-lengths': 'If s and t have different lengths, their positions cannot line up. No sequence of moves can turn one into the other, so the answer is false at once. This is the first check the solution makes.',
  'equal-strings': 'When s already equals t, every position has shift 0 and needs no move. The answer is true even when k is 0. The solution simply skips every position.',
  'repeated-shift-deadline': 'If three letters all need shift 1, they claim moves 1, 27 and 53. With k = 52 the third move is too late, so the answer is false. Each repeat of a shift costs 26 more moves.',
  'wrap-around': 'Letters wrap around the alphabet, so z shifted forward by 3 lands on c. The shift is (t - s) mod 26, which is always between 0 and 25. Ignoring the wrap would give the wrong shift for a pair such as z to c.',
  'move-numbers': 'A position with shift d may use any move number congruent to d modulo 26. The usable numbers for shift d are d, d + 26, d + 52, and so on. Only the smallest of them are worth using.',
  'budget-limit': 'Each move number must not exceed k, because k is the total budget. A position therefore needs a move number at most k. This check against k is the only place the budget enters the answer.',
  'one-move-each': 'Each differing position uses exactly one move, and no move number is reused. Two positions with the same shift take two different numbers from the same residue class. The second one takes d + 26.',
  'input-bounds': 'The visualizer accepts lowercase letters only, with at most 40 characters in each string. The integer k can be as large as 1000000000. These limits keep the trace short and the arithmetic small.',
  'shift-residue': 'Only the shift from s to t matters for each position, and it equals (t - s) mod 26. Two positions with the same shift compete for the same residue class of moves. Positions with different shifts never compete.',
  'lane-per-occurrence': 'Think of each shift as a lane of move numbers: d, d + 26, d + 52. The first position with a shift uses the first lane, the second uses the second lane, and so on. Each lane is used at most once.',
  'greedy-lanes': 'Giving each position the next free lane for its shift is the best choice, because lanes only grow. If that lane is above k, no other order of assignment can do better. That is why a single pass over the positions is enough.',
  'backtracking-search': 'One approach tries every assignment of distinct move numbers to the differing positions. It is correct, but the number of assignments grows very quickly with the string length. The test file uses a search like this as a small reference.',
  'per-shift-maximum': 'Count how many positions need each shift d. The largest move for that shift is d + 26 times (count minus one). The answer is true when every such largest move is at most k. This reaches the same answer with one count per shift.',
  'greedy-scan': 'Scan the positions once and keep a counter for each shift. For each differing position, its move is d + 26 times the counter, which is then compared with k before the counter increases. This is the approach the trace follows.',
  'chosen-strategy': 'The solution is one scan with a counter for each shift, which is the greedy lane assignment. It runs in linear time and uses constant extra space, since there are only 25 shifts. The visualization follows the same steps as the code.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const title = scene.title ?? scene.id
  const phase = IMPLEMENTATION_PHASES[scene.id]
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (frames.length === 0) {
      return [{ title, narration: 'This phase does not run for this input. Only the other phases apply here.', step: null }]
    }
    return frames.map(step => ({
      title,
      narration: `${PHASE_REASON[phase]} ${step.message}`.trim(),
      step,
    }))
  }
  const narration = NARRATION[scene.id]
  return [{ title, narration: narration ?? title, step: null }]
}
