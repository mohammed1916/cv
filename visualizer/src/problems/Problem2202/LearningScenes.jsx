// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes draw from the trace beat.
import { edgeExamples, edgeScenes, edgeResult } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cell = { fontFamily: 'monospace', padding: '4px 10px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const current = { ...cell, border: '2px solid var(--text)', background: 'color-mix(in srgb, var(--primary) 28%, transparent)' };

// The pile drawn top first. The candidate being considered is highlighted.
function PileStrip({ nums, k, candidate }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>moves: {k}</small>
    <div aria-label={`Pile ${nums.join(', ')}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {nums.map((value, index) => <span key={index} style={index === candidate ? current : cell}>
        {index === 0 ? 'top ' : ''}{value}
      </span>)}
    </div>
  </div>;
}

// Shown for an edge case: its authored pile and the answer that the trace computes for it.
function EdgeExample({ name }) {
  const example = edgeExamples[name];
  const result = edgeResult(name);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <PileStrip nums={example.nums} k={example.k} />
    <output aria-label="Answer for this example">{`Best top value: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, nums, k }) {
  const candidate = step.candidate ?? (step.phase === 'done' ? undefined : step.index);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <PileStrip nums={nums} k={k} candidate={candidate >= 0 ? candidate : undefined} />
    {step.ans !== undefined && <small>best so far {step.ans}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a pile of 1 to 10 digits from 0 to 9, plus k moves from 0 to 12, given as JSON. Output: the best value that can end on top.</p>
    <PileStrip nums={run.input.nums} k={run.input.k} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current pile and moves, the answer is:</p>
    <output aria-label="Expected answer">{`${run.result}`}</output>
  </>;
  if (id === 'rule-moves') return <>
    <p>Each move removes the top, or restores the last removed value on top. Exactly k moves are made.</p>
    <PileStrip nums={run.input.nums} k={run.input.k} />
  </>;
  if (id === 'intuition-restore' || id === 'intuition-exposed' || id === 'alt-case-analysis' || id === 'selected-formula') return <>
    <p>{id === 'intuition-exposed' ? 'With all k moves as removals, index k becomes the top.' : 'The candidates are the first k-1 values, plus index k when it exists.'}</p>
    <PileStrip nums={run.input.nums} k={run.input.k} />
  </>;
  if (id === 'intuition-singleton') return <>
    <p>One value alternates between present and empty on each move.</p>
    <EdgeExample name="singleOdd" />
  </>;
  if (id === 'alt-simulate' || id === 'alt-track-states') return <p>This approach is compared by its work, not by a single trace. The chosen approach is the formula above.</p>;
  if (id === 'edge-empty') return <p role="note">An empty pile is rejected by the input check. The answer needs at least one value.</p>;
  if (edgeScenes[id]) return <EdgeExample name={edgeScenes[id]} />;
  if (beat?.step) return <StepState step={beat.step} nums={run.input.nums} k={run.input.k} />;
  if (id.startsWith('impl-')) return <p role="status">This phase does not run for the current input.</p>;
  return null;
}
