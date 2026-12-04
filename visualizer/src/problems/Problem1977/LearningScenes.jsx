// Scenes for the guided story. Implementation scenes show the table state for the current trace frame.
import { edgeExamples, solve } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const cell = { width: 36, height: 28, textAlign: 'center', border: '1px solid var(--border)', fontFamily: 'monospace' };

// The DP table after this frame. Rows are start positions, columns are the last number's length.
function FillTable({ step, num }) {
  const n = num.length;
  const { table, start, len } = step;
  if (!table) return null;
  return <table aria-label="Ways table for this step" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <thead><tr><th>start \ length</th>{Array.from({ length: n }, (_, k) => <th key={k}>{k + 1}</th>)}</tr></thead>
    <tbody>{Array.from({ length: n }, (_, i) => <tr key={i}><th>{i}</th>{Array.from({ length: n }, (_, k) => {
      const l = k + 1;
      const current = start === i && len === l;
      const v = i + l <= n && table[i] ? table[i][l] : 0;
      return <td key={k} style={{ ...cell, outline: current ? '2px solid var(--primary)' : 'none', background: v ? 'var(--surface2)' : 'transparent' }}>{i + l <= n && v ? v : ''}</td>;
    })}</tr>)}</tbody>
  </table>;
}

// Edge-case scenes show their authored input and its answer.
function ExampleCard({ scene }) {
  const key = Object.keys(edgeExamples).find(k => scene.id === `edge-${k.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)}`);
  if (!key) return null;
  const num = edgeExamples[key];
  return <output aria-label="Example input and answer">{`Input ${num} → ${solve(num)}`}</output>;
}

export default function LearningScenes({ scene, beat, run }) {
  const step = beat?.step;
  const num = run?.input?.num ?? '';
  return <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
    <p>{beat?.narration}</p>
    {step?.table && num && <FillTable step={step} num={num} />}
    {step?.message && <small>{step.message}</small>}
    {scene.id.startsWith('edge-') && <ExampleCard scene={scene} />}
  </div>;
}
