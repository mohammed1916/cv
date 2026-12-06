// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// One scene per story beat group. Titles and wording are original.
export const LEARNING_SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'The answer' },
  { id: 'req-whole-match', title: 'Whole text, whole pattern' },
  { id: 'edge-empty-text', title: 'Empty text' },
  { id: 'edge-single-question', title: 'A question mark' },
  { id: 'edge-star-empty', title: 'A star matches nothing' },
  { id: 'edge-mismatch-end', title: 'A mismatch' },
  { id: 'edge-star-absorbs', title: 'A star absorbs a run' },
  { id: 'impl-start', title: 'Start the table' },
  { id: 'impl-base', title: 'Star prefix row' },
  { id: 'impl-star', title: 'Star cells' },
  { id: 'impl-match', title: 'Letter and question mark cells' },
  { id: 'impl-mismatch', title: 'Mismatch cells' },
  { id: 'impl-done', title: 'Read the answer' },
]

// Own example inputs for the edge scenes. The scene draws the table for its own example.
export const EDGE_EXAMPLES = {
  'edge-empty-text': { label: 'Empty text against two stars', input: '{"s":"","p":"**"}' },
  'edge-single-question': { label: 'One question mark against one letter', input: '{"s":"q","p":"?"}' },
  'edge-star-empty': { label: 'The star matches nothing', input: '{"s":"ab","p":"a*b"}' },
  'edge-mismatch-end': { label: 'The last letters differ', input: '{"s":"abc","p":"a?d"}' },
  'edge-star-absorbs': { label: 'The star absorbs a run of letters', input: '{"s":"aaaa","p":"a*a"}' },
}

// Frame test for each implementation scene. Each frame of that phase becomes one beat.
const FRAME_TESTS = {
  'impl-start': f => f.phase === 'init',
  'impl-base': f => f.phase === 'base',
  'impl-star': f => f.phase === 'star',
  'impl-match': f => f.phase === 'match',
  'impl-mismatch': f => f.phase === 'no-match',
  'impl-done': f => f.phase === 'done',
}

// Input used to draw a frame when the current run never reaches that phase.
const SAMPLE_INPUT = {
  'impl-start': '{"s":"ab","p":"a?"}',
  'impl-base': '{"s":"ab","p":"*a*"}',
  'impl-star': '{"s":"ab","p":"a*"}',
  'impl-match': '{"s":"ab","p":"ab"}',
  'impl-mismatch': '{"s":"ab","p":"ac"}',
  'impl-done': '{"s":"ab","p":"ab"}',
}

const SCENE_TEXT = {
  'input-output': 'The input is a text s and a pattern p, both as strings. The output is true when the pattern matches the whole text, and false otherwise.',
  'expected-answer': 'A question mark matches exactly one letter. A star matches any run of letters, including an empty run. Every letter of the text and every piece of the pattern must be used.',
  'req-whole-match': 'The match must cover the whole text and the whole pattern. A prefix match is not enough, so the answer is the bottom-right cell of the table.',
  'edge-empty-text': 'With an empty text, only a pattern made of stars can match. Each star then matches the empty run, so the first row carries true across the stars.',
  'edge-single-question': 'A question mark can stand in for one letter. Here it takes the single letter, so the one cell that matters is true.',
  'edge-star-empty': 'The star can match nothing. The pattern then reads as ab, which equals the text, so the answer is true.',
  'edge-mismatch-end': 'The first letters agree, but the last pattern letter d differs from the text letter c. No cell in the last column can become true.',
  'edge-star-absorbs': 'The star can take the letters that the trailing a does not need. Cells in the last row turn true once the star has absorbed enough letters for the rest of the pattern to match.',
  'impl-start': 'The table has one row for each prefix of the text and one column for each prefix of the pattern. The top-left cell is true, because the empty text matches the empty pattern.',
  'impl-base': 'When a pattern character is a star, it can match the empty text. So the first row copies the value from the cell on its left.',
  'impl-star': 'A star has two options: match nothing, which uses the cell on its left, or absorb one more text letter, which uses the cell above. If either is true, the cell is true.',
  'impl-match': 'A letter or question mark consumes one letter from each string. The cell therefore copies the diagonal cell up and to the left.',
  'impl-mismatch': 'A plain letter that differs from the text letter cannot consume it. The cell stays false.',
  'impl-done': 'The table is complete. The bottom-right cell covers the whole text and the whole pattern, so it gives the answer.',
}

const CELL_BASE = { width: 30, height: 30, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', padding: 0 }

// Shows the strings with the letters the current cell reads.
function Strings({ s, p, activeS, activeP }) {
  const row = (label, text, active, kind) => <div style={{ display: 'flex', gap: 4, alignItems: 'center', margin: '4px 0' }}>
    <strong style={{ width: 20 }}>{label}</strong>
    {text.length === 0 ? <em>empty</em> : [...text].map((ch, index) => <span key={index} style={{
      fontFamily: 'monospace', minWidth: 24, textAlign: 'center', padding: '2px 4px', borderRadius: 6,
      border: '1px solid var(--border)', fontWeight: index === active ? 700 : 400,
      background: index === active ? 'var(--primary)' : 'var(--surface)',
      color: index === active ? 'var(--on-primary, #fff)' : 'var(--text)',
      outline: kind === 'p' && ch === '*' ? '1px dashed var(--primary)' : 'none',
    }}>{ch}</span>)}
  </div>
  return <div aria-label="Strings being compared">
    {row('s', s, activeS, 's')}
    {row('p', p, activeP, 'p')}
  </div>
}

// The table as it stands at this frame. Cells not yet computed are shown as a dot.
function DpBoard({ frame, s, p }) {
  const { dp, i, j, phase } = frame
  const n = p.length
  const sources = new Set(frame.sources.map(([r, c]) => `${r},${c}`))
  const computed = (r, c) => phase === 'done' || frame.i > r || (frame.i === r && frame.j >= c)
  return <table aria-label="DP table" style={{ borderCollapse: 'collapse', margin: '8px 0' }}>
    <thead><tr>
      <th style={CELL_BASE}>s/p</th>
      <th style={CELL_BASE}>e</th>
      {[...p].map((ch, c) => <th key={c} style={CELL_BASE}>{ch}</th>)}
    </tr></thead>
    <tbody>{dp.map((row, r) => <tr key={r}>
      <th style={CELL_BASE}>{r === 0 ? 'e' : s[r - 1]}</th>
      {row.map((value, c) => {
        const active = r === i && c === j && phase !== 'init'
        const source = sources.has(`${r},${c}`)
        const known = computed(r, c)
        const style = {
          ...CELL_BASE,
          background: active ? 'var(--primary)' : 'var(--surface)',
          color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
          fontWeight: active || value ? 700 : 400,
          outline: source ? '2px solid var(--primary)' : 'none',
          opacity: known ? 1 : 0.35,
        }
        return <td key={c} style={style} aria-label={`dp ${r} ${c}`}>{known ? (value ? 'T' : 'F') : '·'}</td>
      })}
    </tr>)}</tbody>
  </table>
}

// The comparison this cell makes, in words, from the frame data.
function Compare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p>{left.label} = <code>{left.value}</code> {op} {right.label} = <code>{right.value}</code>. {verdict}</p>
}

// Draws one frame of an implementation scene.
function FrameView({ frame, input }) {
  const { s, p } = input
  const { i, j, phase } = frame
  const activeS = phase === 'init' || phase === 'base' || phase === 'done' ? -1 : i - 1
  const activeP = phase === 'init' || phase === 'done' ? -1 : j - 1
  return <>
    <Strings s={s} p={p} activeS={activeS} activeP={activeP} />
    <DpBoard frame={frame} s={s} p={p} />
    <Compare frame={frame} />
    <p>{frame.why}</p>
    <p><output>{frame.message}</output></p>
  </>
}

// Draws the final table for an edge example, with its answer.
function EdgeView({ input }) {
  const trace = buildTrace(parseInput(input))
  const last = trace.frames[trace.frames.length - 1]
  return <>
    <Strings s={trace.input.s} p={trace.input.p} activeS={-1} activeP={-1} />
    <DpBoard frame={last} s={trace.input.s} p={trace.input.p} />
    <p>Result for this example: <output>{String(trace.result)}</output></p>
  </>
}

// Guided beats are built from this run. Scenes whose phase never happens in this run use a sample instead.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const test = FRAME_TESTS[scene.id]
  if (test) {
    const frames = run.frames.filter(test)
    if (!frames.length) return [{ title: scene.title, narration: `${SCENE_TEXT[scene.id]} This step does not run for the current input.` }]
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (FRAME_TESTS[id]) {
    const sample = buildTrace(parseInput(SAMPLE_INPUT[id]))
    const frame = beat?.frame ?? sample.frames.find(FRAME_TESTS[id])
    const input = beat?.frame ? run.input : sample.input
    return <>
      <p>{text}</p>
      {!beat?.frame && <p><em>Sample run for this step: {SAMPLE_INPUT[id]}</em></p>}
      <FrameView frame={frame} input={input} />
    </>
  }

  if (EDGE_EXAMPLES[id]) return <>
    <p>{text}</p>
    <p><strong>{EDGE_EXAMPLES[id].label}</strong></p>
    <EdgeView input={EDGE_EXAMPLES[id].input} />
  </>

  // Input, answer and whole-match scenes show the current run's strings and result.
  return <>
    <p>{text}</p>
    {run && <>
      <Strings s={run.input.s} p={run.input.p} activeS={-1} activeP={-1} />
      <p>Result for the current input: <output>{String(run.result)}</output></p>
    </>}
  </>
}
