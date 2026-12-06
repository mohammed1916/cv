// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm'

// Authored edge inputs, written for this site. Each one is tied to an edge scene.
export const edgeExamples = [
  {
    sceneId: 'edge-tie',
    label: 'Two people tied at the top of one department',
    input: JSON.stringify({
      employees: [
        { id: 1, name: 'Ada', salary: 900, departmentId: 1 },
        { id: 2, name: 'Bo', salary: 900, departmentId: 1 },
        { id: 3, name: 'Cy', salary: 400, departmentId: 2 },
      ],
      departments: [{ id: 1, name: 'Labs' }, { id: 2, name: 'Field' }],
    }),
  },
  {
    sceneId: 'edge-missing-department',
    label: 'Employee whose department id has no row',
    input: JSON.stringify({
      employees: [
        { id: 1, name: 'Dee', salary: 700, departmentId: 1 },
        { id: 2, name: 'Eli', salary: 800, departmentId: 7 },
      ],
      departments: [{ id: 1, name: 'Labs' }],
    }),
  },
]

// Frame-driven scenes: each one shows the frames of one phase of the trace.
const FRAME_SCENES = {
  'scan-outer': frame => frame.phase === 'scan',
  'subquery-max': frame => frame.phase === 'subquery',
  'where-compare': frame => frame.phase === 'where',
  'join-name': frame => frame.phase === 'join',
  'emit-row': frame => frame.phase === 'emit',
  'done': frame => frame.phase === 'done',
}

const FRAME_TEXT = {
  'scan-outer': 'The FROM clause hands over one employee as the outer row. Its department decides which colleagues the subquery reads.',
  'subquery-max': 'The correlated subquery reads every employee in the same department and keeps a running maximum of their salaries.',
  'where-compare': 'The WHERE clause compares the outer salary with the maximum the subquery returned. Only exact equality keeps the row.',
  'join-name': 'The JOIN looks up the department name by id. A row whose department id is missing from Department does not appear in the result.',
  'emit-row': 'The SELECT list builds one output row from the department name, the employee name and the salary.',
  'done': 'Every outer row has been checked, so the result holds every row that passed all the filters.',
}

// Narration for every non-frame scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input holds two tables, Employee and Department. The output lists each department name with the employees who earn the highest salary in that department. Several employees can share the top salary, and all of them are returned.',
  'expected-answer': 'For each department, find the largest salary among its members. Every employee whose salary equals that value is part of the answer. An employee with a department id that has no Department row cannot be named, so that row is not returned.',
  'req-department-scope': 'The maximum is taken per department, not across the whole company. An employee who earns the most in one department can still be dropped if another department has a higher top salary.',
  'req-ties': 'Ties are kept. If two employees share the top salary of their department, both rows appear. Choosing only one of them would be a wrong answer.',
  'edge-tie': 'Ada and Bo both earn the top salary of Labs, so both rows are returned. Cy is the only member of Field, so Cy is also the top of that department.',
  'edge-missing-department': 'Eli earns the highest salary among people who are recorded in department 7, but no Department row has that id. The inner join has nothing to attach, so Eli is dropped even though the salary test passes.',
  'intuition-group-max': 'The maximum for a department depends only on the members of that department. Computing it once per department is enough, and each employee then needs only one comparison.',
  'alt-correlated': 'The correlated subquery re-reads the department for every outer employee. It is easy to read and matches the question directly, but the same department is scanned again and again, so the cost grows with the square of the row count.',
  'alt-group-table': 'Compute one maximum per department in a single pass, then compare each employee with the maximum for their department. This reads the table a fixed small number of times and is the better choice for large tables.',
  'chosen-strategy': 'This visual follows the correlated subquery, because it matches the SQL on screen line for line. The per-department table gives the same rows with fewer repeated scans.',
}

// Picks the first frame matching test in the run. Falls back to an authored edge run when the run never reaches it.
function pickFrame(run, test, fallbackInput) {
  const own = run.frames.find(test)
  if (own) return { run, frame: own }
  const sample = buildTrace(parseInput(fallbackInput))
  return { run: sample, frame: sample.frames.find(test) }
}

// Table of employees with the state of each row in this frame.
function EmployeeTable({ frame }) {
  const outer = frame.current >= 0 ? frame.rows[frame.current] : null
  return <table aria-label="Employee table" style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
    <thead><tr><th style={TH}>name</th><th style={TH}>dept</th><th style={TH}>salary</th><th style={TH}>state</th></tr></thead>
    <tbody>
      {frame.rows.map((row, index) => {
        const isOuter = index === frame.current
        const isProbe = index === frame.probe
        const sameGroup = outer !== null && row.departmentId === outer.departmentId
        const background = isProbe ? '#fde68a' : row.status === 'kept' ? '#f0fdf4' : sameGroup ? '#f1f5f9' : 'transparent'
        return <tr key={row.id} style={{ background, outline: isOuter ? '2px solid #0ea5e9' : 'none', fontWeight: row.status === 'kept' ? 700 : 400 }}>
          <td style={TD}>{row.name}</td>
          <td style={TD}>{row.departmentId}</td>
          <td style={TD}>{row.salary}</td>
          <td style={TD}>{STATUS_LABEL[row.status]}</td>
        </tr>
      })}
    </tbody>
  </table>
}

const TH = { border: '1px solid var(--border)', padding: '4px 6px', textAlign: 'left' }
const TD = { border: '1px solid var(--border)', padding: '4px 6px', textAlign: 'left' }

const STATUS_LABEL = {
  pending: 'not yet',
  checking: 'outer row',
  kept: 'equals MAX: kept',
  dropped: 'dropped',
}

// Shows the running maximum, and the comparison when the frame has one.
function MaxBox({ frame }) {
  return <div aria-label="Subquery maximum" style={{ fontSize: 13 }}>
    {frame.groupMax === null ? <small>no department scanned yet</small> : <span>running max <output>{frame.groupMax}</output></span>}
    {frame.compare && <p style={{ margin: '6px 0 0' }}>
      {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
  </div>
}

function ResultRows({ rows, total }) {
  return <section aria-label="Result rows">
    <p><strong>Result rows ({rows.length} of {total})</strong></p>
    {rows.length === 0 ? <small>none returned yet</small>
      : <ul style={{ margin: 0, paddingLeft: 18 }}>
        {rows.map(row => <li key={`${row.Department}-${row.Employee}`}>{row.Department} · {row.Employee} · {row.Salary}</li>)}
      </ul>}
  </section>
}

// Scenes for one phase of the trace. The frame comes from the step when given, otherwise the first matching frame.
function FrameScene({ id, run, step }) {
  const { run: source, frame } = step?.frame ? { run, frame: step.frame } : pickFrame(run, FRAME_SCENES[id], edgeExamples[0].input)
  if (!frame) return <p>This phase does not occur in the current input.</p>
  // Result rows emitted up to and including this frame, so the list grows as the trace runs.
  const emitted = source.frames.slice(0, source.frames.indexOf(frame) + 1).filter(f => f.phase === 'emit').length
  return <>
    <EmployeeTable frame={frame} />
    <MaxBox frame={frame} />
    <ResultRows rows={source.result.slice(0, emitted)} total={source.result.length} />
  </>
}

// Draws the final state of a run, used by the text-only scenes and the edge examples.
function FinalState({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <EmployeeTable frame={last} />
    <ResultRows rows={run.result} total={run.result.length} />
  </>
}

function EdgeScene({ id }) {
  const example = edgeExamples.find(item => item.sceneId === id)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <FinalState run={sample} />
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = FRAME_SCENES[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${FRAME_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run, step }) {
  const id = scene.id
  if (FRAME_SCENES[id]) {
    return <div>
      <p>{FRAME_TEXT[id]}</p>
      <FrameScene id={id} run={run} step={step} />
    </div>
  }
  if (edgeExamples.some(item => item.sceneId === id)) {
    return <div>
      <p>{SCENE_TEXT[id]}</p>
      <EdgeScene id={id} />
    </div>
  }
  return <div>
    <p>{SCENE_TEXT[id] ?? scene.title}</p>
    {run && run.frames.length > 0 && <FinalState run={run} />}
  </div>
}
