// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeInputFor } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// A small authored input with its answer, so the reader can check the rule against concrete numbers.
function ExampleSummary({ input }) {
  const { result } = buildTrace(input);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example input">
      <span style={chip}>gardens [{input.flowers.join(', ')}]</span>
      <span style={chip}>new flowers {input.newFlowers}</span>
      <span style={chip}>target {input.target}</span>
      <span style={chip}>full {input.full}</span>
      <span style={chip}>partial {input.partial}</span>
    </div>
    <output aria-label="Example answer">{`Maximum total beauty: ${result}`}</output>
  </div>;
}

// Trace beat for the implementation scenes: the state after this step.
function StepState({ step }) {
  const { f = [], complete = 0, cost, rest, range, value } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Sorted gardens">
      {f.map((flowers, index) => <span key={index} style={{ ...chip, outline: index >= f.length - complete ? '2px solid var(--text)' : 'none' }}>{flowers}</span>)}
    </div>
    <small>{`complete gardens ${complete}${cost !== undefined ? ` · cost ${cost}` : ''}${rest !== undefined ? ` · left ${rest}` : ''}`}</small>
    {range && <small>{`minimum range ${range.lo} to ${range.hi}${range.probe !== null && range.probe !== undefined ? ` · probe ${range.probe}` : ''}`}</small>}
    {value !== undefined && <output aria-label="Candidate total">{`Total ${value}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a JSON object with the gardens, the new flowers, the target, and the two rewards. The output is the maximum total beauty.</p>
    <ExampleSummary input={run.input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the best total is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>;
  if (id === 'beauty-rule') return <>
    <p>{beat?.narration}</p>
    <ExampleSummary input={run.input} />
  </>;
  if (id.startsWith('edge-')) {
    const input = edgeInputFor(id);
    return <>
      <p>{beat?.narration}</p>
      {input && <ExampleSummary input={input} />}
    </>;
  }
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat) return <p>{beat.narration}</p>;
  return null;
}
