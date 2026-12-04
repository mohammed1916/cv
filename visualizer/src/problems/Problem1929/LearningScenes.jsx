// Scenes for the guided story. Edge-case and text scenes show the authored example; implementation scenes show the trace frame.
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps };

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Values({ values, label }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
    {values.map((v, i) => <span key={i} style={chip}>{v === null ? '_' : v}</span>)}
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
      <Values values={step.ans} label="Answer so far" />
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
