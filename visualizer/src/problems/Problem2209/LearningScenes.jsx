// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = (white, active = false) => ({
  fontFamily: 'monospace', minWidth: 28, textAlign: 'center', padding: '3px 6px', borderRadius: 6,
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: white ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  color: 'var(--text)',
});

// The floor as tiles: white tiles are shaded, and the current tile can be marked.
function FloorStrip({ floor, current = -1 }) {
  return <div role="img" aria-label={`Floor ${floor}`} style={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
    {floor.split('').map((tile, index) => <span key={index} style={chip(tile === '1', index === current)}>{tile}</span>)}
  </div>;
}

function EdgeCard({ example }) {
  const result = buildTrace(example).result;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <FloorStrip floor={example.floor} />
    <small>{`${example.numCarpets} carpet(s) of length ${example.carpetLen}`}</small>
    <output aria-label="Edge case answer">{`Visible white tiles: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the table row for the current tile and the operation that just ran.
function StepState({ step }) {
  const { floor, numCarpets } = step;
  const row = step.dp[step.i] ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <FloorStrip floor={floor} current={step.i - 1} />
    <div aria-label="Table row for this tile" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
      {row.map((value, carpets) => <span key={carpets} style={chip(false, carpets === step.c)}>{`${carpets} carpet${carpets === 1 ? '' : 's'}: ${value}`}</span>)}
    </div>
    <small>{`Carpets allowed: ${numCarpets}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') {
    const whites = run.input.floor.split('').filter(tile => tile === '1').length;
    return <>
      <p>Input: a floor of 0 and 1 tiles, the number of carpets, and the carpet length. Output: the fewest white tiles still visible.</p>
      <FloorStrip floor={run.input.floor} />
      <small>{`${whites} white tile(s), ${run.input.numCarpets} carpet(s) of length ${run.input.carpetLen}.`}</small>
    </>;
  }
  if (id === 'expected-answer') return <>
    <p>For the current floor, the answer is:</p>
    <output aria-label="Expected answer">{`Visible white tiles: ${run.result}`}</output>
  </>;
  if (id === 'coverage-rule') return <>
    <p>White tiles are the ones that count. Carpets hide tiles, and they may overlap.</p>
    <FloorStrip floor={run.input.floor} />
  </>;
  if (id === 'edge-all-black') return <EdgeCard example={edgeExamples.allBlack} />;
  if (id === 'edge-full-carpet') return <EdgeCard example={edgeExamples.fullCarpet} />;
  if (id === 'edge-no-carpets') return <EdgeCard example={edgeExamples.noCarpets} />;
  if (id === 'edge-single-white') return <EdgeCard example={edgeExamples.singleWhite} />;
  if (id === 'edge-overlap') return <EdgeCard example={edgeExamples.overlap} />;
  if (id === 'edge-spare-carpets') return <EdgeCard example={edgeExamples.spareCarpets} />;
  if (id === 'edge-long-carpet') return <p role="note">A carpet longer than the floor is rejected by the input check.</p>;
  if (id === 'edge-empty-floor') return <p role="note">An empty floor is rejected by the input check.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
