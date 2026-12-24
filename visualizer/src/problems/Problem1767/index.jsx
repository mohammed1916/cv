import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const inputLabel = 'Object with Tasks and Executed tables'
const complexity = 'Creates one slot per subtask, so the work is proportional to the total number of slots. The visualizer caps each table at 12 rows and each task at 6 subtasks.'
const examples = [{
  label: 'Sample',
  input: '{"Tasks":[{"task_id":1,"subtasks_count":3},{"task_id":2,"subtasks_count":2},{"task_id":3,"subtasks_count":4}],"Executed":[{"task_id":1,"subtask_id":1},{"task_id":1,"subtask_id":3},{"task_id":2,"subtask_id":1},{"task_id":2,"subtask_id":2}]}',
}, { label: 'Single subtask, nothing executed', input: "{\"Tasks\":[{\"task_id\":1,\"subtasks_count\":1}],\"Executed\":[]}" }, { label: 'Equal subtask counts', input: "{\"Tasks\":[{\"task_id\":1,\"subtasks_count\":2},{\"task_id\":2,\"subtasks_count\":2}],\"Executed\":[{\"task_id\":1,\"subtask_id\":1},{\"task_id\":2,\"subtask_id\":1}]}" }, { label: 'Largest counts, every subtask done', input: "{\"Tasks\":[{\"task_id\":1,\"subtasks_count\":6},{\"task_id\":2,\"subtasks_count\":6}],\"Executed\":[{\"task_id\":1,\"subtask_id\":1},{\"task_id\":1,\"subtask_id\":2},{\"task_id\":1,\"subtask_id\":3},{\"task_id\":1,\"subtask_id\":4},{\"task_id\":1,\"subtask_id\":5},{\"task_id\":1,\"subtask_id\":6},{\"task_id\":2,\"subtask_id\":1},{\"task_id\":2,\"subtask_id\":2},{\"task_id\":2,\"subtask_id\":3},{\"task_id\":2,\"subtask_id\":4},{\"task_id\":2,\"subtask_id\":5},{\"task_id\":2,\"subtask_id\":6}]}" }, { label: 'Long run: 12 tasks', input: "{\"Tasks\":[{\"task_id\":1,\"subtasks_count\":1},{\"task_id\":2,\"subtasks_count\":6},{\"task_id\":3,\"subtasks_count\":2},{\"task_id\":4,\"subtasks_count\":1},{\"task_id\":5,\"subtasks_count\":3},{\"task_id\":6,\"subtasks_count\":3},{\"task_id\":7,\"subtasks_count\":1},{\"task_id\":8,\"subtasks_count\":6},{\"task_id\":9,\"subtasks_count\":3},{\"task_id\":10,\"subtasks_count\":5},{\"task_id\":11,\"subtasks_count\":3},{\"task_id\":12,\"subtasks_count\":3}],\"Executed\":[{\"task_id\":12,\"subtask_id\":2},{\"task_id\":10,\"subtask_id\":3},{\"task_id\":4,\"subtask_id\":1},{\"task_id\":12,\"subtask_id\":1},{\"task_id\":9,\"subtask_id\":3},{\"task_id\":8,\"subtask_id\":1},{\"task_id\":3,\"subtask_id\":1},{\"task_id\":3,\"subtask_id\":1},{\"task_id\":10,\"subtask_id\":4},{\"task_id\":10,\"subtask_id\":5},{\"task_id\":8,\"subtask_id\":1},{\"task_id\":3,\"subtask_id\":1}]}" }]

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
  question: "Find the subtasks that did not run, given tasks split into numbered subtasks and execution records.",
  approaches: [
    { name: "Recursive expansion", intuition: "Expand each task into its subtasks with a recursive query, then exclude those that ran.", time: "O(n)", space: "O(n)" },
  ],
}

const CELL = { border: '1px solid var(--border)', padding: '3px 8px', color: 'var(--text)', fontFamily: 'monospace' }

function Rows({ columns = [], rows = [] }) {
  return <div style={{ overflowX: 'auto' }}>
    <table style={{ borderCollapse: 'collapse' }}>
      <thead><tr>{columns.map(column => <th key={column} scope="col" style={CELL}>{column}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>{columns.map(column => <td key={column} style={CELL}>{String(row[column] ?? '')}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

// One line per task, one box per numbered subtask. Filled boxes have an execution row; empty boxes are missing.
// The slot being checked is highlighted.
function SlotGrid({ tasks, executed, current, missing }) {
  const hasRun = new Set(executed.map(r => `${r.task_id}:${r.subtask_id}`))
  const missingSet = new Set((missing ?? []).map(r => `${r.task_id}:${r.subtask_id}`))
  return <div role="img" aria-label="Subtask slots per task" style={{ display: 'grid', gap: 6 }}>
    {tasks.map(task => <div key={task.task_id} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <span style={{ width: 70, fontFamily: 'monospace', color: 'var(--text)' }}>task {task.task_id}</span>
      {Array.from({ length: task.subtasks_count }, (_, k) => {
        const id = k + 1
        const key = `${task.task_id}:${id}`
        const isCurrent = current && current.task_id === task.task_id && current.subtask_id === id
        const done = hasRun.has(key)
        const isMissing = missingSet.has(key)
        return <span key={id} title={`task ${task.task_id}, subtask ${id}`} style={{
          width: 40, height: 34, boxSizing: 'border-box', display: 'grid', placeItems: 'center', fontFamily: 'monospace', borderRadius: 6,
          border: `${isCurrent ? 3 : 1}px ${done || isMissing ? 'solid' : 'dashed'} ${isCurrent || isMissing ? 'var(--primary)' : 'var(--border)'}`,
          background: done ? 'var(--surface2)' : isMissing ? 'var(--primary)' : 'var(--surface)',
          color: isMissing ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>{id}</span>
      })}
    </div>)}
    <span style={{ fontSize: 12, color: 'var(--text-muted, var(--text))' }}>Grey: has an execution row. Blue: no execution row. Thick outline: the slot being checked.</span>
  </div>
}

const renderVisualStep = ({ run, step }) => {
    const current = step.phase === 'slots' ? step.rows[step.rows.length - 1] : null;
    const shownTasks = run.input.Tasks;
    const missing = step.phase === 'done' ? step.rows : null;
    return <>
      <SlotGrid tasks={shownTasks} executed={run.input.Executed} current={current} missing={missing} />
      <output aria-label="Query output" style={{ display: 'block', margin: '10px 0' }}>{step.phase === 'done' ? `Output rows: ${run.result.length}` : step.message}</output>
      {step.phase === 'done' ? <Rows columns={step.columns} rows={step.rows} /> : <Rows columns={['task_id', 'subtask_id', 'executed']} rows={step.phase === 'slots' ? step.rows : []} />}
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MissingSubtasksVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <p>The recursive part writes every numbered subtask of each task. The left join then keeps only the numbers that never appear in the execution log.</p>} />
}
