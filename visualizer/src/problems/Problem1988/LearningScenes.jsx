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

// Implementation beat: schools as capacity bars, exam rows as cumulative counts, and the fits the join found.
function StepState({ step }) {
  const { schools = [], exam = [], pairs = [], groups = [], result = [], focus = null } = step.snapshot ?? {};
  const fits = (id, score) => pairs.some(([i, s]) => i === id && s === score);
  const groupOf = id => groups.find(([i]) => i === id);
  const maxCap = Math.max(1, ...schools.map(([, cap]) => cap));
  const maxCount = Math.max(1, ...exam.map(([, count]) => count));
  const cell = { padding: '4px 8px', border: '1px solid var(--border)', textAlign: 'center', fontFamily: 'monospace' };
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <table aria-label="Schools and capacity" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th style={cell}>school</th><th style={cell}>capacity</th><th style={cell}>cutoff</th></tr></thead>
      <tbody>{schools.map(([id, cap]) => {
        const g = groupOf(id);
        return <tr key={id} style={{ background: focus === id ? 'var(--surface2)' : undefined }}>
          <td style={cell}>{id}</td>
          <td style={cell}><span style={{ display: 'inline-block', height: 8, width: Math.round(60 * cap / maxCap), background: 'var(--accent, #4a90d9)', verticalAlign: 'middle' }} /> {cap}</td>
          <td style={cell}>{g ? g[1] : '—'}</td>
        </tr>;
      })}</tbody>
    </table>
    <table aria-label="Exam rows and fits" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th style={cell}>score</th><th style={cell}>students</th><th style={cell}>fits</th></tr></thead>
      <tbody>{exam.map(([score, count]) => {
        const who = schools.filter(([id]) => fits(id, score)).map(([id]) => id);
        return <tr key={score}>
          <td style={cell}>{score}</td>
          <td style={cell}><span style={{ display: 'inline-block', height: 8, width: Math.round(60 * count / maxCount), background: 'var(--text)', verticalAlign: 'middle' }} /> {count}</td>
          <td style={cell}>{who.length ? `schools ${who.join(', ')}` : 'none'}</td>
        </tr>;
      })}</tbody>
    </table>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Joined pairs">
      {pairs.length ? pairs.map(([id, score], i) => <span key={i} style={chip}>school {id} ↔ score {score}</span>) : <em>no pairs yet</em>}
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
