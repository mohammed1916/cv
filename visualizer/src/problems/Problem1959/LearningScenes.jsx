// Scenes for the guided story. Requirement scenes show their authored example; implementation scenes show the trace table.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function ExampleRow({ nums, k }) {
  const { result } = buildTrace({ nums, k });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, i) => <span key={i} style={chip}>{value}</span>)}
    </div>
    <small>k = {k}</small>
    <output aria-label="Answer for this example">{`Minimum waste: ${result}`}</output>
  </div>;
}

// Trace table for one frame: rows are block counts, columns are prefix lengths.
function TableState({ step, nums }) {
  return <table aria-label="Minimum waste table" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <thead><tr><th>blocks \ values</th>{Array.from({ length: nums.length + 1 }, (_, i) => <th key={i}>{i}</th>)}</tr></thead>
    <tbody>{step.table.map((row, b) => <tr key={b}><th>{b}</th>{row.map((v, i) => {
      const current = b === step.blocks && i === step.end;
      return <td key={i} style={{ width: 40, height: 30, textAlign: 'center', border: '1px solid var(--border)', outline: current ? '2px solid var(--primary)' : 'none' }}>{v === null ? '∞' : v}</td>;
    })}</tr>)}</tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return run ? <p>Demands: <strong>{run.input.nums.join(', ')}</strong>, k = <strong>{run.input.k}</strong></p> : null;
  if (id === 'expected-answer') return run ? <output aria-label="Expected answer">{`Minimum waste: ${run.result}`}</output> : null;
  const edge = EDGE.find(item => item.id === id);
  if (edge) return <ExampleRow {...edgeExamples[edge.example]} />;
  if (beat?.step) {
    if (beat.step.phase === 'done') return <output aria-label="Result">{`Minimum waste: ${beat.step.result}`}</output>;
    return <TableState step={beat.step} nums={run.input.nums} />;
  }
  return null;
}
