// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The SQL runs DENSE_RANK() per department, so each scene shows one partition, its distinct salaries and the rank.
import { parseInput, buildTrace } from './algorithm.js'

// Scene ids this folder supports. The shared guided tutorial should list these ids in its stages.
export const SCENE_IDS = [
  'input-output',
  'req-partition',
  'req-dense-rank',
  'impl-scan',
  'impl-rank',
  'impl-filter',
  'impl-join',
  'impl-done',
  'edge-ties',
  'edge-missing-department',
]

// Authored inputs of our own, tied to edge scenes. They are not copied from any problem statement.
export const edgeExamples = [
  {
    sceneId: 'edge-ties',
    label: 'Ties share a rank',
    input: JSON.stringify({
      employees: [
        { id: 1, name: 'Ada', salary: 90, departmentId: 1 },
        { id: 2, name: 'Ben', salary: 90, departmentId: 1 },
        { id: 3, name: 'Cy', salary: 80, departmentId: 1 },
        { id: 4, name: 'Dee', salary: 70, departmentId: 1 },
        { id: 5, name: 'Eli', salary: 60, departmentId: 1 },
      ],
      departments: [{ id: 1, name: 'Ops' }],
    }),
  },
  {
    sceneId: 'edge-missing-department',
    label: 'Rank 1 with no department row',
    input: JSON.stringify({
      employees: [
        { id: 1, name: 'Zed', salary: 120, departmentId: 9 },
        { id: 2, name: 'Hal', salary: 40, departmentId: 2 },
      ],
      departments: [{ id: 2, name: 'Lab' }],
    }),
  },
]

const IMPLEMENTATION_FILTERS = {
  'impl-scan': frame => frame.phase === 'scan',
  'impl-rank': frame => frame.phase === 'rank',
  'impl-filter': frame => frame.phase === 'filter',
  'impl-join': frame => frame.phase === 'join' || frame.phase === 'emit',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-scan': 'The FROM clause hands over one employee at a time. Its department decides which partition the rank uses.',
  'impl-rank': 'DENSE_RANK counts distinct larger salaries inside the same department. Equal salaries share a rank.',
  'impl-filter': 'The WHERE clause keeps only ranks 1 to 3. A row with a higher rank is dropped here.',
  'impl-join': 'The JOIN attaches the department name. A row with no matching department is dropped here.',
  'impl-done': 'Every employee has been ranked, filtered and joined, so the result is complete.',
}

const SCENE_TEXT = {
  'input-output': 'The input holds an Employee table and a Department table. The output is one row per kept employee, with the department name, employee name and salary.',
  'req-partition': 'Ranks are computed inside each department, not across the whole company. An employee is only compared with colleagues in the same department.',
  'req-dense-rank': 'DENSE_RANK counts distinct salaries, not rows. Two employees with the same salary share a rank, and the next distinct salary takes the next rank with no gap.',
  ...Object.fromEntries(Object.keys(IMPLEMENTATION_FILTERS).map(id => [id, IMPLEMENTATION_TEXT[id]])),
  'edge-ties': 'Ada and Ben share the top salary, so both are rank 1. Cy is rank 2, Dee is rank 3, and Eli is rank 4 and dropped. Four rows return, because ties do not consume a rank.',
  'edge-missing-department': 'Zed has the highest salary, so Zed has rank 1. Department 9 does not exist, so the JOIN drops Zed. Hal is kept under Lab.',
}

const CELL = {
  row: { padding: '4px 6px', border: '1px solid var(--border)', fontSize: 12 },
  chip: { padding: '4px 8px', borderRadius: 4, border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 12 },
}

// The employee rows as they stand in this frame (rank and status per row).
function rowsOf(frame) {
  return frame.rows || []
}

function PartitionTable({ frame, input }) {
  const current = frame.current >= 0 ? input.employees[frame.current] : null
  return <table aria-label="Employee rows" style={{ borderCollapse: 'collapse', width: '100%' }}>
    <thead><tr><th style={CELL.row}>name</th><th style={CELL.row}>dept</th><th style={CELL.row}>salary</th><th style={CELL.row}>rnk</th><th style={CELL.row}>state</th></tr></thead>
    <tbody>
      {rowsOf(frame).map(row => {
        const inPartition = current && row.departmentId === current.departmentId
        const isCurrent = current && row.id === current.id
        return <tr key={row.id} style={{ background: isCurrent ? 'var(--primary)' : inPartition ? 'var(--surface)' : 'transparent', color: isCurrent ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: isCurrent ? 700 : 400 }}>
          <td style={CELL.row}>{row.name}</td>
          <td style={CELL.row}>{row.departmentId}</td>
          <td style={CELL.row}>{row.salary}</td>
          <td style={CELL.row}>{row.rank ?? '-'}</td>
          <td style={CELL.row}>{row.status}</td>
        </tr>
      })}
    </tbody>
  </table>
}

function DistinctChips({ frame, input }) {
  const current = frame.current >= 0 ? input.employees[frame.current] : null
  if (!frame.partition?.length) return <small>no partition selected yet</small>
  return <div aria-label="Distinct salaries in this department" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.partition.map(salary => <span key={salary} style={{ ...CELL.chip, fontWeight: current && salary === current.salary ? 700 : 400, background: current && salary === current.salary ? 'var(--primary)' : 'var(--surface)', color: current && salary === current.salary ? 'var(--on-primary, #fff)' : 'var(--text)' }}>{salary}</span>)}
  </div>
}

function ResultRows({ frame }) {
  if (!frame.result?.length) return <small>no rows returned yet</small>
  return <ul style={{ margin: 0, paddingLeft: 18 }}>
    {frame.result.map((row, index) => <li key={index}>{row.Department} · {row.Employee} · {row.Salary}</li>)}
  </ul>
}

// Shows the rank comparison as text, so the frame's numbers are visible.
function RankCompare({ frame, input }) {
  const current = frame.current >= 0 ? input.employees[frame.current] : null
  if (!current || !frame.partition) return null
  const higher = frame.partition.filter(salary => salary > current.salary)
  return <p style={{ margin: '6px 0', fontSize: 12 }}>
    {current.name}: distinct salaries above {current.salary} are [{higher.join(', ') || 'none'}], so rank {higher.length + 1}.
  </p>
}

// Builds the same run for an edge scene from its authored input, so it does not depend on the sample run.
function edgeRun(sceneId) {
  const example = edgeExamples.find(item => item.sceneId === sceneId)
  return buildTrace(parseInput(example.input))
}

function EdgeScene({ sceneId }) {
  const run = edgeRun(sceneId)
  const frame = run.frames.at(-1)
  return <>
    <p>{SCENE_TEXT[sceneId]}</p>
    <PartitionTable frame={frame} input={run.input} />
    <p style={{ fontSize: 12 }}>Returned rows:</p>
    <ResultRows frame={frame} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id.startsWith('edge-')) return <EdgeScene sceneId={id} />

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ResultRows frame={run.frames.at(-1)} />
  </>

  if (id === 'req-partition' || id === 'req-dense-rank') {
    const frame = run.frames.find(item => item.partition?.length) ?? run.frames.at(-1)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <PartitionTable frame={frame} input={run.input} />
      <DistinctChips frame={frame} input={run.input} />
    </>
  }

  const filter = IMPLEMENTATION_FILTERS[id]
  if (filter) {
    const frames = run.frames.filter(filter)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <PartitionTable frame={frame} input={run.input} />
      <DistinctChips frame={frame} input={run.input} />
      <RankCompare frame={frame} input={run.input} />
      <ResultRows frame={frame} />
    </li>)}</ol>
  }

  return <p>{SCENE_TEXT[id] ?? ''}</p>
}

// One step per matching frame for implementation scenes, and one narrated step for the rest.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
