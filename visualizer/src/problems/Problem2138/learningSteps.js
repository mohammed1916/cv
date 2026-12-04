// Scene-to-beat mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs. They are our own examples, not copied from any problem statement.
export const edgeExamples = {
  exact: { s: 'abcdef', k: 3, fill: 'x' },
  groupOne: { s: 'hello', k: 1, fill: 'z' },
  wider: { s: 'm', k: 4, fill: 'q' },
  lastShort: { s: 'abcdexy', k: 3, fill: 'x' },
  repeated: { s: 'bbbbb', k: 2, fill: 'c' },
  whole: { s: 'mat', k: 3, fill: 'q' },
}

// Each edge-case scene shows one authored example and the groups it produces.
const EDGE_SCENES = {
  'edge-exact-division': { example: 'exact', text: 'When the length is a multiple of k, every group is full and no fill letter is written.' },
  'edge-group-size-one': { example: 'groupOne', text: 'With k = 1 every character is its own group, so the output keeps every letter in order.' },
  'edge-group-wider-than-string': { example: 'wider', text: 'When k is larger than the string, the single group is padded on the right up to length k.' },
  'edge-last-group-padded': { example: 'lastShort', text: 'Only the final short piece is padded. Full groups before it are copied unchanged.' },
  'edge-single-letter': { example: 'wider', text: 'A one-letter string still forms one group of length k, filled with the fill letter after the letter.' },
  'edge-repeated-letters': { example: 'repeated', text: 'Repeated letters are just characters. They are grouped by position, not by value.' },
  'edge-fill-letter-in-input': { example: 'lastShort', text: 'The fill letter may also appear in the string. Padding still uses only the missing positions at the end.' },
  'edge-whole-string-one-group': { example: 'whole', text: 'When k equals the length, the whole string is one full group and nothing is padded.' },
}

const TEXT = {
  'input-output': 'The input is a string s of lowercase letters, a group size k, and a single lowercase fill letter. The output is a list of groups, each exactly k characters long, in the same order as the string.',
  'expected-answer': 'Each group is a block of k consecutive characters from s. Only the last group can be shorter than k, and it is filled on the right with the fill letter.',
  'group-rule': 'Groups are consecutive blocks taken from the front of the string. Each block after the first starts exactly k positions after the previous one.',
  'slice-by-step': 'Starting at index 0 and moving forward by k gives the start of every group. Each jump lands on the next unused character.',
  'short-tail-only': 'Only the last block can run out of characters. Every earlier block already has k characters, so it needs no padding.',
  'fill-touches-tail': 'Fill characters are added only to the missing positions of the last block. They never change a block that is already full.',
  'per-character-append': 'Appending one character at a time to a current group works too. It is simple, but it needs an explicit check each time a group reaches length k.',
  'manual-index-slices': 'Computing the start and end of each block with index arithmetic avoids the per-character check. The end index must be capped at the string length.',
  'regex-chunks': 'A pattern can match each block of up to k characters, and a padding step then fixes the last one. This is compact, but it hides the position arithmetic.',
  'chosen-strategy': 'Jump by k, slice one block at a time, and pad only the last block. Each character is read once, so the work is linear in the string length.',
}

// Phase-level sentence for implementation beats; a step's own message describes the operation.
const PHASE_WHY = {
  cut: 'A full block of k characters is copied unchanged, so no fill letter is needed for it.',
  pad: 'The remaining piece is shorter than k, so its missing positions are filled with the fill letter.',
  done: 'Every group now has length k, and the groups keep their original order.',
}

const IMPLEMENTATION = {
  'cut-group': 'cut',
  'pad-group': 'pad',
  'result': 'done',
}

// Frames for the implementation scenes come from the trace; the beat text is the step message plus its reason.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION[scene.id]) {
    const phase = IMPLEMENTATION[scene.id]
    const frames = run?.frames?.filter(frame => frame.phase === phase) ?? []
    if (frames.length) return frames.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_WHY[phase]}`, step }))
    const none = {
      cut: 'Every block in this input is full, or the string is shorter than one block, so no full-group cut is shown here.',
      pad: 'The string divides evenly into blocks of k, so no group needs padding and this step does not run.',
      done: 'The answer is always the list of groups, so this step always runs.',
    }
    return [{ title: scene.title, narration: none[phase] }]
  }
  if (EDGE_SCENES[scene.id]) {
    const { example, text } = EDGE_SCENES[scene.id]
    const { s, k, fill } = edgeExamples[example]
    const groups = buildTrace(edgeExamples[example]).result
    return [{ title: scene.title, narration: `${text} For s = "${s}", k = ${k}, fill = "${fill}", the groups are ${groups.map(g => `"${g}"`).join(', ')}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
