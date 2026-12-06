// Guided-story scenes for Problem 195. Every picture is drawn from the frames of the same run the walkthrough uses.
import { buildTrace, parseInput, code } from './algorithm.js'

const TARGET = 10

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-read': frame => frame.phase === 'read',
  'impl-match': frame => frame.phase === 'match',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'The counter starts at zero, because no line has been read yet.',
  'impl-read': 'Each pass reads one line and adds one to the counter. The counter is then compared with 10.',
  'impl-match': 'The counter has reached 10, so this line is the one to print and the loop stops.',
  'impl-done': 'The scan is over. If line 10 was found it has been printed, otherwise nothing is printed.',
}

// Narration for the non-implementation scenes. Each beat is two to three sentences.
export const SCENE_TEXT = {
  'output-contract': 'The input is a text file. The output is exactly one line, the tenth one, counted from one. If the file has fewer than ten lines, nothing is printed.',
  'edge-short-file': 'A file with only three lines has no tenth line. The counter never reaches 10, the loop ends at the end of the file, and nothing is printed.',
  'edge-tenth-is-last': 'When the tenth line is the last line of the file, it is still printed. The check happens on the line that was just counted, so the boundary is not skipped.',
}

// Sample files written for this scene, not copied from any statement.
const SHORT_FILE = 'oak\npine\ncedar'
const EXACT_TEN = Array.from({ length: 10 }, (_, i) => `ledger ${i + 1}`).join('\n')

const fileLines = file => (file === '' ? [] : file.replace(/\n$/, '').split('\n'))

const codeLine = frame => (frame.activeLine ? code[frame.activeLine - 1] : null)

// The file drawn as numbered lines. Read lines are solid, the current line has an outline, and line 10 is highlighted.
function FileLines({ lines, count, current }) {
  if (!lines.length) return <p><em>The file is empty.</em></p>
  return <ol aria-label="File lines" style={{ margin: '8px 0', paddingLeft: 44, display: 'flex', flexDirection: 'column', gap: 3 }}>
    {lines.map((text, index) => {
      const read = index < count
      const target = index === TARGET - 1
      const active = current === index
      return <li key={index} value={index + 1} style={{
        display: 'flex', justifyContent: 'space-between', gap: 8, padding: '4px 8px', borderRadius: 5,
        border: `1px solid ${target ? '#f59e0b' : 'var(--border)'}`,
        background: target ? '#fef3c7' : 'var(--surface)', color: target ? '#0f172a' : 'var(--text)',
        opacity: read ? 1 : 0.5, fontWeight: target ? 700 : 400,
        outline: active ? '2px solid #0ea5e9' : 'none', fontSize: 12,
      }}>
        <code>{text === '' ? '(blank line)' : text}</code>
        {target && <small>line 10</small>}
      </li>
    })}
  </ol>
}

// The counter and the comparison the frame made, so the number on screen matches the code line.
function CounterPanel({ frame }) {
  const compare = frame.compare
  return <div aria-label="Counter" style={{ display: 'flex', flexDirection: 'column', gap: 4, margin: '8px 0', fontFamily: 'monospace' }}>
    <span>counter = <output>{frame.count}</output></span>
    {codeLine(frame) && <code>{codeLine(frame)}</code>}
    {compare && <span>{compare.left.label} {compare.op} {compare.right.label} ({compare.left.value} {compare.op} {compare.right.value}): {compare.verdict}</span>}
  </div>
}

function PrintedOutput({ found, phase }) {
  return <section aria-label="Printed output">
    <strong>Printed output</strong>
    <div style={{ minHeight: 28, padding: 6, borderRadius: 4, background: 'var(--surface)', marginTop: 4 }}>
      {found == null
        ? <em>{phase === 'done' ? 'nothing (no tenth line)' : 'nothing yet'}</em>
        : <code style={{ padding: '4px 8px', border: '1px solid #22c55e', borderRadius: 4, background: '#dcfce7', color: '#166534' }}>{found}</code>}
    </div>
  </section>
}

// Draws every frame of one kind, so each frame becomes one picture of the file at that moment.
function ImplementationScene({ id, run }) {
  const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
  if (!frames.length) return <p>This step does not run for the current input.</p>
  const lines = fileLines(run.input)
  return <>
    <p>{IMPLEMENTATION_TEXT[id]}</p>
    {frames.map((frame, index) => <div key={index}>
      <p>{frame.why}</p>
      <FileLines lines={lines} count={frame.count} current={frame.index} />
      <CounterPanel frame={frame} />
      <PrintedOutput found={frame.found} phase={frame.phase} />
    </div>)}
  </>
}

// Shows the whole run for one sample file. Used by the edge scenes, which always use their own sample.
function SampleScene({ id, file }) {
  const sample = buildTrace(parseInput(file))
  const last = sample.frames.at(-1)
  const lines = fileLines(file)
  return <>
    <p>{SCENE_TEXT[id]}</p>
    <FileLines lines={lines} count={last.count} current={null} />
    <p>{last.why}</p>
    <PrintedOutput found={sample.result[0] ?? null} phase="done" />
  </>
}

function Outcome({ run }) {
  const result = run.result[0]
  return <>
    <p>{SCENE_TEXT['output-contract']}</p>
    <FileLines lines={fileLines(run.input)} count={run.frames.at(-1).count} current={null} />
    <p>Result for the current input: <output>{result === undefined ? 'nothing printed' : result}</output></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) return <ImplementationScene id={id} run={run} />
  if (id === 'output-contract') return <Outcome run={run} />
  if (id === 'edge-short-file') return <SampleScene id={id} file={SHORT_FILE} />
  if (id === 'edge-tenth-is-last') return <SampleScene id={id} file={EXACT_TEN} />
  return null
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
