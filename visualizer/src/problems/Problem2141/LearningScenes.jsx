// Scenes for the guided story. Requirement scenes use authored examples; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Packs as chips, with the target time capped when one is given.
function PackRow({ batteries, cap = null }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Battery packs">
    {batteries.map((value, index) => <span key={index} style={chip}>{cap === null ? value : Math.min(value, cap)} min</span>)}
  </div>;
}

// Example with its answer computed by the real trace, so the scene and the solver cannot disagree.
function ExampleAnswer({ example, label }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>{label}: {example.n} computer(s)</small>
    <PackRow batteries={example.batteries} />
    <output aria-label="Answer for this example">{`Longest running time: ${result} minutes`}</output>
  </div>;
}

// Trace beat for implementation scenes: the state after this step.
function StepState({ step, batteries = [] }) {
  const cap = step.probe;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>search range {step.lo} to {step.hi}{cap !== null ? ` · testing ${cap}` : ''}</small>
    {cap !== null && <PackRow batteries={batteries} cap={cap} />}
    {step.need !== null && <output aria-label="Energy check">{`Minutes available ${step.usable}, needed ${step.need}.`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with n and batteries. Output: the longest whole number of minutes that all n computers can run together.</p>
    {run?.input && <ExampleAnswer example={run.input} label="Current input" />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`${run?.result ?? 0} minutes`}</output>
  </>;
  if (id === 'requirement-rule') return <>
    <p>A pack can be swapped between computers but never shared at the same moment. Capping each pack at a target T keeps only the part of its energy that one computer can use in time T.</p>
    <ExampleAnswer example={edgeExamples.mixed} label="Example packs" />
  </>;
  if (id === 'edge-one-computer') return <ExampleAnswer example={edgeExamples.single} label="One computer" />;
  if (id === 'edge-not-enough') return <ExampleAnswer example={edgeExamples.shortage} label="Short on energy" />;
  if (id === 'edge-huge-battery') return <ExampleAnswer example={edgeExamples.capped} label="A huge pack" />;
  if (id === 'edge-exact-fit') return <ExampleAnswer example={edgeExamples.equal} label="Exact fit" />;
  if (id === 'edge-floor-bound') return <ExampleAnswer example={edgeExamples.mixed} label="Floor bound" />;
  if (id === 'edge-large-values') return <ExampleAnswer example={edgeExamples.large} label="Large capacities" />;
  if (id === 'edge-one-pack-per-computer') return <ExampleAnswer example={edgeExamples.equal} label="One pack per computer" />;
  if (id === 'edge-empty-input') return <p role="note">An empty list of packs is rejected by the input check. The answer needs at least one pack.</p>;
  if (id === 'intuition-cap') return <>
    <p>At target T, each pack contributes at most T minutes. The capped total must reach n times T.</p>
    <ExampleAnswer example={edgeExamples.capped} label="Capping at 2 minutes" />
  </>;
  if (id === 'intuition-monotone') return <p>Targets below the answer pass the check, and targets above it fail. The pass or fail boundary is what the search finds.</p>;
  if (id === 'intuition-search') return <p>Each test halves the range. The search ends when the lower and upper bounds meet.</p>;
  if (id === 'alt-no-cap') return <>
    <p>Dividing the total energy by n overestimates when one pack is much larger than the rest.</p>
    <ExampleAnswer example={edgeExamples.capped} label="Shortcut check" />
  </>;
  if (id === 'alt-linear-scan') return <p>Testing every target is correct but scales with the largest possible answer, so it is not used.</p>;
  if (id === 'alt-pairwise') return <p>Pairing one pack per computer can strand energy in a long pack. The swapping rule is what the method must respect.</p>;
  if (id === 'chosen-strategy') return <p>The chosen method is a binary search on T, with a capped energy check at each test.</p>;
  if (beat?.step) return <StepState step={beat.step} batteries={run?.input?.batteries ?? []} />;
  return <p role="status">{beat?.narration ?? ''}</p>;
}
