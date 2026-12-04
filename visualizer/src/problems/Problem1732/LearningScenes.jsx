// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { altitudesOf, edgeExamples } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The altitude after each point for one gain list, with the highest point marked.
function RouteRow({ gain }) {
  const altitudes = altitudesOf(gain);
  const highest = Math.max(...altitudes);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>gains [{gain.join(', ')}]</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Altitude at each point">
      {altitudes.map((altitude, i) => <span key={i} style={{ ...chip, fontWeight: altitude === highest ? 700 : 400 }}>{altitude}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Highest altitude: ${highest}`}</output>
  </div>;
}

// Implementation beat: the state after this frame.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>altitude {step.snapshot.altitudes[step.snapshot.altitudes.length - 1]} · highest {step.snapshot.highest}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Altitudes so far">
      {step.snapshot.altitudes.map((altitude, i) => <span key={i} style={chip}>{altitude}</span>)}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of gains. Output: the highest altitude reached.</p>
    <RouteRow gain={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'gain-meaning') return <>
    <p>Each gain is a change between two neighbouring points.</p>
    <RouteRow gain={run.input} />
  </>;
  if (id === 'start-counts') return <>
    <p>The starting point at altitude 0 is part of the route.</p>
    <RouteRow gain={edgeExamples.startHighest} />
  </>;
  if (id === 'answer-maximum') return <>
    <p>The answer is the peak, not the final altitude.</p>
    <RouteRow gain={edgeExamples.alwaysClimbing} />
  </>;
  if (id === 'edge-start-highest') return <>
    <p>Edge case: every later point is below the start, so the start is the highest.</p>
    <RouteRow gain={edgeExamples.startHighest} />
  </>;
  if (id === 'edge-always-climbing') return <>
    <p>Edge case: every gain is positive, so the last point is the highest.</p>
    <RouteRow gain={edgeExamples.alwaysClimbing} />
  </>;
  if (id === 'edge-no-change') return <>
    <p>Edge case: every gain is zero, so the altitude never leaves 0.</p>
    <RouteRow gain={edgeExamples.noChange} />
  </>;
  if (id === 'input-limits') return <p role="note">Accepted input: 1 to 40 integers, each from -100 to 100.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
