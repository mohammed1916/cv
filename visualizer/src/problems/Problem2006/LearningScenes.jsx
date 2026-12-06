// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Example({ example }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Example values" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {example.nums.map((v, i) => <span key={i} style={chip}>{v}</span>)}
      <span style={chip}>k = {example.k}</span>
    </div>
    <output aria-label="Answer for this example">{`Pairs: ${example.answer}`}</output>
  </div>;
}

const cell = (on, extra = {}) => ({
  minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: on ? 700 : 400,
  background: on ? 'var(--primary)' : 'var(--surface)', color: on ? 'var(--on-primary, #fff)' : 'var(--text)', ...extra,
});

// The input row. The current index is bold, and its two partner values (value minus k, value plus k) get a dashed outline.
function ArrayRow({ nums, index, k }) {
  const current = index >= 0 ? nums[index] : undefined;
  return <div aria-label="Input values" style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
      {nums.map((v, i) => {
        const partner = current !== undefined && i < index && (v === current - k || v === current + k);
        return <span key={i} style={cell(i === index, partner ? { outline: '2px dashed var(--primary)', outlineOffset: 2 } : {})}>{v}</span>;
      })}
    </div>
    <small>{current === undefined ? 'no index read yet' : `reading index ${index}, value ${current}`}</small>
  </div>;
}

// The count map drawn as bars: one bar per distinct value seen so far, height proportional to its count.
function CountBars({ counts, current, k }) {
  if (!counts.length) return <em>no values counted</em>;
  const max = Math.max(...counts.map(([, c]) => c));
  return <div aria-label="Counts so far" style={{ display: 'flex', gap: 8, alignItems: 'flex-end', justifyContent: 'center', minHeight: 70 }}>
    {counts.map(([v, c]) => {
      const partner = current !== undefined && (v === current - k || v === current + k);
      return <div key={v} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
        <small>×{c}</small>
        <div style={{ width: 22, height: Math.round(10 + 40 * c / max), borderRadius: 4, background: partner ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)' }} />
        <small style={{ fontFamily: 'monospace' }}>{v}</small>
      </div>;
    })}
  </div>;
}

// Implementation beat: the state after this trace frame.
function StepState({ step }) {
  const { nums = [], counts = [], pairs, gained, index = -1, k } = step.snapshot ?? {};
  const current = index >= 0 ? nums[index] : undefined;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {nums.length > 0 && <ArrayRow nums={nums} index={index} k={k} />}
    {current !== undefined && <small>partners to look up: {current - k} and {current + k}</small>}
    <CountBars counts={counts} current={current} k={k} />
    <small>new pairs: {gained ?? 0} · total: {pairs ?? 0}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.example) return <Example example={beat.example} />;
  if (id === 'input-output' && run) return <Example example={{ nums: run.input.nums, k: run.input.k, answer: run.result }} />;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : 'Answer: see the input'}</output>;
  if (id === 'edge-empty-input') return <p role="note">The input check needs at least one value, so an empty array never reaches the trace.</p>;
  return null;
}
