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

// Digit strip: the last number (start..start+len-1) is shaded. The equal-length predecessor window is
// outlined when it exists, so the comparison in the code line is visible on the digits themselves.
function DigitStrip({ step, num }) {
  const { start, len } = step;
  if (start < 0 || len <= 0) return null;
  const p = start - len;
  const hasPrev = p >= 0 && start > 0;
  const inLast = i => i >= start && i < start + len;
  const inPrev = i => hasPrev && i >= p && i < p + len;
  return <figure aria-label="Digits for this step" style={{ margin: 0, textAlign: 'center' }}>
    <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
      {Array.from(num, (ch, i) => <span key={i} style={{
        width: 28, height: 28, lineHeight: '28px', fontFamily: 'monospace', borderRadius: 4,
        border: inLast(i) ? '2px solid var(--primary)' : inPrev(i) ? '2px dashed var(--muted, #888)' : '1px solid var(--border)',
        background: inLast(i) ? 'var(--surface2)' : 'transparent',
      }}>{ch}</span>)}
    </div>
    <figcaption>
      {hasPrev
        ? `Last number ${num.slice(start, start + len)} (solid) is compared with the equal-length predecessor ${num.slice(p, p + len)} (dashed).`
        : `Last number ${num.slice(start, start + len)} (solid). It has no equal-length predecessor here, so only the shorter-length prefix sum applies.`}
    </figcaption>
  </figure>;
}

export default function LearningScenes({ scene, beat, run }) {
  const step = beat?.step;
  const num = run?.input?.num ?? '';
  return <div style={{ display: 'grid', gap: 12, justifyItems: 'center' }}>
    <p>{beat?.narration}</p>
    {step && num && step.phase === 'fill' && <DigitStrip step={step} num={num} />}
    {step?.table && num && <FillTable step={step} num={num} />}
    {step?.message && <small>{step.message}</small>}
    {scene.id.startsWith('edge-') && <ExampleCard scene={scene} />}
  </div>;
}
