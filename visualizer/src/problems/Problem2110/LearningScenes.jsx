// Scenes for the guided story. Edge cases show their own authored example; implementation scenes draw from the trace frame.
import { edgeExamples, runsFor, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Each price with the run length ending on that day.
function RunRow({ prices }) {
  const { runs, total } = runsFor(prices);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {prices.map((price, i) => <span key={i} style={chip}>{price} → run {runs[i]}</span>)}
    </div>
    <output aria-label="Periods for this example">{`Periods: ${total}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, prices }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Run length per day">
      {step.runs.map((run, i) => <span key={i} style={{ ...chip, border: i === step.i ? '2px solid var(--text)' : chip.border }}>{prices[i]} → run {run}</span>)}
    </div>
    <output aria-label="Periods so far">{`Periods so far: ${step.total}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_SCENES[scene.id];
  if (edge) return <>
    <p>{edge.text}</p>
    <RunRow prices={edgeExamples[edge.example]} />
  </>;
  if (scene.id === 'input-output' && run) return <>
    <p>{beat?.narration}</p>
    <RunRow prices={run.input.prices} />
  </>;
  if (beat?.step && run) return <StepState step={beat.step} prices={run.input.prices} />;
  return <p>{beat?.narration}</p>;
}
