// Scenes for the guided story. Edge scenes show their fixed example; implementation scenes show the trace frames.
import { edgeExamples, summarize, getLearningSteps, edgeLabels } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = highlight => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: '1px solid var(--border)',
  background: highlight ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// Degree of each city, with the chosen pair highlighted.
function Degrees({ degree, pair }) {
  return <div aria-label="City degrees" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
    {degree.map((d, city) => <span key={city} style={chip(pair?.includes(city))}>city {city}: degree {d}</span>)}
  </div>;
}

function EdgeView({ sceneId }) {
  const input = edgeExamples[sceneId];
  const { degree, pair, best, shared } = summarize(input);
  return <div style={{ display: 'grid', gap: 8 }}>
    <p><strong>{edgeLabels[sceneId]}</strong>: {input.n} cities, roads {input.roads.map(([a, b]) => `${a}-${b}`).join(', ') || 'none'}.</p>
    <Degrees degree={degree} pair={pair} />
    <p role="status">Best pair {pair[0]} and {pair[1]}: rank {best}{shared ? ' (shared road subtracted)' : ''}.</p>
  </div>;
}

export default function LearningScenes({ scene, run }) {
  if (edgeExamples[scene.id]) return <EdgeView sceneId={scene.id} />;
  if (scene.id === 'problem-input-output' && run) {
    return <div style={{ display: 'grid', gap: 8 }}>
      <p>Input: {run.input.n} cities and {run.input.roads.length} roads.</p>
      <p>Output: the best rank, here {run.result}.</p>
    </div>;
  }
  if (scene.id.startsWith('impl-') && run) {
    const phase = { 'impl-start': 'start', 'impl-count': 'count', 'impl-pair': 'pair', 'impl-direct': 'direct', 'impl-best': 'best', 'impl-done': 'done' }[scene.id];
    const frames = run.frames.filter(f => f.phase === phase);
    const frame = frames.at(-1);
    if (!frame) return <p>No pair in this input shares a road, so this step does not run.</p>;
    return <div style={{ display: 'grid', gap: 8 }}>
      <Degrees degree={frame.snapshot.degree} pair={frame.snapshot.pair} />
      <p role="status">{frame.message}</p>
    </div>;
  }
  return <p>{getLearningSteps({ scene, run })[0]?.narration}</p>;
}
