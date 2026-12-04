// Scenes for the guided story. Trace scenes read the same run the walkthrough uses.
import { buildTrace } from './algorithm';
import { edgeExampleFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Values({ values, highlight = [] }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
    {values.map((v, i) => <span key={i} style={{ ...chip, fontWeight: highlight.includes(i) ? 700 : 400 }}>{v}</span>)}
  </div>;
}

export default function LearningScenes({ scene, run, beat }) {
  const edge = edgeExampleFor(scene.id);
  if (edge) {
    const result = buildTrace({ values: edge.values, k: edge.k }).result;
    return <>
      <Values values={edge.values} />
      <p>k = {edge.k}. Answer: [{result.join(', ')}].</p>
    </>;
  }
  if (beat?.step) {
    const { snapshot, message } = beat.step;
    return <>
      <Values values={run.input.values} highlight={snapshot.index === null || snapshot.index === undefined ? [] : [snapshot.index]} />
      <p role="status">{message}</p>
      <p aria-label="Stack">Stack ({snapshot.stack.length} of {run.input.k}): [{snapshot.stack.join(', ')}]</p>
    </>;
  }
  return <>
    <Values values={run.input.values} />
    <p>k = {run.input.k}.</p>
  </>;
}
