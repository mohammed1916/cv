// Pure narration for the guided story. No JSX here, so node tests can import it directly.
import { buildTrace } from './algorithm.js'

// Authored example inputs. Each one is valid for parseInput and is used by one edge scene.
export const EDGE_EXAMPLES = {
  'edge-all-marks': '???',
  'edge-no-marks': 'abca',
  'edge-single-mark': '?',
  'edge-mark-run': 'c??a',
  'edge-same-letter-around': 'b?b',
  'edge-both-ends': '?ca?',
}

const answer = input => buildTrace(input).result

// Edge scenes that show one example. The answer is computed by the same trace the walkthrough uses.
const EDGE_TEXT = {
  'edge-all-marks': (input, result) => `Nothing fixed constrains the string, so every rule comes from the replacements. Each mark takes the first of a, b, c that differs from its left neighbour. For "${input}" the answer is "${result}".`,
  'edge-no-marks': (input, result) => `When no ? is present, nothing needs replacing and the answer equals the input. The input is still checked, so adjacent fixed letters must already differ. For "${input}" the answer is "${result}".`,
  'edge-single-mark': (input, result) => `A lone ? has no neighbours to avoid, so the first letter, a, is valid. The trace still runs the same check for it. For "${input}" the answer is "${result}".`,
  'edge-mark-run': (input, result) => `A run of ? marks must avoid the fixed letters at its ends and each other. Every mark in the run sees the one just filled on its left. For "${input}" the answer is "${result}".`,
  'edge-same-letter-around': (input, result) => `A ? between two equal letters must avoid that letter on both sides. Only one of a, b, c is blocked, so a valid choice remains. For "${input}" the answer is "${result}".`,
  'edge-both-ends': (input, result) => `A ? at the start or end has only one neighbour, so it has more freedom. The solver still checks the one neighbour that exists. For "${input}" the answer is "${result}".`,
}

const TEXT = {
  'problem-input-output': 'You are given one string of lowercase letters and ? marks, from 1 to 20 characters long. The output is a string of the same length in which every ? has been replaced.',
  'problem-goal': 'The goal is a result with no two neighbouring characters equal. Fixed letters stay exactly where they are. Only the question marks may change.',
  'req-no-equal-neighbours': 'The finished string must never have two equal characters next to each other. This rule is checked between every pair of neighbours. Each replacement below is chosen to protect it.',
  'req-fixed-letters-kept': 'A letter already in the input is fixed and must appear unchanged in the answer. Only ? positions may change. If two fixed letters already repeat, no replacement can fix that, so the input is rejected.',
  'req-replacement-letters': 'This solver fills each ? with a, b, or c. Three letters are enough because a mark has at most two neighbours to avoid. So one letter is always left over.',
  'req-same-length': 'The answer has the same length as the input. Position i in the answer belongs to position i in the input. The trace writes each choice back into the same slot.',
  'req-every-mark-replaced': 'The answer must contain no ? at all. The loop visits every position once, so each mark is filled before the answer is returned. Fixed letters pass through unchanged.',
  'edge-repeated-fixed': 'If two fixed letters already repeat, changing question marks cannot fix that pair. The parser rejects this input, so the trace never starts.',
  'intuition-local-choice': 'A ? only needs to differ from its two neighbours. Two neighbours block at most two letters, so one letter from a, b, c is always left. That single local rule is the whole idea.',
  'intuition-left-to-right': 'If you fill marks from left to right, the left neighbour is already final when a mark is handled. Only the right neighbour can still be an open mark.',
  'intuition-open-right': 'A ? on the right is not blocking yet, because it is not a letter. The later mark will check its own left neighbour, which is the letter you just picked.',
  'alt-brute-force': 'Try every combination of a, b, and c for the marks and keep the first valid one. It is correct, but the count grows as three to the power of the number of marks. Twenty marks would mean billions of combinations.',
  'alt-backtracking': 'Backtracking fills marks in order and returns to an earlier mark only when a later one is stuck. Here no mark can get stuck, so the search never backtracks. The single pass does the same work with less code.',
  'alt-right-to-left': 'Scanning from the right is the mirror image: each mark avoids its right neighbour and the letter already placed to its right. It is just as valid, but it can give a different string for the same input.',
  'select-left-greedy': 'The chosen approach is one left-to-right greedy pass. Each choice is final, and the three-letter rule guarantees a valid pick at every mark. The walkthrough below shows that pass.',
}

const IMPLEMENTATION = {
  start: 'The trace starts by turning the string into a list, so each ? can be overwritten in place.',
  scan: 'The loop moves left to right, and each ? needs a choice.',
  choose: 'A chosen letter must differ from the left neighbour, which is already final, and from the right neighbour as it stands.',
  done: 'When the loop ends, every question mark has been replaced, so the list is joined into the answer.',
}

// Requirement and edge scenes need no run. Implementation scenes read the frames of one trace phase.
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (id.startsWith('impl-')) {
    if (!run) return []
    const phase = id.slice('impl-'.length)
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${IMPLEMENTATION[phase]} ${step.message}`, step }))
  }
  if (EDGE_TEXT[id]) {
    const input = EDGE_EXAMPLES[id]
    return [{ title: scene.title, narration: EDGE_TEXT[id](input, answer(input)) }]
  }
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id] }]
  return []
}
