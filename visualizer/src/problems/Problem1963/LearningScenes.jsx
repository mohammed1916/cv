// Scenes for the guided story. Text scenes show their narration; trace scenes show the scan state after one operation.
import { buildTrace } from './algorithm.js';
import { exampleFor, getLearningSteps, edgeExamples } from './learningSteps.js';
export { getLearningSteps };

const cell = (ch, status) => ({
  width: 30, height: 36, display: 'grid', placeItems: 'center', fontFamily: 'monospace', fontSize: '1.1rem',
  borderRadius: 6, border: '1px solid var(--border)',
  background: status === 'unmatched' ? 'color-mix(in srgb, var(--danger, #dc2626) 18%, var(--surface2))'
    : status === 'matched' ? 'color-mix(in srgb, var(--success, #16a34a) 18%, var(--surface2))'
      : status === 'open' ? 'color-mix(in srgb, var(--primary) 12%, var(--surface2))' : 'var(--surface2)',
});

// A bracket strip with an optional per-character status, drawn from the trace.
function Strip({ s, status = [], active = -1 }) {
  return <div aria-label="Bracket string" style={{ display: 'flex', gap: 4, justifyContent: 'center', flexWrap: 'wrap' }}>
    {[...s].map((ch, i) => <span key={i} style={{ ...cell(ch, status[i]), outline: i === active ? '2px solid var(--primary)' : 'none' }}>{ch}</span>)}
  </div>;
}

// Counter tokens: one square per waiting [ (primary) and one per unmatched ] (danger), so the counts are visible.
function Counters({ open, unmatched }) {
  const token = (color, key) => ({ key, width: 14, height: 14, borderRadius: 3, background: color, display: 'inline-block' });
  return <div aria-label="Counter tokens" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'center', minHeight: 14 }}>
      {Array.from({ length: open ?? 0 }, (_, k) => <span key={`o${k}`} style={token('var(--primary)', k)} />)}
    </div>
    <div style={{ display: 'flex', gap: 3, flexWrap: 'wrap', justifyContent: 'center', minHeight: 14 }}>
      {Array.from({ length: unmatched ?? 0 }, (_, k) => <span key={`u${k}`} style={token('var(--danger, #dc2626)', k)} />)}
    </div>
  </div>;
}

// Running balance profile: +1 for [, -1 for ]. Bars below zero mark the dips that create unmatched ].
function BalanceProfile({ s, upTo = -1 }) {
  let balance = 0;
  const levels = [...s].map(ch => (balance += ch === '[' ? 1 : -1));
  const max = Math.max(1, ...levels.map(Math.abs));
  const unit = 10;
  return <div aria-label="Running balance" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, height: unit * 2 * max + 20 }}>
    {levels.map((level, i) => {
      const h = Math.abs(level) * unit;
      const shown = i <= upTo;
      return <div key={i} style={{ width: 16, height: 2 * max * unit + 4, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div style={{
          height: h, marginTop: level >= 0 ? max * unit - h : max * unit, width: '100%', borderRadius: 2,
          background: !shown ? 'var(--surface2)' : level < 0 ? 'var(--danger, #dc2626)' : 'var(--primary)',
          opacity: shown ? 1 : 0.5, outline: i === upTo ? '2px solid var(--text, #111)' : 'none',
        }} />
      </div>;
    })}
  </div>;
}

// Example strip for an edge or rule scene, with the answer the trace computes for it.
function ExampleStrip({ s }) {
  const { result, frames } = buildTrace({ s });
  const last = frames.at(-2);
  const status = last?.status ?? [];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Strip s={s} status={status} />
    <BalanceProfile s={s} upTo={s.length - 1} />
    <Counters open={last?.open ?? 0} unmatched={last?.unmatched ?? 0} />
    <output aria-label="Answer for this example">{`Answer: ${result} swap${result === 1 ? '' : 's'}`}</output>
  </div>;
}

// Trace beat: the state after one scan operation or the final result.
function StepState({ step, s }) {
  const status = step.status ?? [];
  const scanned = typeof step.i === 'number' && step.i >= 0;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {scanned && <Strip s={s} status={status} active={step.i} />}
    {scanned && <BalanceProfile s={s} upTo={step.i} />}
    <Counters open={step.open} unmatched={step.unmatched} />
    <output aria-label="Open and unmatched">{`Open: ${step.open} · unmatched ]: ${step.unmatched}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step) return <>
    <p>{beat.narration}</p>
    <StepState step={beat.step} s={run.input.s} />
  </>;
  const example = exampleFor(scene.id);
  const sentences = beat?.narration ? beat.narration.split(/(?<=\.)\s+/) : [];
  return <>
    {sentences.map((sentence, i) => <p key={i}>{sentence}</p>)}
    {example && <ExampleStrip s={example} />}
    {scene.id === 'pairing-swaps' && run && <PairGroups count={run.frames.at(-1).unmatched} />}
  </>;
}

// Groups the unmatched closers two at a time, one group per swap (an odd leftover is its own swap).
function PairGroups({ count }) {
  const groups = Math.ceil(count / 2);
  return <div aria-label="Swap groups" style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
    {Array.from({ length: groups }, (_, g) => <span key={g} style={{ padding: '2px 6px', borderRadius: 6, border: '1px solid var(--border)' }}>
      {`swap ${g + 1}: ${Math.min(2, count - 2 * g)} closer${Math.min(2, count - 2 * g) === 1 ? '' : 's'}`}
    </span>)}
  </div>;
}
