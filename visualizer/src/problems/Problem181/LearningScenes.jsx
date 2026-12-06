// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Each scene shows the trace frames for one step of the pseudocode.
const SCENE_PHASES = {
  'emp-start': ['init'],
  'emp-index': ['index'],
  'emp-no-manager': ['check'],
  'emp-lookup': ['lookup'],
  'emp-compare': ['match', 'compare'],
  'emp-done': ['done'],
}

const SCENE_TEXT = {
  'emp-start': 'Start with the employee rows. No name has been reported yet, and the manager lookup has not begun.',
  'emp-index': 'Store each employee under its id. Later, every managerId becomes a direct lookup instead of a scan through the table.',
  'emp-no-manager': 'A null managerId means there is no manager to compare with, so the row is skipped and the loop moves on.',
  'emp-lookup': 'Use the managerId to fetch the manager row. If no row has that id, there is nothing to compare, so the employee is skipped.',
  'emp-compare': 'The salaries are compared with a strict greater-than test. Only a strictly higher salary adds the name to the result.',
  'emp-done': 'Every employee has been checked, so the reported names are returned in id order.',
}

// Own sample table, used only when the current run is unavailable. It is not a LeetCode example.
const SAMPLE_INPUT = '[{"id":1,"name":"Ana","salary":900,"managerId":null},{"id":2,"name":"Ben","salary":1000,"managerId":1},{"id":3,"name":"Cy","salary":700,"managerId":1},{"id":4,"name":"Dee","salary":800,"managerId":9}]'

function sampleFrames() {
  return buildTrace(parseInput(SAMPLE_INPUT)).frames
}

// Returns one beat per matching frame, so each beat narrates the exact state it draws.
export function getLearningSteps({ scene, run }) {
  const phases = SCENE_PHASES[scene.id]
  const text = SCENE_TEXT[scene.id]
  if (!phases || !run) return []
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return [{ title: scene.title, narration: text }]
  return frames.map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

const TH = { textAlign: 'left', padding: '4px 10px', border: '1px solid var(--border)' }
const TD = { padding: '4px 10px', border: '1px solid var(--border)' }
const CHIP = { padding: '4px 10px', border: '1px solid #86efac', borderRadius: 4, background: '#f0fdf4', color: '#15803d', fontWeight: 700, fontSize: 12 }

// The employee table, with the current row and its manager row highlighted.
function EmployeeTable({ frame, indexed = false }) {
  const managerId = frame.manager?.id ?? null
  return <table aria-label="Employee table" style={{ borderCollapse: 'collapse', fontSize: 12, margin: '8px 0' }}>
    <thead><tr>
      <th style={TH}>id</th><th style={TH}>name</th><th style={TH}>salary</th><th style={TH}>managerId</th>
      {indexed && <th style={TH}>stored under</th>}
    </tr></thead>
    <tbody>
      {frame.rows.map(row => {
        const background = row.id === frame.current ? 'var(--primary)' : row.id === managerId ? '#e0e7ff' : 'transparent'
        const color = row.id === frame.current ? 'var(--on-primary, #fff)' : row.id === managerId ? '#0f172a' : 'var(--text)'
        return <tr key={row.id} style={{ background, color, fontWeight: row.id === frame.current ? 700 : 400 }}>
          <td style={TD}>{row.id}</td><td style={TD}>{row.name}</td><td style={TD}>{row.salary}</td>
          <td style={TD}>{row.managerId ?? 'null'}</td>
          {indexed && <td style={TD}>key {row.id}</td>}
        </tr>
      })}
    </tbody>
  </table>
}

// The names reported so far, as chips in the order they were added.
function ReportedNames({ names }) {
  return <section aria-label="Reported names">
    <strong>Reported so far:</strong>{' '}
    {names.length === 0 ? <em>none yet</em> : names.map((name, index) => <span key={`${index}-${name}`} style={{ ...CHIP, marginLeft: 6 }}>{name}</span>)}
  </section>
}

function frameFor(beat, run) {
  if (beat?.frame) return { frame: beat.frame }
  const frames = run?.frames ?? sampleFrames()
  return { frame: frames[0] }
}

export default function EmployeesLearningScene({ scene, beat, run }) {
  const { frame } = frameFor(beat, run)
  if (!frame) return null
  if (scene.id === 'emp-index') {
    return <section aria-label="Lookup map">
      <EmployeeTable frame={frame} indexed />
      <p>{frame.why}</p>
    </section>
  }
  if (scene.id === 'emp-no-manager') {
    return <section aria-label="Skipped employee">
      <EmployeeTable frame={frame} />
      <p>{frame.why}</p>
      <ReportedNames names={frame.output} />
    </section>
  }
  if (scene.id === 'emp-lookup') {
    return <section aria-label="Manager lookup">
      <EmployeeTable frame={frame} />
      <p>{frame.why}</p>
      <ReportedNames names={frame.output} />
    </section>
  }
  if (scene.id === 'emp-compare') {
    const compare = frame.compare
    return <section aria-label="Salary comparison">
      <EmployeeTable frame={frame} />
      {compare && <p aria-label="Comparison">
        {compare.left.label}: <output>{compare.left.value}</output> {compare.op} {compare.right.label}: <output>{compare.right.value}</output>
        {' '}- <b>{compare.verdict}</b>
      </p>}
      <p>{frame.why}</p>
      <ReportedNames names={frame.output} />
    </section>
  }
  if (scene.id === 'emp-done') {
    return <section aria-label="Final result">
      <EmployeeTable frame={frame} />
      <p>{frame.why}</p>
      <ReportedNames names={frame.output} />
    </section>
  }
  // emp-start
  return <section aria-label="Start">
    <EmployeeTable frame={frame} />
    <p>{frame.why}</p>
    <ReportedNames names={frame.output} />
  </section>
}
