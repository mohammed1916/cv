// Scenes for the guided story. Implementation scenes draw from the trace frame; the rest use authored examples.
import { edgeExamples, edgeSceneExample, rootOf, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The descriptions of one example, with the root it builds.
function Links({ rows }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {rows.map(([parent, child, isLeft]) => <span key={child} style={chip}>{parent} → {child} ({isLeft ? 'left' : 'right'})</span>)}
    </div>
    <output aria-label="Root for this example">{`Root: ${rootOf(rows)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the links attached so far after this operation.
function StepState({ step }) {
  const links = [
    ...[...(step.left ?? new Map())].map(([parent, child]) => ({ parent, child, side: 'left' })),
    ...[...(step.right ?? new Map())].map(([parent, child]) => ({ parent, child, side: 'right' })),
  ];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Links attached so far">
      {links.length ? links.map(link => <span key={`${link.parent}-${link.side}`} style={chip}>{link.parent} → {link.child} ({link.side})</span>) : <em>no links yet</em>}
    </div>
    {step.root !== undefined && step.root !== null && <output aria-label="Root">{`Root: ${step.root}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  const narration = getLearningSteps({ scene, run })[0]?.narration ?? scene.title;
  if (id === 'expected-answer') return <>
    <p>{narration}</p>
    {run && <output aria-label="Expected answer">{`Root: ${run.result.root}`}</output>}
  </>;
  if (id === 'edge-empty') return <p role="note">{narration}</p>;
  const example = edgeSceneExample[id];
  return <>
    <p>{narration}</p>
    <Links rows={example ? edgeExamples[example] : edgeExamples.mixed} />
  </>;
}
