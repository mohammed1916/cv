// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { answerFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// A worked ledger for one example: each level's hit, the armor, and the answer the algorithm gives.
function Ledger({ example }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Level hits">
      {example.damage.map((hit, index) => <span key={index} style={chip}>level {index}: {hit}</span>)}
    </div>
    <small>armor {example.armor}</small>
    <output aria-label="Answer for this example">{`Smallest starting health: ${answerFor(example)}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { total, biggest, absorbed, result } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Running values">
      {total !== undefined && <span style={chip}>total {total}</span>}
      {biggest !== undefined && <span style={chip}>largest hit {biggest}</span>}
      {absorbed !== undefined && <span style={chip}>absorbed {absorbed}</span>}
      {result !== undefined && <span style={chip}>answer {result}</span>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with the hit of each level and one armor value. Output: the smallest starting health.</p>
    <output aria-label="Current input">{`damage ${JSON.stringify(run.input.damage)}, armor ${run.input.armor}`}</output>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'absorb-rule') return <>
    <p>One armor blocks at most its own size from a single hit, and it works once for the whole game.</p>
    <Ledger example={{ damage: [5, 1, 6], armor: 2 }} />
  </>;
  if (beat?.example) return <>
    <p>{beat.narration}</p>
    <Ledger example={beat.example} />
  </>;
  if (id === 'chosen-strategy') return <p>Sum the hits, track the largest, and absorb it with the armor.</p>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
