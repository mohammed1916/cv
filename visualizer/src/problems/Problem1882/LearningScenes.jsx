// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { definition } from './definition';
import { edgeExamples, edgeScenes, CASES, FLOW, formatInput } from './learningSteps';
import { CaseScene } from '../../components/shared/CaseScene';
import ServerQueueVisual from './ServerQueueVisual';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Runs an authored example through the same trace the visual uses, then lists which server each task received.
function ExampleRun({ example }) {
  const run = definition.build(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>servers {JSON.stringify(example.servers)} · tasks {JSON.stringify(example.tasks)}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Server chosen for each task">
      {run.result.map((server, task) => <span key={task} style={chip}>T{task} → S{server}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Answer: ${JSON.stringify(run.result)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const s = step.scheduling || {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>clock t = {s.time}{s.selected !== null && s.selected !== undefined ? ` · server S${s.selected}` : ''}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run, seekBeat }) {
  const id = scene.id;
  const item = CASES.find(entry => entry.id === id);
  // The before/after cards reuse the normal-view scheduling visual unchanged.
  if (item) return <CaseScene definition={definition} cases={CASES} item={item} flow={FLOW} formatInput={formatInput}
    renderState={step => <ServerQueueVisual run={null} step={step} />} seekBeat={seekBeat} />;
  if (id === 'input-output') return <>
    <p>Input: servers, a list of weights, and tasks, a list of durations. Task i arrives at time i.</p>
    <p>Output: one server index for each task, in task order.</p>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? JSON.stringify(run.result) : ''}</output>
  </>;
  if (id === 'rule-arrival-order' || id === 'rule-weight') return <p>{beat?.narration}</p>;
  if (edgeScenes[id]) return <>
    <p>{edgeScenes[id].narration}</p>
    <ExampleRun example={edgeExamples[edgeScenes[id].example]} />
  </>;
  if (id.startsWith('intuition-') || id.startsWith('alt-') || id === 'chosen-strategy') return <p>{beat?.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
