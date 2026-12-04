// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

// Which authored example each edge-case scene demonstrates.
const EDGE_EXAMPLE = {
  'edge-single-stone': 'singleStone',
  'edge-single-zero-stone': 'zeroStone',
  'edge-no-zero-stones': 'noZeros',
  'edge-missing-residue': 'missingResidue',
  'edge-odd-gap-two': 'imbalanceTwo',
  'edge-odd-gap-three': 'imbalanceThree',
  'edge-large-values': 'noZeros',
  'edge-repeated-residue': 'missingResidue',
};

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const residueName = ['residue 0', 'residue 1', 'residue 2'];

// Residue counts for a set of stones, with the answer taken from the same trace the visual uses.
function ResidueCounts({ stones }) {
  const count = [0, 0, 0];
  for (const v of stones) count[v % 3]++;
  const { result } = buildTrace(stones);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {stones.map((v, i) => <span key={i} style={chip}>{v} → {v % 3}</span>)}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {count.map((c, r) => <span key={r} style={chip}>{residueName[r]}: {c}</span>)}
    </div>
    <output aria-label="Answer for this example">{result ? 'Alice wins → true' : 'Alice loses → false'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the residue counts after this step.
function StepState({ step }) {
  const { count = [0, 0, 0], stones = [] } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Residue counts">
      {count.map((c, r) => <span key={r} style={chip}>{residueName[r]}: {c}</span>)}
    </div>
    <small>Stones: {stones.join(', ')}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of stone values. Output: true if Alice wins, otherwise false.</p>
    <ResidueCounts stones={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'residue-rule') return <>
    <p>Each stone is sorted by its value modulo three. The game depends only on these three counts.</p>
    <ResidueCounts stones={edgeExamples.imbalanceThree} />
  </>;
  if (EDGE_EXAMPLE[id]) return <>
    <p>Example for this edge case:</p>
    <ResidueCounts stones={edgeExamples[EDGE_EXAMPLE[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
