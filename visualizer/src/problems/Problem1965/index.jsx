import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, sql, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1965',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  sql,
  inputLabel: 'JSON object with employees [id, name or null] and salaries [id, salary]',
  url: 'https://leetcode.com/problems/employees-with-missing-information/',
  complexity: 'O(e + s) with hash sets for the lookups. A database runs the two outer joins and a union.',
  question: "List employee ids that are missing either a name or a salary.",
  approaches: [
    { name: "Union then filter", intuition: "Union the id lists from both tables, then keep ids that appear in only one table.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Missing name and salary', input: '{"employees":[[2,"Ann"],[3,null],[4,"Bo"]],"salaries":[[2,5000],[4,700]]}' },
    { label: 'Salary without employee', input: '{"employees":[[1,"Cy"]],"salaries":[[9,300]]}' },
    { label: 'No salary rows', input: '{"employees":[[1,"Ann"]],"salaries":[]}' },
    { label: 'Equal salaries', input: '{"employees":[[1,"Ann"],[2,"Bo"]],"salaries":[[1,5000],[2,5000]]}' },
    { label: 'Long run: eight employees', input: '{"employees":[[1,null],[2,"E2"],[3,"E3"],[4,null],[5,"E5"],[6,"E6"],[7,null],[8,"E8"]],"salaries":[[1,5405],[3,2621],[5,3652],[7,8126]]}' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => <>
      <p>Stage: <strong>{step.stage}</strong></p>
      {step.side && <table aria-label="Salaries table" style={{ borderCollapse: 'collapse', marginBottom: 8 }}>
        <thead><tr><th style={{ padding: '4px 8px', border: '1px solid var(--border)' }}>employee_id</th><th style={{ padding: '4px 8px', border: '1px solid var(--border)' }}>salary</th></tr></thead>
        <tbody>{step.side.map((r, i) => <tr key={i}>{r.map((v, k) => <td key={k} style={{ padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace' }}>{String(v)}</td>)}</tr>)}</tbody>
      </table>}
      <table aria-label={`Rows after ${step.stage}`} style={{ borderCollapse: 'collapse' }}>
        <thead><tr>{step.cols.map(c => <th key={c} style={{ padding: '4px 8px', border: '1px solid var(--border)' }}>{c}</th>)}</tr></thead>
        <tbody>
          {step.rows.length === 0 && <tr><td colSpan={step.cols.length}><em>no rows</em></td></tr>}
          {step.rows.map((row, i) => <tr key={i}>{row.map((v, k) => <td key={k} style={{ padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace' }}>{String(v)}</td>)}</tr>)}
        </tbody>
      </table>
    </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem1965Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
