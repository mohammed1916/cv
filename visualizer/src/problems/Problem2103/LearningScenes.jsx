// Scenes for the guided story. Requirement scenes show an authored input; implementation scenes show the trace state.
import { edgeExamples, EDGE_EXAMPLE, rodSets } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Ten rods with their colour sets, and the number of full rods.
function RodRow({ rings }) {
  const rods = rodSets(rings);
  const full = rods.filter(colours => colours.length === 3).length;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {rods.map((colours, rod) => <span key={rod} style={chip} data-rod={rod}>rod {rod}: {colours || '·'}</span>)}
    </div>
    <output aria-label="Full rods for this input">{`Full rods: ${full}`}</output>
  </div>;
}

// Implementation beat: the state after this trace frame.
function StepState({ step }) {
  const rods = step.rods ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Rods">
      {rods.map((colours, rod) => <span key={rod} style={{ ...chip, borderWidth: rod === step.current || step.full?.includes(rod) ? 2 : 1 }}>
        rod {rod}: {colours || '·'}
      </span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: colour and rod pairs such as R0G0B0, given as one string. Output: how many rods hold all three colours.</p>
    <RodRow rings={run.input.rings} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>;
  if (id === 'colour-rule') return <>
    <p>A rod counts only when it holds red, green and blue. Here is the current input's rods.</p>
    <RodRow rings={run.input.rings} />
  </>;
  if (id === 'edge-empty') return <p role="note">An empty string has no ring, so the input check rejects it before any step runs.</p>;
  if (EDGE_EXAMPLE[id]) {
    const rings = edgeExamples[EDGE_EXAMPLE[id]];
    return <>
      <p>Example input: <code>{rings}</code></p>
      <RodRow rings={rings} />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration ?? ''}</p>;
}
