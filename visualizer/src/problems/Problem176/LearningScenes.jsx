// Guided-story scenes for Problem 176. Every picture is drawn from one frame of the same run the walkthrough uses.
// Frames already carry the two slots (first, second), the row being read (index) and the comparison (compare),
// so each scene reads its state directly and never replays history.
import { code } from './algorithm'

// Scene id -> the trace phase whose frames the scene narrates.
const PHASE_FOR_SCENE = {
  start: 'init',
  read: 'scan',
  'new-highest': 'first',
  'new-second': 'second',
  'no-change': 'skip',
  answer: 'done',
}

export const SCENE_IDS = Object.keys(PHASE_FOR_SCENE)

// Returns one beat per matching frame. A scene with no matching frame returns [] so the journey shows its own description.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_FOR_SCENE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${frame.why} ${frame.message}`, frame }))
}

const SLOT_STYLE = {
  base: { display: 'flex', flexDirection: 'column', gap: 4, padding: '10px 12px', borderRadius: 8, border: '1px solid var(--border)', minWidth: 150, background: 'var(--surface)', color: 'var(--text)' },
  changed: { boxShadow: '0 0 0 3px #fbbf24' },
}

function Slot({ label, value, changed }) {
  return <div aria-label={label} style={{ ...SLOT_STYLE.base, ...(changed ? SLOT_STYLE.changed : null) }}>
    <span style={{ fontSize: 12 }}>{label}</span>
    <strong style={{ fontSize: 22, fontFamily: 'monospace' }}>{value === null || value === undefined ? 'null' : String(value)}</strong>
  </div>
}

// The salaries in input order. The row being read is highlighted, rows already read are dimmed.
function SalaryRow({ employees, readIndex, phase }) {
  const outcome = phase === 'skip' ? 'no change' : phase === 'first' ? 'new highest' : phase === 'second' ? 'new second' : 'reading'
  return <div aria-label="Salaries in input order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {employees.map((employee, index) => {
      const read = readIndex === index
      const done = readIndex !== null && readIndex !== undefined && index < readIndex
      return <span key={employee.id ?? index} style={{
        display: 'inline-flex', gap: 6, alignItems: 'baseline', padding: '4px 8px', borderRadius: 4, fontFamily: 'monospace',
        border: '1px solid var(--border)', background: read ? '#fef3c7' : 'var(--surface)', color: read ? '#0f172a' : 'var(--text)',
        outline: read ? '2px solid #f59e0b' : 'none', opacity: done ? 0.6 : 1,
      }}>
        <small>#{employee.id ?? index + 1}</small>
        <strong>{employee.salary}</strong>
        {read && <em style={{ fontStyle: 'normal', fontWeight: 700, color: '#92400e' }}>{outcome}</em>}
      </span>
    })}
  </div>
}

// The pseudocode line the frame is executing, shown with its number so the code and the picture match.
function CodeLine({ line }) {
  const text = code[line - 1]
  if (!text) return null
  return <pre aria-label="Current code line" style={{ margin: '8px 0', padding: '6px 10px', borderRadius: 6, background: 'var(--surface)', fontFamily: 'monospace', fontSize: 12 }}>
    <strong>{line}</strong> {text}
  </pre>
}

// A small comparison bar: the salary against the slot it is checked with.
function Comparison({ compare }) {
  if (!compare) return null
  return <div aria-label="Comparison" style={{ fontFamily: 'monospace', fontSize: 13, margin: '6px 0' }}>
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}
    <div style={{ fontFamily: 'inherit', fontSize: 12 }}>{compare.verdict}</div>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  const frame = beat?.frame ?? run.frames.find(item => item.phase === PHASE_FOR_SCENE[scene.id])
  if (!frame) return null
  const employees = run.input.employees
  const readIndex = frame.index ?? null
  return <figure aria-label={`${scene.title} picture`} style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 6 }}>
    <figcaption style={{ fontWeight: 600 }}>{frame.message}</figcaption>
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
      <Slot label="Highest so far" value={frame.first} changed={frame.phase === 'first'} />
      <Slot label="Second highest so far" value={frame.second} changed={frame.phase === 'first' || frame.phase === 'second'} />
    </div>
    <SalaryRow employees={employees} readIndex={readIndex} phase={frame.phase} />
    <Comparison compare={frame.compare} />
    <CodeLine line={frame.activeLine} />
  </figure>
}
