// Scene-to-beat mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
// Trace frames carry a `phase`; implementation scenes filter on it.
import { buildTrace } from './algorithm.js'

// Fixed teaching inputs for the requirement edge scenes. Authored here for teaching, not taken from any statement.
export const edgeExamples = {
  'edge-minimal-text': 'a',
  'edge-whole-entity': '&gt;',
  'edge-repeated-entities': '&amp;&amp;',
  'edge-decoded-ampersand': '&amp;lt;',
  'edge-unknown-entity': 'cost &cent; 5',
  'edge-adjacent-ampersand': '&&apos;',
  'edge-trailing-ampersand': 'fish &',
  'edge-missing-semicolon': '&amp',
  'edge-case-sensitive': '&AMP;',
  'edge-length-limit': '&lt;'.repeat(25),
}

const EDGE_NOTES = {
  'edge-minimal-text': 'A single plain character contains no ampersand, so it is copied unchanged.',
  'edge-whole-entity': 'The whole text is one entity, so the answer is the single character it names.',
  'edge-repeated-entities': 'Each repeated entity is decoded on its own, one after another.',
  'edge-decoded-ampersand': 'The first entity decodes to an ampersand, and that ampersand is never joined with the text after it.',
  'edge-unknown-entity': 'The name cent is not one of the six supported names, so every character of it is copied.',
  'edge-adjacent-ampersand': 'The first ampersand has no name after it, so it is copied, and the next position starts a real entity.',
  'edge-trailing-ampersand': 'A lone ampersand at the end has no name and no semicolon, so it is copied.',
  'edge-missing-semicolon': 'Without the closing semicolon the text is not an entity, so nothing changes.',
  'edge-case-sensitive': 'Names are matched exactly, so an uppercase name is not decoded.',
  'edge-length-limit': 'Twenty-five entities make the longest allowed input of one hundred characters.',
}

// The answer each edge scene states is computed by the same trace the walkthrough uses.
export function decodeText(text) {
  return buildTrace(text).result
}

// Long strings are described by their length so the narration stays readable.
export const show = s => (s.length > 24 ? `${s.length} characters` : JSON.stringify(s))

const FRAME_PHASES = {
  'read-once': ['start'],
  'check-position': ['inspect'],
  'emit-and-skip': ['update'],
  'return-output': ['done'],
}

// Reason for each phase, spoken after the frame's own message.
const PHASE_REASON = {
  start: 'Nothing is written until the scan checks a position, so the output starts empty.',
  inspect: 'The check reads only the original text, never the output, so a partial name is not decoded.',
  update: 'The output grows by exactly one character, and the scan then jumps past everything it consumed.',
  done: 'The scan has reached the end of the original text, so the output is final.',
}

const TEXT = {
  'input-output': 'The input is a string of one to one hundred characters. The output is the same text with each supported HTML entity replaced by the character it names.',
  'entity-rule': 'Six names are supported: quot, apos, amp, gt, lt and frasl. Each is written as an ampersand, the name, and a semicolon, and each decodes to one character. Any other text stays exactly as it was typed.',
  'edge-empty': 'Empty text is rejected, because the problem needs at least one character. The page shows an error instead of an answer.',
  'scan-once': 'Read the original text from left to right. At each position, ask whether a supported entity starts there. If one does, write its character and jump past the whole entity; if not, copy the single character and move one step.',
  'why-no-rescan': 'The reason comes before the operation: decoding creates new characters, and a new ampersand could start a new entity. Reading only the original text means each position is judged once, against unchanged input. So an ampersand-amp-lt sequence gives less-than text, not a less-than character.',
  'why-check-before-copy': 'The reason comes first: an ampersand may begin an entity, so a character cannot always be copied blindly. Checking the names before copying means a real entity is never split into loose characters. Copying happens only when no name fits.',
  'chained-replace': 'Replace each name with its own full pass over the text, six passes in total. The order decides the answer: the ampersand name must go last, or an encoded ampersand gets decoded a second time. It is simple to write but costs six passes and is easy to get wrong.',
  'regex-single-pass': 'One regular expression with an alternation of the six names finds every match in a single pass over the text. The cost is linear in the length of the text, and the code is short. It hides each position and each decision, so it is harder to step through.',
  'brute-force-compare': 'At each position, compare the text with every name one character at a time. Each position can cost up to six names times six characters, about thirty-six comparisons, which is a larger constant than needed. It is the most direct reading of the rule, but it is the slowest of the three.',
  'chosen-strategy': 'The chosen method is one left-to-right scan that looks up the six names at each position. It runs in linear time, reads each original character a bounded number of times, and never rescans decoded text. Each step is simple enough to follow in the trace.',
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (id === 'input-output' || id === 'expected-answer') {
    if (!run) return []
    if (id === 'input-output') {
      return [{ title: scene.title, narration: `The input is the text ${show(run.input)}, with ${run.input.length} characters. ${TEXT['input-output']}` }]
    }
    return [{ title: scene.title, narration: `For this input the decoded output is ${show(run.result)}. Each supported entity becomes its character, and every other character is kept.` }]
  }
  if (id === 'edge-empty') return [{ title: scene.title, narration: TEXT[id] }]
  if (edgeExamples[id]) {
    const input = edgeExamples[id]
    const output = decodeText(input)
    return [{ title: scene.title, narration: `Input ${show(input)} becomes ${show(output)}. ${EDGE_NOTES[id]}` }]
  }
  if (TEXT[id]) return [{ title: scene.title, narration: TEXT[id] }]
  const phases = FRAME_PHASES[id]
  if (phases) {
    if (!run) return []
    return run.frames
      .filter(frame => phases.includes(frame.phase))
      .map(frame => ({
        title: scene.title,
        narration: `${frame.message} ${PHASE_REASON[frame.phase]}`,
        step: frame,
      }))
  }
  return []
}
