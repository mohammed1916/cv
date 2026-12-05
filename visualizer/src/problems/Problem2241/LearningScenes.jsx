// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { DENOMS, edgeExamples, aboveStockExample, runExample } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function StockRow({ counts }) {
  return <div aria-label="Notes in the machine" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {DENOMS.map((d, k) => <span key={d} style={chip}>${d} × {counts[k]}</span>)}
  </div>;
}

// Shows each call with its answer, then the stock left after the last call.
function ExampleRun({ ops }) {
  const trace = runExample(ops);
  const last = trace.frames[trace.frames.length - 1];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ol aria-label="Calls and answers" style={{ display: 'grid', gap: 4, listStyle: 'none', padding: 0 }}>
      {ops.map((op, i) => <li key={i} style={{ fontFamily: 'monospace' }}>
        {op.op === 'deposit' ? `deposit [${op.counts.join(', ')}] → null` : `withdraw ${op.amount} → ${JSON.stringify(trace.result[i])}`}
      </li>)}
    </ol>
    <StockRow counts={last.counts} />
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <StockRow counts={step.counts} />
    {step.remaining !== null && <output aria-label="Amount still to pay">{`remaining ${step.remaining}`}</output>}
    {step.pick >= 0 && <small>picking from the ${DENOMS[step.pick]} notes</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a list of calls. Deposits add notes to the stock, and withdrawals ask for an amount.</p>
    <ExampleRun ops={run.input.ops} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current list, each call gives this answer:</p>
    <output aria-label="Expected answer">{run.result.map(r => JSON.stringify(r)).join(', ')}</output>
  </>;
  if (id === 'rule-largest-first') return <>
    <p>A withdrawal starts with the largest note. Here the $100 note is checked before the $20 notes, so it is used first.</p>
    <ExampleRun ops={edgeExamples.exactTotal.ops} />
  </>;
  if (id === 'edge-greedy-miss') return <>
    <p>Greedy can refuse a payable amount. The stock here could pay 60 with three $20 notes.</p>
    <ExampleRun ops={edgeExamples.greedyMiss.ops} />
  </>;
  if (id === 'edge-empty-atm') return <>
    <p>An empty machine cannot pay anything, and the stock stays empty.</p>
    <ExampleRun ops={edgeExamples.emptyAtm.ops} />
  </>;
  if (id === 'edge-failed-keeps') return <>
    <p>The refused withdrawal leaves the $20 note in place for the next call.</p>
    <ExampleRun ops={edgeExamples.failedKeeps.ops} />
  </>;
  if (id === 'edge-single-note') return <>
    <p>One note can only pay its own value.</p>
    <ExampleRun ops={edgeExamples.singleNote.ops} />
  </>;
  if (id === 'edge-amount-above-stock') return <>
    <p>The request is larger than the stock, so the pass ends with a remainder.</p>
    <ExampleRun ops={aboveStockExample.ops} />
  </>;
  if (id === 'edge-zero-deposit') return <>
    <p>A deposit of zero counts changes nothing in the stock.</p>
    <ExampleRun ops={edgeExamples.emptyAtm.ops} />
  </>;
  if (id === 'edge-repeated-deposits') return <>
    <p>Counts from separate deposits add together before the withdrawal.</p>
    <ExampleRun ops={edgeExamples.repeatedDeposits.ops} />
  </>;
  if (id === 'edge-exact-total') return <>
    <p>The request for 140 uses every note in the stock.</p>
    <ExampleRun ops={edgeExamples.exactTotal.ops} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat) return <p role="status">{beat.narration}</p>;
  return null;
}
