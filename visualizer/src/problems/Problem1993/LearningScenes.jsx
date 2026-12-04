// Scenes for the guided story. Edge scenes show their authored example; implementation scenes show the trace state.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_SCENES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function OwnerList({ owner }) {
  const locked = owner.map((o, node) => (o === null ? null : { node, o })).filter(Boolean);
  return <ul aria-label="Lock owners" style={{ listStyle: 'none', padding: 0, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {locked.length ? locked.map(({ node, o }) => <li key={node} style={chip}>node {node} · user {o}</li>) : <em>no node is locked</em>}
  </ul>;
}

// Trace beat for the implementation scenes: the state after this step.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <OwnerList owner={step.snapshot.owner} />
  </div>;
}

// Edge scenes: the authored input and the answers it produces.
function ExampleOutcome({ example }) {
  const { result } = buildTrace(edgeExamples[example]);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <code style={chip}>{JSON.stringify(edgeExamples[example].operations)}</code>
    <output aria-label="Answers for this example">{`Answers: ${result.map(r => (r ? 'true' : 'false')).join(', ')}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step) return <StepState step={beat.step} />;
  const edge = EDGE_SCENES[scene.id];
  return <>
    <p>{beat?.narration ?? scene.title}</p>
    {edge && <ExampleOutcome example={edge.example} />}
    {scene.id === 'expected-answer' && run && <output aria-label="Expected answer">{`Answers: ${run.result.map(r => (r ? 'true' : 'false')).join(', ')}`}</output>}
  </>;
}
