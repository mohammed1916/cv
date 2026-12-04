// Scenes for the guided story. Edge-case scenes use authored inputs; implementation scenes draw from trace beats.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const illegalChip = { ...chip, background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

// The train as a row of cars: illegal cars are highlighted, and the answer comes from the trace.
function TrainExample({ s }) {
  const { result } = buildTrace({ s });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div role="img" aria-label={`Cars ${s}`} style={{ display: 'flex', gap: 4 }}>
      {s.split('').map((car, i) => <span key={i} style={car === '1' ? illegalChip : chip}>{car}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Minimum time: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this step.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.pre && <small>left costs {step.pre.join(', ')}</small>}
    {step.suf && <small>right costs {step.suf.join(', ')}</small>}
    {Number.isFinite(step.best) && <small>best so far {step.best}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a string of 0 and 1, one character per car, up to 16 cars in this visual. Output: the minimum total time.</p>
    <TrainExample s={run?.input?.s ?? edgeExamples.adjacentPair} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run?.result ?? '')}</output>
  </>;
  if (id === 'cost-rule') return <>
    <p>An end removal costs 1 per car. A middle removal costs 2 per car.</p>
    <TrainExample s={edgeExamples.bothEnds} />
  </>;
  if (id === 'edge-all-legal' || id === 'edge-single-legal') return <>
    <p>Nothing is illegal here, so no car needs to leave.</p>
    <TrainExample s={edgeExamples.allLegal} />
  </>;
  if (id === 'edge-all-illegal' || id === 'edge-illegal-run-start') return <>
    <p>Every car here is illegal, so the whole train leaves from one end.</p>
    <TrainExample s={edgeExamples.allIllegal} />
  </>;
  if (id === 'edge-single-illegal') return <TrainExample s={edgeExamples.singleIllegal} />;
  if (id === 'edge-isolated-interior') return <TrainExample s={edgeExamples.isolatedInterior} />;
  if (id === 'edge-both-ends') return <TrainExample s={edgeExamples.bothEnds} />;
  if (id === 'edge-adjacent-pair') return <TrainExample s={edgeExamples.adjacentPair} />;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
