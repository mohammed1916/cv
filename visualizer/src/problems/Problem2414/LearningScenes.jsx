// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, edgeScenes, longestRun } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = (active = false) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: active ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// Letters of a string, with the longest run highlighted.
function LetterRow({ s }) {
  const { length, text } = longestRun(s);
  const start = s.indexOf(text);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {[...s].map((ch, i) => <span key={i} style={chip(i >= start && i < start + text.length)}>{ch}</span>)}
    </div>
    <output aria-label="Longest run for this input">{`longest run ${text} has length ${length}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step, s }) {
  const finished = step.i === -1;
  const from = finished ? step.bestStart : step.l;
  const to = finished ? step.bestStart + step.best - 1 : step.r;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Letters scanned">
      {[...s].map((ch, i) => <span key={i} style={chip(from >= 0 && i >= from && i <= to)}>{ch}</span>)}
    </div>
    <output aria-label="Best so far">{`best ${step.best}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with s, a string of lowercase letters. Output: one number, the length of the longest run.</p>
    <LetterRow s={run.input.s} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`${run.result}`}</output>
  </>;
  if (edgeScenes[id]) return <>
    <p>Example for this case:</p>
    <LetterRow s={edgeExamples[edgeScenes[id].example]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} s={run.input.s} />;
  if (id === 'extend-run' || id === 'restart-run') return <p role="status">This input does not reach this step, so there is nothing to show.</p>;
  return <LetterRow s={run.input.s} />;
}
