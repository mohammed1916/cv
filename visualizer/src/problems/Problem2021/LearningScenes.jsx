// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, brightnessAt, windowOf } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The lamps as inclusive ranges, one chip each.
function Lamps({ lights }) {
  return <div aria-label="Lamps as inclusive ranges" style={row}>
    {lights.map(([p, r], i) => <span key={i} style={chip}>{p}: lights {p - r} to {p + r}</span>)}
  </div>;
}

// Brightness at every integer position the lamps can reach.
function Coverage({ lights }) {
  const { lo, hi } = windowOf(lights);
  const cells = [];
  for (let x = lo; x <= hi; x++) cells.push({ x, count: brightnessAt(lights, x) });
  return <div aria-label="Brightness per position" style={row}>
    {cells.map(cell => <span key={cell.x} style={{ ...chip, minWidth: 44, textAlign: 'center', opacity: cell.count ? 1 : 0.5 }}>
      {cell.x}: {cell.count}
    </span>)}
  </div>;
}

function Answer({ lights }) {
  const { result } = buildTrace(lights);
  return <output aria-label="Answer for this example">{`Leftmost brightest position: ${result}`}</output>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { point, brightness, best, answer, change = [] } = step.snapshot ?? {};
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'start' && <div aria-label="Change at each event" style={row}>
      {change.map(([position, delta]) => <span key={position} style={chip}>{position}: {delta > 0 ? `+${delta}` : delta}</span>)}
    </div>}
    {point !== null && point !== undefined && <small>position {point} · brightness {brightness}</small>}
    <small>best {best} · answer {answer}</small>
  </div>;
}

// Edge-case scenes: which authored example each one shows, and what it demonstrates.
const EDGE_EXAMPLE = {
  'edge-single-lamp': edgeExamples.single,
  'edge-zero-range': edgeExamples.zeroRange,
  'edge-equal-peaks': edgeExamples.tiePeaks,
  'edge-right-endpoint': edgeExamples.single,
  'edge-negative-positions': edgeExamples.negativeMix,
  'edge-stacked-lamps': edgeExamples.stacked,
  'edge-touching-lamps': edgeExamples.touching,
};

// Approach scenes show what each strategy must check for the current input.
function ApproachNote({ id, lights }) {
  const { lo, hi } = windowOf(lights);
  if (id === 'every-integer-scan') return <output aria-label="Work for this approach">{`Checks ${hi - lo + 1} positions, each against ${lights.length} lamps.`}</output>;
  if (id === 'per-lamp-scan') return <output aria-label="Work for this approach">{`Repeats up to ${lights.length} × ${lights.length} overlap checks.`}</output>;
  return <output aria-label="Work for this approach">{`Handles ${lights.length * 2} events, one per lamp edge.`}</output>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const lights = run?.input ?? edgeExamples.touching;

  if (beat?.step) return <StepState step={beat.step} />;

  if (id === 'input-output') return <>
    <Lamps lights={lights} />
  </>;
  if (id === 'expected-answer') return <>
    <output aria-label="Expected answer">{`Answer: ${run?.result ?? buildTrace(lights).result}`}</output>
  </>;
  if (id === 'lamp-rule') return <>
    <Lamps lights={edgeExamples.touching} />
    <Coverage lights={edgeExamples.touching} />
  </>;
  if (id === 'edge-empty-input') return <p role="note">An empty list is rejected by the input check, so no lamp list reaches the sweep.</p>;
  if (EDGE_EXAMPLE[id]) {
    const example = EDGE_EXAMPLE[id];
    return <>
      <Lamps lights={example} />
      <Coverage lights={example} />
      <Answer lights={example} />
    </>;
  }
  if (['change-points', 'running-total', 'leftmost-tie'].includes(id)) return <>
    <Coverage lights={edgeExamples.tiePeaks} />
  </>;
  if (['every-integer-scan', 'per-lamp-scan', 'endpoint-sweep', 'chosen-strategy'].includes(id)) return <ApproachNote id={id} lights={lights} />;
  return null;
}
