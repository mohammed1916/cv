import { edgeExamples, edgeScenes } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

function Bars({ milestones }) {
  const max = Math.max(...milestones);
  return <div aria-label="Milestones per project" style={{ display: 'grid', gap: 6, justifyItems: 'start' }}>
    {milestones.map((m, i) => <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <span style={{ width: 80 }}>Project {i}</span>
      <div style={{ height: 14, width: m * 14, borderRadius: 4, background: m === max ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)' }} />
      <span style={chip}>{m}</span>
    </div>)}
  </div>;
}

// Draws one bar per project, with the largest project in the primary colour. Mirrors the frame's milestones array.
function FrameBars({ milestones, largest }) {
  const max = Math.max(...milestones);
  return <div aria-label="Projects in this step" style={{ display: 'grid', gap: 6, justifyItems: 'start' }}>
    {milestones.map((m, i) => <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <span style={{ width: 80 }}>Project {i}</span>
      <div style={{ height: 14, width: m * 14, borderRadius: 4, background: m === max && m === largest ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)' }} />
      <span style={chip}>{m}</span>
    </div>)}
  </div>;
}

// Compares the largest project with the cap (rest + 1). The cap bar is the most the largest project may take.
function CapComparison({ largest, rest, capped }) {
  const cap = rest + 1;
  return <figure aria-label="Largest project against the cap" style={{ margin: '8px 0', display: 'grid', gap: 6 }}>
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <span style={{ width: 120 }}>Largest: {largest}</span>
      <div style={{ height: 14, width: largest * 14, borderRadius: 4, background: 'var(--primary)' }} />
    </div>
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <span style={{ width: 120 }}>Cap: rest + 1 = {cap}</span>
      <div style={{ height: 14, width: cap * 14, borderRadius: 4, background: 'var(--surface2)', border: '1px dashed var(--border)' }} />
    </div>
    <figcaption>{capped ? `Largest exceeds the cap by ${largest - cap}, so the cap applies.` : 'Largest fits under the cap, so every milestone can be worked.'}</figcaption>
  </figure>;
}

// Week cells for the result. Each cell is one week; the display is clipped at 60 cells to keep it readable.
function WeekCells({ count }) {
  const shown = Math.min(count, 60);
  return <div aria-label="Weeks" style={{ display: 'flex', flexWrap: 'wrap', gap: 3, maxWidth: 360 }}>
    {Array.from({ length: shown }, (_, i) => <span key={i} style={{ width: 12, height: 12, borderRadius: 3, background: 'var(--primary)' }} />)}
    {count > shown && <small>{`+${count - shown} more`}</small>}
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation, drawn from the frame's own fields.
function StepState({ step }) {
  const hasProjects = Array.isArray(step.milestones) && step.milestones.length > 0;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'start' }}>
    <p><strong>{step.message}</strong></p>
    {hasProjects && <FrameBars milestones={step.milestones} largest={step.largest} />}
    {step.largest !== null && step.rest !== null && <CapComparison largest={step.largest} rest={step.rest} capped={Boolean(step.capped)} />}
    <small>total {step.total}{step.largest !== null ? ` · largest ${step.largest}` : ''}{step.rest !== null ? ` · rest ${step.rest}` : ''}</small>
    {step.result !== null && <>
      <output aria-label="Result">{`Weeks: ${step.result}`}</output>
      <WeekCells count={step.result} />
    </>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: one list of 1 to 8 projects, each with 1 to 30 milestones. Output: the largest number of weeks.</p>
    <Bars milestones={run.input.milestones} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`Weeks: ${run.result}`}</output>
  </>;
  if (edgeScenes[id]) {
    const { example, answer } = edgeScenes[id];
    return <>
      <p>Example for this case:</p>
      <Bars milestones={edgeExamples[example]} />
      <output aria-label="Answer for this example">{`Maximum weeks: ${answer}`}</output>
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration ?? ''}</p>;
}
