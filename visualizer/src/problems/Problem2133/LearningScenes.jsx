// Scenes for the guided story. Edge-case scenes show an authored matrix; implementation scenes draw from the trace beat.
import { edgeExamples, lineVerdicts, exampleKeyFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { fontFamily: 'monospace', padding: '4px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)', textAlign: 'center' };
const tag = { fontSize: 12, color: 'var(--text-dim)', padding: '0 6px' };

// Matrix with a verdict per row (right) and per column (bottom).
function MatrixGrid({ matrix }) {
  const verdict = lineVerdicts(matrix);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <table aria-label="Matrix" style={{ borderCollapse: 'separate', borderSpacing: 4 }}>
      <tbody>
        {matrix.map((row, i) => <tr key={i}>
          {row.map((value, j) => <td key={j} style={cell}>{value}</td>)}
          <td style={tag}>{verdict.rows[i] ? 'row ok' : 'row bad'}</td>
        </tr>)}
        <tr>
          {matrix.map((_, j) => <td key={j} style={tag}>{verdict.columns[j] ? 'col ok' : 'col bad'}</td>)}
        </tr>
      </tbody>
    </table>
    <output aria-label="Answer for this example">{verdict.valid ? 'Every row and column is complete, so the answer is true.' : 'At least one row or column is incomplete, so the answer is false.'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const rows = step.rows ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <ul aria-label="Lines checked so far" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4 }}>
      {rows.map(line => <li key={line.line} style={chipLine}>{line.line}: {line.values} · missing {line.missing}</li>)}
    </ul>
    {step.phase === 'fail' && <output aria-label="Incomplete line">{`Line ${step.current} is incomplete, so the answer is false.`}</output>}
  </div>;
}
const chipLine = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const exampleKey = exampleKeyFor(id);
  if (exampleKey) return <>
    <p>{beat?.narration}</p>
    <MatrixGrid matrix={edgeExamples[exampleKey]} />
  </>;
  if (id === 'input-output') return <>
    <p>{beat?.narration}</p>
    {run && <MatrixGrid matrix={run.input.matrix} />}
  </>;
  if (id === 'matrix-rule') return <>
    <p>{beat?.narration}</p>
    {run && <MatrixGrid matrix={run.input.matrix} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>{beat?.narration}</p>
    <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration ?? scene.title}</p>;
}
