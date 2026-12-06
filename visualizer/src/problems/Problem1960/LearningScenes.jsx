// Scenes for the guided story. Every picture is drawn from the same run and frame the walkthrough uses.
import { Fragment } from 'react';
import { edgeExamples, edgeAnswers } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const EDGE_KEY = {
  'edge-nested': 'nested', 'edge-even': 'even', 'edge-pair': 'pair', 'edge-overlap': 'repeated',
  'edge-endpoint': 'endpoint', 'edge-touching': 'touching', 'edge-mismatch': 'even', 'edge-minimum': 'pair',
};

// The string as a row of cells with its indices underneath. Optional rows show per-index values.
// lo..hi is the live window of the palindrome being grown, at is the centre, split draws a divider after that index.
function Board({ text, lo = -1, hi = -1, at = -1, split = -1, rows = [] }) {
  const letters = [...text];
  const cols = `max-content repeat(${letters.length}, 30px)`;
  return <div aria-label="Walk board" style={{ display: 'grid', gridTemplateColumns: cols, gap: 3, alignItems: 'center', margin: '8px 0', overflowX: 'auto' }}>
    <small>letter</small>
    {letters.map((ch, i) => {
      const inWindow = lo >= 0 && i >= lo && i <= hi;
      const hot = i === at;
      return <span key={`c${i}`} aria-label={hot ? `centre ${ch}` : undefined} style={{
        textAlign: 'center', fontFamily: 'monospace', padding: '4px 0', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
        borderRight: i === split ? '3px solid var(--primary)' : undefined,
        background: hot ? 'var(--primary)' : inWindow ? 'var(--surface2)' : 'var(--surface)',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>{ch}</span>;
    })}
    <small>index</small>
    {letters.map((_, i) => <small key={`i${i}`} style={{ textAlign: 'center' }}>{i}</small>)}
    {rows.map(row => <Fragment key={row.label}>
      <small>{row.label}</small>
      {letters.map((_, i) => <span key={i} style={{
        textAlign: 'center', fontFamily: 'monospace', opacity: row.values?.[i] ? 1 : 0.35,
        borderRight: i === split ? '3px solid var(--primary)' : undefined,
      }}>{row.values?.[i] ?? 0}</span>)}
    </Fragment>)}
  </div>;
}

function Pointers({ l, r, centre }) {
  return <small aria-label="Pointers">centre {centre} · l={l} · r={r}</small>;
}

// Expand frame: the window s[l..r] is a palindrome, recorded at its end r and its start l.
function ExpandView({ step, text }) {
  return <div style={{ display: 'grid', gap: 6 }}>
    <p><strong>{step.message}</strong></p>
    <Board text={text} lo={step.l} hi={step.r} at={step.centre}
      rows={[{ label: 'end best', values: step.endBest }, { label: 'start best', values: step.startBest }]} />
    <Pointers l={step.l} r={step.r} centre={step.centre} />
    <small>Recorded at end index {step.r} and start index {step.l}.</small>
  </div>;
}

// Combine and done frames: prefix maxima pre[i] (best ending at or before i) and suffix maxima suf[i] (best starting at or after i).
function CombineView({ step, text, showSplit = true }) {
  const hasSplit = showSplit && step.split !== null && step.split !== undefined;
  return <div style={{ display: 'grid', gap: 6 }}>
    <p><strong>{step.message}</strong></p>
    <Board text={text} split={hasSplit ? step.split : -1}
      rows={[{ label: 'prefix pre', values: step.pre }, { label: 'suffix suf', values: step.suf }]} />
    {hasSplit && <small>left pre[{step.split}] = {step.pre[step.split]} · right suf[{step.split + 1}] = {step.suf[step.split + 1]} · product {step.product}</small>}
    {step.ans !== undefined && <output aria-label="Best so far">Best so far: {step.ans}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const key = EDGE_KEY[id];
  const text = run?.input?.s ?? '';
  const frames = run?.frames ?? [];
  const last = frames[frames.length - 1];

  if (id === 'input-output') return <>
    <p>Input: a string of 2 to 14 lowercase letters. Output: one number, the best product.</p>
    <Board text={text} />
  </>;

  if (id === 'expected-answer') return <>
    <Board text={text} />
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;

  if (key) return <>
    <Board text={edgeExamples[key]} />
    <output aria-label="Answer for this example">{`Answer: ${edgeAnswers[key]}`}</output>
  </>;

  if (beat?.step) {
    const step = beat.step;
    if (step.phase === 'expand') return <ExpandView step={step} text={text} />;
    if (step.phase === 'combine') return <CombineView step={step} text={text} />;
    return <CombineView step={step} text={text} showSplit={false} />;
  }

  // Text beats that describe the whole method: show the final arrays from the run.
  if (id === 'endpoint-best' && last) return <Board text={text} rows={[{ label: 'end best', values: last.endBest }, { label: 'start best', values: last.startBest }]} />;
  if (id === 'split-combine' && last) {
    const best = frames.filter(f => f.phase === 'combine').reduce((a, b) => (b.product > (a?.product ?? -1) ? b : a), null);
    if (best) return <CombineView step={best} text={text} />;
  }
  return <Board text={text} />;
}
