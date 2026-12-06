// Guided-learning scenes for Problem 58. Every picture is drawn from the trace frames of the run
// (i, skipped, counted, length, compare), so each scene matches the pseudocode line it follows.
import { buildTrace, parseInput } from './algorithm.js'

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-count': frame => frame.phase === 'count',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Point i at the rightmost character, because the last word is found from the right end.',
  'impl-skip': 'While the character at i is a space, it is trailing and is not part of the last word, so move i left past it.',
  'impl-count': 'Once a non-space character is reached, every character up to the next space belongs to the last word, so count each one and keep moving left.',
  'impl-done': 'The loop has stopped at a space or before the start, so the count is the length of the last word.',
}

// Narration for scenes that are not tied to one loop step. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a string of English letters and spaces that contains at least one word. The output is the number of letters in its last word. Trailing spaces do not count.',
  'expected-answer': 'The last word is the final run of letters after the trailing spaces are removed. Earlier words never change the answer, so the scan can stop as soon as that run ends.',
  'req-words-split-by-spaces': 'Words are separated by one or more spaces. Several spaces in a row act as a single separator, so a gap of any width does not create an empty word.',
  'req-trailing-spaces': 'Spaces at the end of the string are not letters of any word. They must be skipped before counting, otherwise the length would be wrong.',
  'edge-single-letter': 'With one letter there is nothing to skip and nothing before it. The loop counts that letter once and the answer is 1.',
  'edge-trailing-spaces': 'Trailing spaces are skipped first, so the count starts at the last letter of the word. The answer is the length of that word, not the length of the whole string.',
  'edge-spaces-inside': 'Several spaces sit between the words and after the last word. The scan skips the trailing gap, then counts only the final word and stops at the space before it.',
  'edge-no-spaces': 'With no spaces, the whole string is one word. The counting loop runs until it reaches the start of the string, so the answer is the full length.',
  'intuition-from-right': 'Scanning from the right reaches the last word first. Once its letters are counted, the scan can stop, so earlier words are never visited.',
  'intuition-stop-at-space': 'A space ends the last word when it is met after counting has started. Every character after that point is already known, so the count is final.',
  'alt-split-tokens': 'Split the string on spaces and take the last non-empty piece. The result is correct, but splitting builds a list of every word, which costs extra space.',
  'alt-forward-track': 'Walk left to right and reset the count at each space. This is also correct, but it reads the whole string even when the answer is at the end.',
  'chosen-strategy': 'Scan from the right, skip trailing spaces, then count letters until a space or the start. The scan reads each character at most once and uses only a few variables, so it runs in O(n) time and O(1) space.',
}

const EDGE_EXAMPLES = [
  { sceneId: 'edge-single-letter', label: 'One letter', input: 'q' },
  { sceneId: 'edge-trailing-spaces', label: 'One word with trailing spaces', input: 'meadow   ' },
  { sceneId: 'edge-spaces-inside', label: 'Gaps between words and at the end', input: 'pine   oak     cedar  ' },
  { sceneId: 'edge-no-spaces', label: 'No spaces at all', input: 'lanterns' },
]

const CELL = {
  base: { display: 'inline-block', width: 24, textAlign: 'center', fontFamily: 'monospace', borderRadius: 4, border: '1px solid var(--border)', padding: '2px 0' },
  pending: { background: 'var(--surface)', color: 'var(--text)' },
  skipped: { background: 'var(--surface)', color: 'var(--text-muted)', opacity: 0.5, borderStyle: 'dashed' },
  counted: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

const inputText = run => (typeof run?.input === 'string' ? run.input : run?.input?.s ?? '')
const traceFor = input => buildTrace(parseInput(input))
const shown = char => (char === ' ' ? 'space' : `'${char}'`)

// The string as cells. The pointer marks i, counted letters are filled, skipped spaces are faded.
function CharRow({ text, frame }) {
  const counted = new Set(frame?.counted ?? [])
  const skipped = new Set(frame?.skipped ?? [])
  return <div aria-label="Characters of the string" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, padding: '16px 2px 2px' }}>
    {[...text].map((char, index) => {
      const state = counted.has(index) ? 'counted' : skipped.has(index) ? 'skipped' : 'pending'
      const pointer = index === frame?.i
      return <span key={index} style={{ position: 'relative', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 24 }}>
        {pointer && <small style={{ position: 'absolute', top: -15, fontWeight: 700, color: 'var(--primary)' }}>i</small>}
        <span style={{ ...CELL.base, ...CELL[state], boxShadow: pointer ? '0 0 0 2px var(--primary)' : 'none' }}>{char === ' ' ? '␣' : char}</span>
        <small style={{ fontSize: '0.7em', color: 'var(--text-muted)' }}>{index}</small>
      </span>
    })}
  </div>
}

// The values of the current step, with the comparison spelled out when the step makes one.
function Readout({ frame }) {
  if (!frame) return null
  const { compare } = frame
  return <div aria-label="Current step values">
    <p>i = <output>{frame.i}</output>, length = <output>{frame.length}</output></p>
    {compare && <p>{compare.left.label} holds {shown(compare.left.value)}, {compare.op === '=' ? 'equal to' : 'not equal to'} {shown(compare.right.value)}. {compare.verdict}</p>}
  </div>
}

// Scenes for the whole input run: the final state, with the answer.
function Overview({ run }) {
  const frame = run.frames.at(-1)
  return <>
    <CharRow text={inputText(run)} frame={frame} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

// Scenes for one edge example: its own trace, with the final state shown.
function EdgeExample({ scene }) {
  const example = EDGE_EXAMPLES.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = traceFor(example.input)
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <CharRow text={example.input} frame={sample.frames.at(-1)} />
    <p>Result for this example: <output>{sample.result}</output></p>
  </section>
}

// Scenes for one loop step: the state the frame records at that moment.
function StepScene({ run, beat }) {
  const frame = beat.frame
  return <>
    <CharRow text={inputText(run)} frame={frame} />
    <Readout frame={frame} />
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run?.frames) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScene({ scene, beat, run }) {
  if (!run?.frames) return null
  if (scene.id in IMPLEMENTATION_FILTERS) {
    if (!beat?.frame) return null
    return <StepScene run={run} beat={beat} />
  }
  if (EDGE_EXAMPLES.some(item => item.sceneId === scene.id)) return <EdgeExample scene={scene} />
  return <Overview run={run} />
}
