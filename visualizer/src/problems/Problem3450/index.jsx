import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const cell = { border: '1px solid currentColor', padding: '4px 8px', textAlign: 'left' }

function Grid({ rows }) {
  if (!rows.length) return <p>No rows yet.</p>
  const columns = Object.keys(rows[0])
  return <table style={{ borderCollapse: 'collapse' }}>
    <thead><tr>{columns.map(column => <th key={column} scope="col" style={cell}>{column}</th>)}</tr></thead>
    <tbody>{rows.map((row, index) => <tr key={index}>{columns.map(column => <td key={column} style={cell}>{String(row[column])}</td>)}</tr>)}</tbody>
  </table>
}

const definition = {
  phases, parse: parseInput, build: buildTrace, code, sql, python,
  inputLabel: 'JSON object with a students list (student_id, bench_id)',
  url: 'https://leetcode.com/problems/maximum-students-on-a-single-bench/description/',
  complexity: 'O(n) time for n rows with a hash set for the pairs. The rule is a knowledge-derived teaching version.',
  question: "From a seating table, find the largest number of distinct students sitting on one bench.",
  approaches: [
    { name: "Group and count", intuition: "Group rows by bench, count distinct students in each group, and take the largest count.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"students":[{"student_id":1,"bench_id":"A"},{"student_id":2,"bench_id":"A"},{"student_id":1,"bench_id":"A"},{"student_id":3,"bench_id":"B"},{"student_id":4,"bench_id":"B"},{"student_id":2,"bench_id":"B"},{"student_id":5,"bench_id":"C"}]}' },
    { label: 'Empty', input: '{"students":[]}' },
    { label: 'Single student', input: '{"students":[{"student_id":4,"bench_id":"B"}]}' },
    { label: 'Repeated seat tie', input: '{"students":[{"student_id":1,"bench_id":"A"},{"student_id":1,"bench_id":"A"}]}' },
    { label: 'Largest list: 15 rows', input: '{"students":[{"student_id":1,"bench_id":"A"},{"student_id":2,"bench_id":"B"},{"student_id":3,"bench_id":"C"},{"student_id":4,"bench_id":"A"},{"student_id":5,"bench_id":"B"},{"student_id":6,"bench_id":"C"},{"student_id":7,"bench_id":"A"},{"student_id":8,"bench_id":"B"},{"student_id":9,"bench_id":"C"},{"student_id":10,"bench_id":"A"},{"student_id":11,"bench_id":"B"},{"student_id":12,"bench_id":"C"},{"student_id":13,"bench_id":"A"},{"student_id":14,"bench_id":"B"},{"student_id":15,"bench_id":"C"}]}' },
    { label: 'Long run: 15 rows', input: '{"students":[{"student_id":4,"bench_id":"D"},{"student_id":2,"bench_id":"D"},{"student_id":2,"bench_id":"D"},{"student_id":6,"bench_id":"A"},{"student_id":3,"bench_id":"D"},{"student_id":3,"bench_id":"B"},{"student_id":3,"bench_id":"D"},{"student_id":5,"bench_id":"A"},{"student_id":6,"bench_id":"D"},{"student_id":5,"bench_id":"A"},{"student_id":5,"bench_id":"C"},{"student_id":3,"bench_id":"D"},{"student_id":2,"bench_id":"A"},{"student_id":2,"bench_id":"B"},{"student_id":3,"bench_id":"C"}]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    {Object.entries(run.input).map(([name, rows]) => <section key={name}><h3>{name} (input)</h3><Grid rows={rows} /></section>)}
    <section><h3>Working rows</h3><Grid rows={step.rows} /></section>
    <output aria-label="Result">{`Largest bench count: ${run.result[0].max_students}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem3450() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A student may appear several times on the same bench, so each (student, bench) pair is kept once before counting.</p>
    <p>Grouping by bench then gives a distinct count per bench, and the answer is the largest of those counts.</p>
  </>} />
}
