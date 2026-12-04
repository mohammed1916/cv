// Scenes for the guided story. Each edge case has its own scene; trace scenes draw their state from the trace beat.
import { buildTrace } from './algorithm.js';
import { edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The string as letters, with the positions of the current run highlighted.
function Letters({ chars, from = -1, to = -1, changed = -1 }) {
  return <div style={row} aria-label="Characters">
    {chars.map((ch, i) => <span key={i} style={{ ...chip, fontWeight: i === changed ? 700 : 400,
      background: i >= from && i <= to ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)' }}>{ch}</span>)}
  </div>;
}

// Before and after one example: the string, the last query, and the answers.
function ExampleDemo({ spec }) {
  const trace = buildTrace(spec);
  const last = trace.frames.filter(frame => frame.phase === 'scan').pop();
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>start: {spec.s}</small>
    <Letters chars={last ? last.chars : spec.s.split('')} changed={last ? last.changed : -1} />
    <output aria-label="Answers for this example">{`Answers: ${trace.result.join(', ')}`}</output>
  </div>;
}

// Trace beat: the state after this operation, with the longest run marked.
function StepState({ step }) {
  const chars = step.chars ?? [];
  let from = 0, best = { from: 0, to: -1 };
  for (let i = 1; i <= chars.length; i++) {
    if (i === chars.length || chars[i] !== chars[i - 1]) {
      if (i - 1 - from > best.to - best.from) best = { from, to: i - 1 };
      from = i;
    }
  }
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Letters chars={chars} from={step.phase === 'scan' ? best.from : -1} to={step.phase === 'scan' ? best.to : -1} changed={step.changed ?? -1} />
    <small>{step.phase === 'scan' ? `Longest run highlighted: ${step.best}` : `Query ${step.q >= 0 ? step.q : '-'}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'input-output' || id === 'update-rule') return <Letters chars={(run?.input.s ?? edgeExamples.join.s).split('')} />;
  if (id === 'expected-answer') return <output aria-label="Expected answers">{`Answers: ${(run?.result ?? []).join(', ')}`}</output>;
  if (id === 'edge-same-letter' || id === 'edge-all-same') return <ExampleDemo spec={edgeExamples.sameLetter} />;
  if (id === 'edge-single-character') return <ExampleDemo spec={edgeExamples.single} />;
  if (id === 'edge-join-runs') return <ExampleDemo spec={edgeExamples.join} />;
  if (id === 'edge-split-run' || id === 'edge-repeated-index') return <ExampleDemo spec={edgeExamples.split} />;
  if (id === 'edge-shrink-run') return <ExampleDemo spec={edgeExamples.shrink} />;
  if (id === 'edge-tie-runs') return <ExampleDemo spec={edgeExamples.tie} />;
  if (scene.source === 'algorithm-trace') return <p role="status">The full trace is shown in the algorithm state panel.</p>;
  return null;
}
