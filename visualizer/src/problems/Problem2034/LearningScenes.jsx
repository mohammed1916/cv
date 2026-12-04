// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const describe = op => (op[0] === 'update' ? `update ${op[1][0]} to ${op[1][1]}` : op[0]);

function OperationList({ ops }) {
  return <ol aria-label="Operations" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, justifyContent: 'center' }}>
    {ops.map((op, index) => <li key={index} style={chip}>{describe(op)}</li>)}
  </ol>;
}

// A small authored example with the answers the trace produces for it.
function ExampleAnswers({ ops }) {
  const { result } = buildTrace(ops);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <OperationList ops={ops} />
    <output aria-label="Answers for this example">{`Answers: ${result.join(', ')}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the stored prices and answers after this step.
function StepState({ step }) {
  const { prices = [], latest = 0, results = [], op } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {op && <small>operation {describe(op)}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Stored prices">
      {prices.length ? prices.map(([t, p]) => <span key={t} style={chip}>{t} → {p}{t === latest ? ' (latest)' : ''}</span>) : <em>no prices stored</em>}
    </div>
    <small>Answers so far: {results.length ? results.join(', ') : 'none'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a list of up to 40 operations. An update sets a price between 1 and 1000 at a timestamp. A query asks for the current, maximum, or minimum price.</p>
    {run && <OperationList ops={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answers, in query order, are:</p>
    <output aria-label="Expected answer">{run ? run.result.join(', ') : ''}</output>
  </>;
  if (id === 'rule-correction') return <>
    <p>A correction to timestamp 6 replaces its price. The later query reads the corrected value.</p>
    <ExampleAnswers ops={edgeExamples.replaceLatest} />
  </>;
  if (id === 'edge-single-update') return <>
    <p>One timestamp is stored. Its price answers every query.</p>
    <ExampleAnswers ops={edgeExamples.single} />
  </>;
  if (id === 'edge-replace-latest') return <>
    <p>The latest timestamp is corrected, so the current price changes.</p>
    <ExampleAnswers ops={edgeExamples.replaceLatest} />
  </>;
  if (id === 'edge-older-correction') return <>
    <p>An older timestamp is corrected. The current price stays, while the extremes follow the stored values.</p>
    <ExampleAnswers ops={edgeExamples.olderCorrection} />
  </>;
  if (id === 'edge-equal-prices') return <>
    <p>Two timestamps hold the same price. Both extremes report it.</p>
    <ExampleAnswers ops={edgeExamples.equalPrices} />
  </>;
  if (id === 'edge-out-of-order') return <>
    <p>The update at timestamp 10 came first, and the update at timestamp 3 came later. Current still reads timestamp 10.</p>
    <ExampleAnswers ops={edgeExamples.outOfOrder} />
  </>;
  if (id === 'edge-price-bounds') return <>
    <p>The smallest and largest allowed prices meet the maximum and minimum queries.</p>
    <ExampleAnswers ops={edgeExamples.bounds} />
  </>;
  if (id === 'edge-first-update') return <p role="note">A list that starts with a query is rejected. Put an update first so that a price exists to report.</p>;
  if (id === 'edge-same-price-overwrite') return <p role="note">Overwriting a timestamp with its own price changes nothing. Every query returns the same answer as before.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
