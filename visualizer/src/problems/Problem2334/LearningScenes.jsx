// Scenes for the guided story. Edge-case scenes show an authored example; implementation scenes draw from the trace beat.
import { edgeExamples, edgeExampleKey, qualifyingLengths, sceneText, edgeText } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function ExampleRow({ example }) {
  const lengths = qualifyingLengths(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {example.nums.map((value, index) => <span key={index} style={chip}>{value}</span>)}
    </div>
    <small>threshold {example.threshold}</small>
    <output aria-label="Answer for this example">{lengths.length ? `Qualifying length ${lengths[0]} → answer ${lengths[0]}` : 'No window qualifies → answer -1'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { i, l, r, found } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {i !== undefined && i !== null && i >= 0 && <small>element at index {i}{l >= 0 ? ` · span ${l}..${r}` : ''}</small>}
    {found !== null && found !== undefined && <output aria-label="Span verdict">{found ? 'Qualifies' : 'Does not qualify'}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>{sceneText['input-output']}</p>
    <ExampleRow example={{ nums: run.input.nums, threshold: run.input.threshold }} />
  </>;
  if (id === 'expected-answer') return <>
    <p>{sceneText['expected-answer']}</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'window-rule') return <>
    <p>{sceneText['window-rule']}</p>
    <ExampleRow example={edgeExamples.plateau} />
  </>;
  if (edgeExampleKey[id]) return <>
    <p>{edgeText[id]}</p>
    <ExampleRow example={edgeExamples[edgeExampleKey[id]]} />
  </>;
  if (id === 'edge-threshold-floor' || id === 'edge-empty-input') return <p role="note">{edgeText[id] ?? sceneText[id]}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{sceneText[id] ?? edgeText[id] ?? ''}</p>;
}
