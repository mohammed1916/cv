// Scenes for the guided story. Edge-case scenes show an authored example and the solver's answer; implementation scenes show the trace state.
import { edgeExamples, answerFor } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function ExampleTable({ example }) {
  const rows = answerFor(example.input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example exam rows">
      {example.input.exam.map(([score, count]) => <span key={score} style={chip}>score {score} · {count} students</span>)}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example schools">
      {example.input.schools.map(([id, cap]) => <span key={id} style={chip}>school {id} · capacity {cap}</span>)}
    </div>
    <output aria-label="Answer for this example">{rows.map(([id, score]) => `school ${id} → ${score}`).join(', ')}</output>
  </div>;
}

// Implementation beat: the trace state after this phase's operation.
function StepState({ step }) {
  const { pairs = [], groups = [], result = [] } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Joined pairs">
      {pairs.length ? pairs.map(([id, score], i) => <span key={i} style={chip}>school {id} ↔ score {score}</span>) : <em>no pairs yet</em>}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Grouped minimum">
      {groups.length ? groups.map(([id, score]) => <span key={id} style={chip}>school {id} → {score}</span>) : <em>not grouped yet</em>}
    </div>
    {result.length > 0 && <small>{`Result rows: ${result.length}`}</small>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with schools as [school_id, capacity] and exam rows as [score, student_count]. Output: one [school_id, cutoff score] row per school, with -1 when no score fits.</p>
    {run && <ExampleTable example={{ input: run.input }} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer rows are:</p>
    {run && <output aria-label="Expected answer">{run.result.map(([s, v]) => `school ${s} → ${v}`).join(', ')}</output>}
  </>;
  if (edgeExamples[edgeKey(id)]) return <>
    <p>{beat?.narration}</p>
    <ExampleTable example={edgeExamples[edgeKey(id)]} />
  </>;
  if (id === 'edge-duplicate-score') return <p role="note">{beat?.narration}</p>;
  if (id === 'edge-empty') return <p role="note">{beat?.narration}</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration}</p>;
}

const EDGE_SCENES = {
  'edge-boundary': 'boundary', 'edge-ties': 'ties', 'edge-no-fit': 'noFit',
  'edge-zero-capacity': 'zeroCapacity', 'edge-all-fit': 'allFit', 'edge-single-row': 'singleRow',
};
function edgeKey(id) { return EDGE_SCENES[id]; }
