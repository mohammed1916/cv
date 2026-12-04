// Scenes for the guided story. Each requirement scene shows its own authored example; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Digits of a string, with an optional window [l, r] highlighted.
function DigitRow({ s, l = -1, r = -1 }) {
  return <div style={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap' }} aria-label={`Digits ${s}`}>
    {s.split('').map((c, i) => <span key={i} style={{ ...chip, background: i >= l && i <= r && l >= 0 ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : chip.background }}>
      <small>{i}</small> {c}
    </span>)}
  </div>;
}

// The answer for a short example, computed by the same trace the visual uses.
function ExampleAnswer({ s }) {
  const { result } = buildTrace({ s });
  return <output aria-label="Example answer">{`"${s}" → ${result} distinct qualifying substrings`}</output>;
}

function StepState({ step }) {
  const { s, l, r, counts, sub, ok, fresh } = step;
  const rows = counts ? counts.map((count, digit) => ({ digit, count })).filter(row => row.count > 0) : [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <DigitRow s={s} l={l} r={r} />
    {sub !== undefined && <p style={{ margin: 0 }}>Window <code>{sub}</code>: {ok ? 'qualifies' : 'does not qualify'}{fresh ? ', new to the set' : ''}</p>}
    {rows.length > 0 && <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }} aria-label="Digit counts in the window">
      {rows.map(row => <span key={row.digit} style={chip}>{row.digit} × {row.count}</span>)}
    </div>}
    <small>{`${step.seen.length} distinct qualifying substrings so far`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output') return <>
    <p>Input: a digit string of length 1 to 12. Output: one integer.</p>
    {run && <DigitRow s={run.input.s} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer">{run ? run.result : ''}</output>
  </>;
  if (id === 'qualify-rule') return <>
    <p>Example: a window qualifies when its nonzero digit counts are equal.</p>
    <DigitRow s={edgeExamples.duplicate} />
    <ExampleAnswer s={edgeExamples.duplicate} />
  </>;
  if (id === 'edge-single-digit') return <>
    <DigitRow s={edgeExamples.single} />
    <ExampleAnswer s={edgeExamples.single} />
  </>;
  if (id === 'edge-zero-digit') return <>
    <DigitRow s={edgeExamples.zeros} />
    <ExampleAnswer s={edgeExamples.zeros} />
  </>;
  if (id === 'edge-repeated-digit') return <>
    <DigitRow s={edgeExamples.repeated} />
    <ExampleAnswer s={edgeExamples.repeated} />
  </>;
  if (id === 'edge-all-distinct') return <>
    <DigitRow s={edgeExamples.distinct} />
    <ExampleAnswer s={edgeExamples.distinct} />
  </>;
  if (id === 'edge-duplicate-text') return <>
    <DigitRow s={edgeExamples.duplicate} />
    <ExampleAnswer s={edgeExamples.duplicate} />
  </>;
  if (id === 'edge-unequal-counts') return <>
    <DigitRow s={edgeExamples.unequal} l={0} r={2} />
    <ExampleAnswer s={edgeExamples.unequal} />
  </>;
  if (id === 'edge-max-length') return <p role="note">The visualizer caps the string at 12 digits, which gives 78 windows.</p>;
  if (id === 'edge-empty-input') return <p role="note">An empty string is rejected before any step runs.</p>;
  if (['prefix-difference', 'window-check', 'dedupe-set', 'direct-count', 'prefix-windows', 'suffix-trie'].includes(id)) return <>
    <DigitRow s={edgeExamples.duplicate} l={0} r={1} />
    <ExampleAnswer s={edgeExamples.duplicate} />
  </>;
  if (id === 'chosen-strategy') return <p>The chosen method uses a prefix table for digit counts and a set for distinct text.</p>;
  return null;
}

