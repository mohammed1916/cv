// Scenes for the guided story. Pictures use the same tables and answers as the narration.
import { edgeExamples, answerFor, getLearningSteps } from './learningSteps';

export { getLearningSteps };

const cell = { padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace' };

function Table({ label, headers, rows }) {
  return <table aria-label={label} style={{ borderCollapse: 'collapse', marginBottom: 8 }}>
    <thead><tr>{headers.map(h => <th key={h} style={cell}>{h}</th>)}</tr></thead>
    <tbody>{rows.length === 0 && <tr><td style={cell} colSpan={headers.length}><em>no rows</em></td></tr>}
      {rows.map((row, i) => <tr key={i}>{row.map((v, k) => <td key={k} style={cell}>{v === null ? 'NULL' : String(v)}</td>)}</tr>)}
    </tbody>
  </table>;
}

// Shows one authored example with its employee and salary tables, and the answer the rule gives.
function ExampleView({ example }) {
  const { employees, salaries } = example;
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'start' }}>
    <Table label="Employees table" headers={['employee_id', 'name']} rows={employees} />
    <Table label="Salaries table" headers={['employee_id', 'salary']} rows={salaries} />
    <output aria-label="Answer for this example">{`Flagged IDs: ${JSON.stringify(answerFor(example))}`}</output>
  </div>;
}

const EDGE_KEYS = {
  'edge-missing-salary': 'missingSalary',
  'edge-null-name': 'nullName',
  'edge-orphan-salary': 'orphanSalary',
  'edge-empty-name': 'emptyName',
  'edge-no-salary-rows': 'noSalaryRows',
  'edge-sorted-order': 'unsortedRows',
};

// Trace beat: the rows the phase produced, with the frame's own message.
function StepView({ step }) {
  const headers = step.cols ?? [];
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'start' }}>
    <p role="status">{step.message}</p>
    <Table label={`Rows after ${step.stage}`} headers={headers} rows={step.rows ?? []} />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepView step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Two tables go in: Employees with a name that may be NULL, and Salaries with at most one row per employee. The output is the list of flagged IDs.</p>
    <ExampleView example={edgeExamples.missingSalary} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For this example, the answer is the sorted list of flagged IDs:</p>
    <output aria-label="Expected answer">{JSON.stringify(answerFor(edgeExamples.missingSalary))}</output>
  </>;
  if (EDGE_KEYS[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleView example={edgeExamples[EDGE_KEYS[id]]} />
  </>;
  if (id === 'edge-empty-tables' || id === 'edge-duplicate-salary') return <p role="note">{beat?.narration}</p>;
  if (id === 'two-tables' || id === 'id-sets' || id === 'one-pass-rule') return <>
    <p>{beat?.narration}</p>
    <ExampleView example={edgeExamples.unsortedRows} />
  </>;
  return <p>{beat?.narration}</p>;
}
