// Scenes for the guided story. Requirement and concept scenes show an authored example; implementation
// scenes draw the painted-cell strip from the trace frame that the beat carries.
import { buildTrace } from './algorithm.js';
import { edgeExamples, edgeScenes, getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const cellStyle = (painted, current, inToday) => ({
  display: 'inline-grid', placeItems: 'center', width: 16, height: 20, fontSize: 11, fontFamily: 'monospace',
  border: current ? '2px solid var(--text)' : '1px solid var(--border)',
  background: painted ? 'color-mix(in srgb, var(--primary) 35%, transparent)' : (inToday ? 'var(--surface2)' : 'transparent'),
  color: 'var(--text)',
});

// Cells 0 to 60 as a strip, limited to the span the plans touch so small examples stay readable.
function CellStrip({ cells, current = -1, today = null, label }) {
  const last = Math.max(0, ...(today ? [today[1]] : []), cells.reduce((m, painted, i) => (painted ? i : m), 0));
  const end = Math.min(cells.length, last + 2);
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
    {Array.from({ length: end }, (_, i) => <span key={i} style={cellStyle(cells[i], i === current, today && i >= today[0] && i < today[1])}>
      {cells[i] ? 'P' : '·'}
    </span>)}
  </div>;
}

// The per-day counts for an authored example, with the cell strip after the chosen day.
function ExampleResult({ plans, day, label }) {
  const trace = buildTrace({ plans });
  const after = trace.frames.filter(frame => frame.phase === 'skip')[day];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>{`Days: ${plans.map(([s, e]) => `[${s}, ${e})`).join(' ')}`}</small>
    {after && <CellStrip cells={after.cells} today={after.range} label={label} />}
    <output aria-label="New cells per day">{`New cells per day: ${trace.result.join(', ')}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the painted cells at this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <CellStrip cells={step.cells} current={step.current ?? -1} today={step.range} label="Painted cells at this step" />
    <small>{`Counts so far: ${step.result.join(', ') || 'none'}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a list of up to 15 days, each [start, end) with 0 ≤ start &lt; end ≤ 60. Output: one count per day.</p>
    <ExampleResult plans={run.input.plans} day={run.result.length - 1} label="Input cells" />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result.join(', ')}</output>
  </>;
  if (id === 'paint-rule') return <>
    <p>Each day covers the cells from start up to, not including, end.</p>
    <ExampleResult plans={edgeExamples.partial} day={0} label="Painted cells after the first day" />
  </>;
  if (edgeScenes[id]) {
    const { plans, day } = edgeScenes[id];
    return <>
      <p>Authored example for this edge case:</p>
      <ExampleResult plans={plans} day={day} label="Edge case cells" />
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'chosen-strategy') return <>
    <p>The chosen method marks cells as the days walk and uses next-unpainted pointers to skip painted runs.</p>
    <ExampleResult plans={edgeExamples.partial} day={2} label="Painted cells for the chosen method" />
  </>;
  return <p>{beat?.narration ?? scene.title}</p>;
}
