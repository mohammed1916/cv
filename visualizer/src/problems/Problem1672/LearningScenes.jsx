// Scenes for the guided story. Edge-case scenes use their fixed examples; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const rowTotal = row => row.reduce((sum, v) => sum + v, 0);

function TotalsTable({ accounts, totals, highlight, best }) {
  return <table aria-label="Customer totals" style={{ fontFamily: 'monospace', borderCollapse: 'collapse' }}>
    <thead><tr><th>customer</th><th>balances</th><th>total</th></tr></thead>
    <tbody>{accounts.map((balances, i) => <tr key={i} style={{ background: i === highlight ? 'var(--surface2)' : 'transparent', fontWeight: totals[i] === best ? 700 : 400 }}>
      <td>{i + 1}</td><td>{balances.join(' + ')}</td><td>{totals[i] ?? rowTotal(balances)}</td></tr>)}</tbody>
  </table>;
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = edgeExamples[scene.id];
  const accounts = edge ?? run?.input ?? [];
  const trace = edge ? buildTrace(edge) : run;
  const last = trace?.frames?.at(-1)?.snapshot;
  const totals = last?.totals ?? accounts.map(rowTotal);
  const step = beat?.step;
  const narration = beat?.narration ? <p>{beat.narration}</p> : null;

  if (scene.id === 'input-output') return <>
    {narration}
    <TotalsTable accounts={accounts} totals={accounts.map(rowTotal)} />
  </>;
  if (edge) return <>
    {narration}
    <TotalsTable accounts={accounts} totals={totals} highlight={last?.bestIndex ?? null} best={last?.best} />
    <output aria-label="Answer">{`Answer: ${last?.best ?? 0}`}</output>
  </>;
  if (step) return <>
    {narration}
    <TotalsTable accounts={accounts} totals={step.snapshot.totals} highlight={step.snapshot.row} best={step.snapshot.best} />
    <output aria-label="Best so far">{`Best so far: ${step.snapshot.best}`}</output>
  </>;
  return <>
    {narration}
    <p>The answer is the largest row total across all customers.</p>
  </>;
}
