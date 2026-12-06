// Scenes for the guided story. Edge-case and text scenes show the authored example; implementation scenes show the trace frame.
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps };

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Values({ values, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {values.map((v, i) => <span key={i} style={chip}>{v === null ? '_' : v}</span>)}
  </div>;
}

// Two rows of answer cells: the first copy on top, its twin below. The written slot is highlighted and the twin is marked.
function Halves({ ans, n, slot = -1, i = -1 }) {
  const cell = (value, k) => {
    const hot = k === slot
    const twin = i >= 0 && (k === i || k === i + n) && !hot
    return <span key={k} style={{
      minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
      border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
      background: hot ? 'var(--primary)' : twin ? 'var(--surface2)' : 'var(--surface)',
      color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{value === null ? '_' : value}</span>;
  };
  const first = ans.slice(0, n), second = ans.slice(n);
  return <div aria-label="Answer halves" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      <small>First copy (position i)</small>
      {first.map((v, k) => cell(v, k))}
    </div>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      <small>Second copy (position i + n)</small>
      {second.map((v, k) => cell(v, k + n))}
    </div>
  </div>;
}

const EXAMPLE_SCENES = {
  'edge-single': edgeExamples.single,
  'edge-repeated': edgeExamples.repeated,
  'edge-equal': edgeExamples.equal,
  'edge-extremes': edgeExamples.extremes,
  'edge-order': edgeExamples.repeated,
  'edge-zero-negative': edgeExamples.zeroNegative,
  'edge-longest': edgeExamples.longest,
  'edge-source-read-only': edgeExamples.repeated,
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) {
    const { step } = beat;
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <p><strong>{step.message}</strong></p>
      <Halves ans={step.ans} n={step.n} slot={step.slot} i={step.i} />
    </div>;
  }
  if (id === 'input-output') return <>
    <p>Input: a JSON array of integers. Output: the array followed by a second copy of itself.</p>
    {run && <Values values={run.input.nums} label="Input" />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    {run && <Values values={run.result} label="Expected answer" />}
  </>;
  if (EXAMPLE_SCENES[id]) return <Values values={EXAMPLE_SCENES[id]} label="Example input" />;
  return beat ? <p>{beat.narration}</p> : null;
}
