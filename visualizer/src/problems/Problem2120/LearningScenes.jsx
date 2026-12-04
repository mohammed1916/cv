// Scenes for the guided story. Edge-case scenes show their authored example; implementation scenes show the trace beat.
import { edgeExamples, countSuffix, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Shows one example: its grid, instructions and the count for every start.
function ExampleRow({ example }) {
  const counts = example.s.split('').map((_, start) => countSuffix(example, start));
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>{example.n} × {example.n} grid</span>
      <span style={chip}>start [{example.startPos.join(', ')}]</span>
      <span style={chip}>s = {example.s}</span>
    </div>
    <output aria-label="Answer for this example">{`Answer: [${counts.join(', ')}]`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { start, k, pos = [], steps } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>start {start} · instruction {k} · position ({pos.join(', ')}) · steps {steps ?? '–'}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with n (the grid size), startPos as [row, col], and s (the instructions, letters L, R, U and D). Output: one count per starting index in s.</p>
    {run && <ExampleRow example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`[${(run?.result ?? []).join(', ')}]`}</output>
  </>;
  if (id === 'move-rule') return <>
    <p>A move is accepted only if it keeps the robot inside the grid. The first move that would leave ends the count.</p>
    <ExampleRow example={edgeExamples.shortLoop} />
  </>;
  if (id === 'edge-one-cell') return <ExampleRow example={edgeExamples.oneCell} />;
  if (id === 'edge-top-boundary') return <ExampleRow example={edgeExamples.topEdge} />;
  if (id === 'edge-short-loop') return <ExampleRow example={edgeExamples.shortLoop} />;
  if (id === 'edge-corner-start') return <ExampleRow example={edgeExamples.cornerStart} />;
  if (id === 'edge-single-instruction') return <ExampleRow example={edgeExamples.singleInstruction} />;
  if (id === 'edge-return-to-start') return <ExampleRow example={edgeExamples.cornerStart} />;
  if (id === 'edge-restart-each-suffix') return <ExampleRow example={edgeExamples.restart} />;
  if (id === 'edge-empty-input') return <p role="note">An empty instruction string is rejected by the input check. The answer needs at least one start.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id === 'stop-edge') return <p role="status">No move in this input leaves the grid, so the stop step does not run.</p>;
  return null;
}
