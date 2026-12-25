import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, sql, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1978',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  sql,
  inputLabel: 'JSON object with employees: [employee_id, name, manager_id or null, salary]',
  url: 'https://leetcode.com/problems/employees-whose-manager-left-the-company/',
  complexity: 'O(e) with a hash set of IDs for the manager check. A database runs a filter and an anti-join.',
  question: "List employees whose salary is below a threshold and whose manager has left the company.",
  intuition: 'Filter the low-paid employees who report to someone, then keep those whose manager ID is not in the employee table.',
  approaches: [
    { name: "Filter and anti-join", intuition: "Filter salaries below the threshold with a manager, then keep those whose manager is not an employee.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Threshold and a departed manager', input: '{"employees":[[1,"Mira",40,30000],[2,"Wren",40,29999],[3,"Ilse",null,10000]]}' },
    { label: 'Manager still present', input: '{"employees":[[6,"Vera",7,15000],[7,"Juno",null,95000]]}' },
    { label: 'Several results, ordered by id', input: '{"employees":[[20,"Nia",99,5000],[3,"Eli",98,8000],[12,"Zed",1,50000],[15,"Sol",77,1000]]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => <>
      <p>Stage: <strong>{step.stage}</strong></p>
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

export default function Problem1978Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
    definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
