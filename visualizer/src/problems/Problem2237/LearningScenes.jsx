// Scenes for the guided story. Problem and edge-case scenes are text plus a small example; implementation and walkthrough beats show the trace state.
import { buildTrace } from './algorithm';
import { TEXT, edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Houses of one example: brightness against requirement, with a mark for each house that counts.
function HouseRow({ example }) {
  const trace = buildTrace(example);
  const last = trace.frames[trace.frames.length - 1];
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Houses of this example">
      {example.requirement.map((need, house) => <span key={house} style={chip}>
        house {house}: {last.brightness[house] ?? 0} of {need}{last.passes[house] ? ' ✓' : ''}
      </span>)}
    </div>
    <output aria-label="Answer for this example">{`${trace.result} house${trace.result === 1 ? '' : 's'} meet the requirement`}</output>
  </div>;
}

// Trace beat for the implementation scenes and walkthrough: the state after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Difference array" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {step.diff.map((cell, index) => <span key={index} style={{ ...chip, outline: index === step.at ? '2px solid var(--text)' : 'none' }}>{cell}</span>)}
    </div>
    <div aria-label="Brightness so far" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {step.brightness.length ? step.brightness.map((value, house) => <span key={house} style={chip}>{house}: {value}</span>) : <em>no houses swept yet</em>}
    </div>
    <small>{`${step.count} houses counted so far`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: n houses, a list of lamps as [position, range] pairs, and one requirement per house. Output: how many houses reach their requirement.</p>
    {run && <HouseRow example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'brightness-rule') return <>
    <p>Each lamp lights the houses within its range. A house counts when its brightness is at least its requirement.</p>
    <HouseRow example={edgeExamples.stacked} />
  </>;
  if (beat?.example) return <>
    <p>{beat.narration}</p>
    <HouseRow example={beat.example} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return <p>{beat?.narration ?? TEXT[id] ?? scene.title}</p>;
}
