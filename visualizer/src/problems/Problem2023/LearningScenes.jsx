// Scenes for the guided story. Requirement scenes show authored examples; implementation scenes draw from the trace beat.
import { edgeExamples, orderedPairs } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

const EDGE_EXAMPLE = {
  'edge-equal-halves': edgeExamples.selfPair,
  'edge-repeated-strings': edgeExamples.selfPair,
  'edge-no-pair': edgeExamples.noPair,
  'edge-order': edgeExamples.order,
  'edge-whole-piece': edgeExamples.wholePiece,
  'edge-leading-zeros': edgeExamples.leadingZeros,
  'edge-split-two': edgeExamples.splitTwo,
};

// The strings by index, then every ordered pair of distinct indices with its join and verdict.
function PairTable({ nums, target }) {
  const pairs = orderedPairs({ nums, target });
  const matches = pairs.filter(pair => pair.match).length;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((text, k) => <span key={k} style={chip}>[{k}] {text}</span>)}
    </div>
    <small>target {target}</small>
    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4, margin: 0 }}>
      {pairs.map(pair => <li key={`${pair.i}-${pair.j}`} style={{ fontFamily: 'monospace', color: pair.match ? 'var(--text)' : 'var(--text-dim)' }}>
        ({pair.i}, {pair.j}) {pair.joined}{pair.match ? ' → matches' : ''}
      </li>)}
    </ul>
    <output aria-label="Matching pairs">{`${matches} matching ordered pair(s)`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { nums, target, i, j, joined, count } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {i >= 0 && <small>pair ({i}, {j}) joins to {joined}</small>}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Strings by index">
      {nums.map((text, k) => <span key={k} style={{ ...chip, borderWidth: k === i || k === j ? 2 : 1, borderColor: k === i || k === j ? 'var(--primary)' : 'var(--border)' }}>[{k}] {text}</span>)}
    </div>
    <output aria-label="Count so far">{`Matching pairs so far: ${count} (target ${target})`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: nums and target, given as JSON. Output: one count of matching ordered pairs.</p>
    {run && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {run.input.nums.map((text, k) => <span key={k} style={chip}>[{k}] {text}</span>)}
      <span style={chip}>target {run.input.target}</span>
    </div>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'pair-rule' && run) return <PairTable nums={run.input.nums} target={run.input.target} />;
  if (EDGE_EXAMPLE[id]) return <PairTable nums={EDGE_EXAMPLE[id].nums} target={EDGE_EXAMPLE[id].target} />;
  if (id === 'edge-single-character') return <p role="note">Input rule: the target needs at least two characters, so no pair example is drawn.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration ?? scene.title}</p>;
}
