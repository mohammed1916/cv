// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { phases } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any statement.
export const edgeExamples = {
  reversed: { board: ['ba#'], word: 'ab' },
  tooLong: { board: ['   '], word: 'ab' },
  conflict: { board: ['ac'], word: 'ab' },
  blockedEnds: { board: ['a#b'], word: 'ab' },
  vertical: { board: [' # ', ' a ', '# #'], word: 'ab' },
  fullLine: { board: ['ab'], word: 'ab' },
}

// Trace phases that each implementation scene draws from.
const FRAME_KINDS = {
  'trace-start': ['start'],
  'trace-run': ['run'],
  'trace-done': ['done'],
}

const TEXT = {
  'input-output': 'The input is a JSON object with a board of 1 to 8 rows and a word of 1 to 8 lowercase letters. The answer is true when the word fits exactly into one open slot, read across or down.',
  'expected-answer': 'For the current input, the answer comes from checking every open slot. A slot is the open cells between blocked cells or the board edges.',
  'slot-rule': 'A word fits only when a slot has exactly the word length and every filled cell already shows the matching letter. Blank cells accept any letter.',
  'edge-reversed': 'The slot holds b then a, so the word fails read forwards but matches read backwards. The check tries the reversed word too, so this slot is accepted.',
  'edge-too-long': 'The open slot has three cells and the word has two. A slot must match the word length exactly, so this longer slot is rejected even though all its cells are blank.',
  'edge-conflict': 'The slot is open, but the letter c already sits where the word needs b. Neither reading matches, so the answer is false.',
  'edge-blocked-ends': 'The letters a and b are each alone between blocked cells, so no open run has length two. The word needs one run of length two, so it cannot be placed.',
  'edge-vertical': 'The word runs down the first column through two blank cells above a blocked cell. The blanks accept the letters a and b, so the answer is true.',
  'edge-full-line': 'When the whole row is open and the letters already match, the slot runs from edge to edge. Both board edges act as boundaries, so the match is exact.',
  'edge-one-letter': 'A one-letter word fits any open run of length one. The same exact-length test applies, so no special case is needed.',
  'edge-invalid-input': 'Input outside the stated limits is rejected before any step runs, so there is no slot to test. The board must have 1 to 8 rows and columns, and the word must be 1 to 8 lowercase letters.',
  'bounded-slot': 'Blocked cells and the board edges fix where a slot starts and ends. A run longer than the word cannot hold it, even if part of it matches.',
  'both-directions': 'The word may be read backwards, so a slot is checked against the word and against its reverse. Only one of the two readings has to match.',
  'letters-match': 'Every filled cell in the slot must already show the same letter as the word at that position. A blank cell can take any letter.',
  'alt-length-only': 'Comparing only lengths finds slots of the right size, but it ignores letters already on the board. It can report true when a placed letter conflicts with the word.',
  'alt-scan-cells': 'Try every start cell and direction, and check both ends of each candidate. This is correct, but it repeats boundary checks for overlapping starts.',
  'alt-split-runs': 'Split each row and column at blocked cells into open runs, then test each run once. Each cell is visited once per direction, so the work grows with the board size.',
  'chosen-strategy': 'Split every line into open runs and test each run against the word and its reverse. The run boundaries come from # cells and the edges, so no start position has to be guessed.',
}

const phaseDescription = id => phases.find(phase => phase.id === id)?.description ?? ''

// Edge-case examples for the scenes, with the expected answer for each.
export const edgeExpectations = {
  'edge-reversed': { key: 'reversed', result: true },
  'edge-too-long': { key: 'tooLong', result: false },
  'edge-conflict': { key: 'conflict', result: false },
  'edge-blocked-ends': { key: 'blockedEnds', result: false },
  'edge-vertical': { key: 'vertical', result: true },
  'edge-full-line': { key: 'fullLine', result: true },
}

// One beat per trace frame for the implementation scenes; a text beat when no frame of that phase exists.
export function getLearningSteps({ scene, run }) {
  const kinds = FRAME_KINDS[scene.id]
  if (kinds) {
    if (!run) return []
    const steps = run.frames.filter(frame => kinds.includes(frame.kind ?? frame.phase))
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: `${phaseDescription(step.phase)} ${step.message}`.trim(),
        step,
      }))
    }
    return [{ title: scene.title, narration: `No ${kinds[0]} step occurs for this input, so this part of the trace has nothing to show.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
