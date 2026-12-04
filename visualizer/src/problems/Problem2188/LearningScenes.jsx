// Scenes for the guided story. Each edge case shows its authored example; implementation scenes draw from the trace beat.
import { edgeExamples, sceneExamples } from './learningSteps.js';
import { buildTrace } from './algorithm.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The tires and the two costs, shown for any race input.
function RaceSetup({ input }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Tires">
      {input.tires.map((tire, index) => <span key={index} style={chip}>[{tire.join(', ')}]</span>)}
    </div>
    <small>change time {input.changeTime} · laps {input.numLaps}</small>
  </div>;
}

// The trace beat: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'costs' && <div style={row} aria-label="Stint costs">
      {step.cost.slice(1, 9).map((value, index) => <span key={index} style={chip}>{index + 1} lap{index ? 's' : ''}: {Number.isFinite(value) ? value : '-'}</span>)}
    </div>}
    {step.f && <div style={row} aria-label="Lap table">
      {step.f.map((value, laps) => <span key={laps} style={chip}>{laps} → {Number.isFinite(value) ? value : '-'}</span>)}
    </div>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: tires as [first lap time, growth factor], a change time and a number of laps. Output: the least total time.</p>
    {run && <RaceSetup input={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (sceneExamples[id]) {
    const example = edgeExamples[sceneExamples[id]];
    return <>
      <p>Example:</p>
      <RaceSetup input={example} />
      <output aria-label="Answer for this example">{`Answer: ${example ? sceneAnswer(example) : ''}`}</output>
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  return beat ? <p>{beat.narration}</p> : null;
}

function sceneAnswer(example) {
  return buildTrace(example).result;
}
