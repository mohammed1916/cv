// Guided-learning scenes for Problem 197. Every picture is drawn from the trace frames of the run,
// so the picture always matches the pseudocode line that the frame reports.
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample (not from the statement) used when the learner's run never reaches a scene's decision.
export const SAMPLE_INPUT = JSON.stringify([
  { id: 5, recordDate: '2026-01-09', temperature: 10 },
  { id: 6, recordDate: '2026-01-10', temperature: 12 },
  { id: 7, recordDate: '2026-01-12', temperature: 9 },
  { id: 8, recordDate: '2026-01-13', temperature: 11 },
  { id: 9, recordDate: '2026-01-14', temperature: 11 },
  { id: 10, recordDate: '2026-01-15', temperature: 15 },
])
const sampleRun = buildTrace(parseInput(SAMPLE_INPUT))

const STATIC_TEXT = {
  'input-output': 'The input is a Weather table. Each row has an id, a recordDate and an integer temperature. The output is the list of ids whose day was warmer than the calendar day immediately before it, sorted by id.',
  'expected-answer': 'A row counts only when its temperature is strictly higher than the temperature recorded on the day exactly one calendar day earlier. An equal temperature does not count.',
  'req-missing-day': 'The previous day is found by its date, not by its position in the table. When a date is missing, the row stored just before it is not its neighbour, so the row is not counted.',
}

// Scene id -> the trace frames it shows. Each frame has one job, so each scene has one picture.
const FRAME_FILTERS = {
  start: frame => frame.phase === 'init',
  'index-by-date': frame => frame.phase === 'index',
  'pick-day': frame => frame.phase === 'scan',
  'compare-previous': frame => frame.phase === 'check' && frame.prev !== null,
  'compare-missing': frame => frame.phase === 'check' && frame.prev === null,
  'add-id': frame => frame.phase === 'add',
  done: frame => frame.phase === 'done',
}

export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'expected-answer', title: 'Expected answer' },
  { id: 'req-missing-day', title: 'A missing day is not yesterday' },
  { id: 'start', title: 'Start' },
  { id: 'index-by-date', title: 'Index by date' },
  { id: 'pick-day', title: 'Pick a day' },
  { id: 'compare-previous', title: 'Compare with the previous day' },
  { id: 'compare-missing', title: 'No previous day' },
  { id: 'add-id', title: 'Add the id' },
  { id: 'done', title: 'Result' },
]

// One step per matching frame, narrated with the frame's own explanation. The run used is
// returned with each step so the picture can draw the same rows.
export function getLearningSteps({ scene, run }) {
  if (STATIC_TEXT[scene.id]) return [{ title: scene.title, narration: STATIC_TEXT[scene.id], run }]
  const filter = FRAME_FILTERS[scene.id]
  if (!filter) return []
  const source = run?.frames?.some(filter) ? run : sampleRun
  return source.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame, run: source }))
}

const byDate = (a, b) => a.recordDate.localeCompare(b.recordDate)

const CHIP = { display: 'inline-flex', padding: '3px 8px', borderRadius: 999, border: '1px solid var(--border)', fontSize: 12, fontFamily: 'monospace' }

function DayList({ rows, frame }) {
  const indexed = new Set(frame?.indexed ?? [])
  return <ol aria-label="Weather rows by date" style={{ listStyle: 'none', margin: '8px 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
    {rows.map(row => {
      const current = frame?.w === row.id
      const prior = frame?.prev === row.id
      const hit = frame?.result?.includes(row.id)
      const stored = !frame || indexed.has(row.recordDate)
      const background = current ? 'var(--primary)' : hit ? '#dcfce7' : prior ? '#eef2ff' : 'var(--surface)'
      const color = current ? 'var(--on-primary, #fff)' : 'var(--text)'
      return <li key={row.id} style={{ display: 'grid', gridTemplateColumns: '110px 56px 1fr', gap: 8, alignItems: 'center', padding: '6px 8px', border: `1px ${stored ? 'solid' : 'dashed'} var(--border)`, borderRadius: 6, fontSize: 12, background, color, opacity: stored ? 1 : 0.6 }}>
        <span style={{ fontFamily: 'monospace' }}>{row.recordDate}</span>
        <strong>{row.temperature}°</strong>
        <span>{current ? 'current row' : prior ? 'previous day' : hit ? 'counted' : `row ${row.id}`}{stored ? '' : ' (not stored yet)'}</span>
      </li>
    })}
  </ol>
}

function Lookup({ frame }) {
  if (!frame?.yesterday) return null
  return <p aria-label="Lookup">
    Look up <output>{frame.yesterday}</output> in the index: {frame.prev != null ? <>found row <output>{frame.prev}</output>.</> : <>no row is stored for that date.</>}
  </p>
}

function Verdict({ frame }) {
  const c = frame?.compare
  if (!c) return null
  return <p aria-label="Comparison">
    {c.left.label}: <output>{c.left.value}</output> {c.op} <output>{c.right.value}</output> ({c.right.label}). {c.verdict}
  </p>
}

function Answer({ ids }) {
  return <div aria-label="Ids in the answer" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    <span>Answer so far:</span>
    {ids.length === 0 ? <em>none yet</em> : ids.map(id => <span key={id} style={{ ...CHIP, background: '#dcfce7', color: '#166534', borderColor: '#22c55e' }}>id {id}</span>)}
  </div>
}

export default function RisingTemperatureLearningScene({ scene, run, beat }) {
  const shown = beat?.run ?? run
  const frame = beat?.frame ?? null
  const text = STATIC_TEXT[scene.id]
  if (!shown) return <p>{text ?? scene.title}</p>
  const rows = [...shown.input].sort(byDate)
  const ids = frame ? frame.result : shown.result
  return <section aria-label={scene.title}>
    {text && <p>{text}</p>}
    {!text && frame && <p>{frame.message}</p>}
    <DayList rows={rows} frame={frame} />
    <Lookup frame={frame} />
    <Verdict frame={frame} />
    {frame && frame.phase === 'check' && frame.prev === null && frame.yesterday && <p>No row for {frame.yesterday}, so row {frame.w} is not counted.</p>}
    <Answer ids={ids} />
  </section>
}
