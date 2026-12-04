// Scenes for the guided story. Requirement scenes show an authored example; implementation scenes draw from the trace beat.
import { edgeExamples, edgeScenes, tripsBy, getLearningSteps } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The buses and their trip counts just before and at the answer, so the reader can see the threshold.
function ThresholdRow({ example }) {
  const { answer, time, totalTrips } = { ...example, answer: buildTrace(example).result };
  const before = answer - 1;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>{`times [${time.join(', ')}] · target ${totalTrips} trips`}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>{`time ${before}: ${tripsBy(time, before).reduce((s, v) => s + v, 0)} trips`}</span>
      <span style={chip}>{`time ${answer}: ${tripsBy(time, answer).reduce((s, v) => s + v, 0)} trips`}</span>
    </div>
    <output aria-label="Answer for this example">{`Answer: ${answer}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.probe !== undefined && step.probe !== null && <small>{`probe ${step.probe} · trips ${step.trips} · range ${step.lo}..${step.hi}`}</small>}
    {step.probe === undefined || step.probe === null ? <small>{`range ${step.lo}..${step.hi}`}</small> : null}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>{`Input: times [${run.input.time.join(', ')}], target ${run.input.totalTrips} trips.`}</p>
    <output aria-label="Input for this run">{JSON.stringify(run.input)}</output>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (edgeScenes[id]) return <>
    {beat && <p>{beat.narration}</p>}
    <ThresholdRow example={edgeExamples[edgeScenes[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat) return <p>{beat.narration}</p>;
  // Text-only scenes (intuition, alternatives, selection, trip rule) use the narration from getLearningSteps.
  return getLearningSteps({ scene, run }).map((item, index) => <p key={index}>{item.narration}</p>);
}
