// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. None of these is taken from a problem statement.
export const edgeExamples = {
  startAtA: 'a',
  singleLetter: 'm',
  repeated: 'aaa',
  wrapBack: 'az',
  tie: 'an',
  longest: 'az'.repeat(15),
}

const letter = n => String.fromCharCode(97 + n)

// Requirement scenes: one per edge case. Each example scene names the example it shows.
export const EDGE_SCENES = {
  'edge-start-at-a': { word: edgeExamples.startAtA, note: 'The pointer already rests on a, so typing a first costs only its press.' },
  'edge-single-letter': { word: edgeExamples.singleLetter, note: 'A word with one letter is just one move and one press from the start.' },
  'edge-repeated-letters': { word: edgeExamples.repeated, note: 'Repeated letters need no movement, so each repeat costs only its press.' },
  'edge-wrap-backward': { word: edgeExamples.wrapBack, note: 'z sits one step counterclockwise from a, so the wraparound is the short way.' },
  'edge-opposite-tie': { word: edgeExamples.tie, note: 'a and n are 13 steps apart, so both arcs are equal and either direction costs the same.' },
  'edge-longest-word': { word: edgeExamples.longest, note: 'The longest allowed word alternates a and z, so each change of letter is one move.' },
  'edge-uppercase-rejected': { rejected: true, note: 'Only lowercase letters are valid. A capital letter is rejected before any step runs.' },
  'edge-empty-rejected': { rejected: true, note: 'The word needs at least one letter. An empty word is rejected before any step runs.' },
}

const TEXT = {
  'input-output': ['The input is a word of 1 to 30 lowercase letters. The output is the fewest seconds needed to type it. The pointer starts on a and can move one step clockwise or counterclockwise per second.'],
  'expected-answer': ['For each letter, the cost is the shorter arc from the pointer plus one press. The answer is the sum of those costs. The visual shows that running total after the final operation.'],
  'pointer-state': ['The pointer is the only thing that carries over from one letter to the next. Typing does not move it, so each letter starts where the previous letter ended. That single position explains every cost in the word.', 'Keeping track of it is a single number per letter.'],
  'shorter-arc': ['The alphabet forms a circle of 26 letters, so two letters are joined by two arcs. Only the shorter arc is worth walking. Its length is the smaller of the gap and 26 minus the gap.', 'Ties happen only when the gap is exactly 13.'],
  'press-cost': ['Every letter needs exactly one press, even when the pointer does not move. The press cost is therefore always the length of the word. Movement is the only cost that varies.'],
  'bfs-states': ['A search over states of pointer position and letters typed so far finds the true shortest path. It is exact and makes a good checker on short words. Its state space grows with the word, so it is much slower than needed.'],
  'fixed-direction': ['Always moving clockwise is simple, but a letter just behind the pointer would cost almost a full circle. Choosing the shorter arc for each letter avoids that waste. The choice only depends on the current pointer.'],
  'precomputed-table': ['A 26 by 26 table of distances gives each lookup in constant time. Building it costs the same arithmetic as computing each distance directly. The direct formula is simpler and does the same work.'],
  'chosen-strategy': ['Keep one pointer and add the shorter arc plus one press for each letter. Each letter is handled once, with constant work and no extra storage. The total is O(n) time and O(1) space.'],
}

const DIRECTION = (from, to) => {
  const forward = (to - from + 26) % 26
  if (forward === 0) return 'no movement is needed'
  if (forward === 13) return 'either way, since both arcs are equal'
  return forward < 13 ? 'clockwise' : 'counterclockwise'
}

// One beat per trace frame for the implementation scenes; the frame supplies the numbers.
function frameBeat(scene, frame, index, total) {
  if (frame.phase === 'done') {
    return { title: scene.title, step: frame, narration: `Every letter of the word has been typed in order. Each letter added its shorter-arc moves plus one press. The answer is ${frame.seconds} seconds.` }
  }
  const moves = frame.moves
  const plural = moves === 1 ? '' : 's'
  return {
    title: `${scene.title} (${index + 1} of ${total})`,
    step: frame,
    narration: `From ${letter(frame.pointer)} to ${frame.letter}: ${DIRECTION(frame.pointer, frame.target)}. That takes ${moves} move${plural}, plus one second to press ${frame.letter}. The running total is now ${frame.seconds} seconds.`,
  }
}

// Edge-case beats are computed from the authored example, so the narration matches what the trace produces.
function edgeBeat(scene, spec) {
  if (spec.rejected) return { title: scene.title, narration: spec.note }
  const { result, frames } = buildTrace({ word: spec.word })
  const first = frames[0]
  return {
    title: scene.title,
    narration: `${spec.note} For the word "${spec.word}", the total is ${result} seconds. The first letter costs ${first.moves + 1} second${first.moves + 1 === 1 ? '' : 's'}, counting its press.`,
    example: spec.word,
  }
}

// Scene dispatcher used by the story: implementation scenes read trace frames by phase.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'move' || scene.id === 'done') {
    if (!run) return []
    const phase = scene.id
    const frames = run.frames.filter(frame => frame.phase === phase)
    const total = run.frames.filter(frame => frame.phase === 'move').length
    return frames.map((frame, index) => frameBeat(scene, frame, index, total))
  }
  if (EDGE_SCENES[scene.id]) return [edgeBeat(scene, EDGE_SCENES[scene.id])]
  return [{ title: scene.title, narration: (TEXT[scene.id] ?? [scene.title]).join(' ') }]
}
