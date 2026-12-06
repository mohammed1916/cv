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

// One customer's balances, with the running sum after each balance so the row total is built up step by step.
function RunningSum({ balances, total }) {
  let running = 0
  return <div aria-label="Running sum" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', fontFamily: 'monospace', margin: '8px 0' }}>
    {balances.map((v, i) => { running += v; return <span key={i} style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '4px 6px' }}>
      +{v} = {running}
    </span> })}
    <span style={{ fontWeight: 700 }}>row total {total ?? running}</span>
  </div>
}

// Two bars: this customer's total against the best so far. Only a strictly larger total takes over.
function BestRace({ total, best, bestOwner, customer }) {
  const top = Math.max(total ?? 0, best ?? 0, 1)
  const bar = (label, value, hot) => <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontFamily: 'monospace' }}>
    <span style={{ width: 120 }}>{label}</span>
    <span style={{ display: 'inline-block', height: 12, width: `${Math.round(160 * value / top)}px`, background: hot ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)' }} />
    <span>{value}</span>
  </div>
  return <div aria-label="Compare with best" style={{ margin: '8px 0' }}>
    {bar(`customer ${customer + 1}`, total, total > best)}
    {bar(bestOwner === null ? 'best (none yet)' : `best (customer ${bestOwner + 1})`, best, total <= best)}
  </div>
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
    {step.phase === 'sum' ? <RunningSum balances={accounts[step.snapshot.row] ?? []} total={step.snapshot.total} /> : null}
    {step.phase === 'compare' ? <BestRace total={step.snapshot.total} best={step.snapshot.best} bestOwner={step.snapshot.bestIndex} customer={step.snapshot.row} /> : null}
    <TotalsTable accounts={accounts} totals={step.snapshot.totals} highlight={step.snapshot.row} best={step.snapshot.best} />
    <output aria-label="Best so far">{`Best so far: ${step.snapshot.best}`}</output>
  </>;
  return <>
    {narration}
    <p>The answer is the largest row total across all customers.</p>
  </>;
}
