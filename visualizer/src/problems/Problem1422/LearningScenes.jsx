// Scenes for the guided story. Each requirement edge case has its own scene; implementation scenes read the trace frame.
import { edgeExamples, teachingExample, scoreSplits } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6,
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
  color: 'var(--text)',
});

// The string with every split listed beneath it and the best score for it.
function SplitTable({ text }) {
  const rows = scoreSplits(text);
  const best = rows.length ? Math.max(...rows.map(row => row.score)) : 0;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div aria-label="Example string" style={{ display: 'flex', gap: 4 }}>
      {[...text].map((c, i) => <span key={i} style={chip()}>{c}</span>)}
    </div>
    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4, margin: 0 }}>
      {rows.map(row => <li key={row.cut} style={{ fontFamily: 'monospace', color: 'var(--text)' }}>
        cut after {row.cut}: {row.zeros} zeros left + {row.ones} ones right = {row.score}
      </li>)}
    </ul>
    <output aria-label="Best score for this example">{`Best score: ${best}`}</output>
  </div>;
}

// Long inputs: show the length and the answer rather than every row.
function LongSummary({ text, best }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <output aria-label="Length of this input">{`Length ${text.length}: 250 zeros then 250 ones`}</output>
    <output aria-label="Best score for this example">{`Best score: ${best}`}</output>
  </div>;
}

// Implementation beat: the state after this operation, read from the trace frame.
function StepState({ step }) {
  const snap = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Running counts">
      <span style={chip()}>zeros left {snap.zerosLeft}</span>
      <span style={chip()}>ones right {snap.onesRight}</span>
      <span style={chip(true)}>best {snap.best}</span>
      {snap.score !== null && snap.score !== undefined && <span style={chip()}>this split {snap.score}</span>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const current = run?.input ?? teachingExample;
  if (id === 'input-output') return <SplitTable text={current} />;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{String(run?.result ?? '')}</output>;
  if (id === 'split-rule') return <SplitTable text={teachingExample} />;
  if (id === 'nonempty-rule') return <div aria-label="Possible cut positions" style={chip()}>{`${teachingExample.length} characters, ${teachingExample.length - 1} cuts`}</div>;
  if (id === 'edge-minimum-length') return <SplitTable text={edgeExamples.minimum} />;
  if (id === 'edge-all-zeros') return <SplitTable text={edgeExamples.allZeros} />;
  if (id === 'edge-all-ones') return <SplitTable text={edgeExamples.allOnes} />;
  if (id === 'edge-zero-answer') return <SplitTable text={edgeExamples.zeroAnswer} />;
  if (id === 'edge-forbidden-empty-left') return <SplitTable text={edgeExamples.forbiddenEmptyLeft} />;
  if (id === 'edge-alternating-bits') return <SplitTable text={edgeExamples.alternating} />;
  if (id === 'edge-largest-input') return <LongSummary text={edgeExamples.largest} best={500} />;
  if (id === 'moving-cut' || id === 'running-counts') return <SplitTable text={teachingExample} />;
  if (id === 'keep-best') return <SplitTable text={edgeExamples.alternating} />;
  if (id === 'brute-force' || id === 'prefix-arrays' || id === 'running-sweep') return <SplitTable text={teachingExample} />;
  if (id === 'chosen-strategy') return <output aria-label="Chosen approach">Single sweep with two running counts</output>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
