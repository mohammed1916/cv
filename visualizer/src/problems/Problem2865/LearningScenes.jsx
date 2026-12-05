// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, bestMountain } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// Towers as bars, with an optional peak. Shaded bars show the cap the peak imposes on them.
function Bars({ heights, peak = -1, label }) {
  const max = Math.max(1, ...heights);
  return <figure aria-label={label} style={{ margin: 0, display: 'grid', justifyItems: 'center', gap: 6 }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 120 }}>
      {heights.map((h, k) => <div key={k} style={{ width: 28, display: 'grid', justifyItems: 'center' }}>
        <div style={{ width: 28, height: `${(h / max) * 100}px`, background: k === peak ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '4px 4px 0 0' }} />
        <small style={{ color: 'var(--text)' }}>{h}</small>
      </div>)}
    </div>
  </figure>;
}

// Worked example: the heights, the peak that gives the best total, and that total.
function ExampleCard({ heights, label }) {
  const answer = bestMountain(heights);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example caps">{heights.map((h, k) => <span key={k} style={chip}>{h}</span>)}</div>
    <Bars heights={heights} label={label} />
    <output aria-label="Answer for this example">{`Best mountain total: ${answer}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the sums built so far and the peak under study.
function TraceState({ step, heights }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Bars heights={heights} peak={step.peak} label="Trace caps" />
    <div style={row} aria-label="Left sums">{step.left.map((v, k) => <span key={k} style={chip}>L{k}={v}</span>)}</div>
    <div style={row} aria-label="Right sums">{step.right.map((v, k) => <span key={k} style={chip}>R{k}={v}</span>)}</div>
    {step.best !== null && step.best !== undefined && <output aria-label="Best total so far">{`Best so far: ${step.best}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const mixed = edgeExamples.mixed;
  if (id === 'input-output') return <>
    <p>Each tower has a cap. The answer is built from one height per tower, chosen under its cap.</p>
    <ExampleCard heights={mixed} label="Input caps" />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'requirement-rule') return <>
    <p>The heights must form a mountain: they rise to one peak and fall after it.</p>
    <ExampleCard heights={mixed} label="Mountain rule example" />
  </>;
  if (id === 'edge-single-tower') return <ExampleCard heights={edgeExamples.single} label="One tower" />;
  if (id === 'edge-plateau') return <ExampleCard heights={edgeExamples.plateau} label="Equal caps" />;
  if (id === 'edge-rising-boundary') return <ExampleCard heights={edgeExamples.rising} label="Rising caps" />;
  if (id === 'edge-valley') return <ExampleCard heights={edgeExamples.valley} label="Valley between caps" />;
  if (id === 'edge-spike') return <ExampleCard heights={edgeExamples.spike} label="Tall spike" />;
  if (id === 'edge-height-limits') return <p role="note">Example caps of 1 and 20 are both valid heights: <span style={chip}>1</span> <span style={chip}>20</span></p>;
  if (id === 'edge-max-towers') return <p role="note">The visualiser accepts up to twelve towers, each with a cap from 1 to 20.</p>;
  if (id === 'edge-invalid-input') return <p role="note">An empty list, more than twelve towers, or a cap outside 1 to 20 is rejected before any step runs.</p>;
  if (id === 'peak-choice') return <>
    <p>Only the peak keeps its full cap. Every other tower is lowered to fit the side it stands on.</p>
    <Bars heights={mixed} peak={2} label="Peak choice" />
  </>;
  if (id === 'cap-rule') return <>
    <p>Going away from the peak, each tower takes the smallest cap it meets on the way.</p>
    <Bars heights={mixed} peak={2} label="Cap rule" />
  </>;
  if (id === 'stack-memory') return <>
    <p>The stack keeps towers that can still cap later towers, so each sum is reused.</p>
    <div style={row} aria-label="Stack example">{[0, 1, 3].map(k => <span key={k} style={chip}>tower {k}</span>)}</div>
  </>;
  if (id === 'scan-each-peak' || id === 'running-minimum' || id === 'monotonic-stack-sums') return <>
    <ExampleCard heights={mixed} label={`${id} example`} />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>Two monotonic stacks build the side sums in linear time, then the best peak is read off.</p>
    <ExampleCard heights={mixed} label="Chosen strategy example" />
  </>;
  if (beat?.step) return <TraceState step={beat.step} heights={run.input.maxHeights} />;
  return null;
}
