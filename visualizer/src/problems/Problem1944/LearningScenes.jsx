// Scenes for the guided story. Each picture is a row of person columns whose heights are the real input,
// with the current person, the popped person and the stack drawn from the same trace frame the code line runs.
import { sceneExample } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };
const MAX_BAR = 120;

// One column per person, bar height proportional to the person's height. Roles: 'current' (i), 'popped', 'stack'.
// Counts sit under each column so every count can be checked against its person.
function Skyline({ heights, answer, current = -1, popped = -1, stack = [] }) {
  const max = Math.max(...heights, 1);
  return <figure aria-label="Queue of people" style={{ margin: '8px 0', display: 'grid', justifyItems: 'center', gap: 6 }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: MAX_BAR + 28 }}>
      {heights.map((h, i) => {
        const isCurrent = i === current;
        const isPopped = i === popped;
        const inStack = stack.includes(i);
        const background = isCurrent ? 'var(--primary)' : isPopped ? 'var(--danger, #c0392b)' : inStack ? 'var(--surface2)' : 'var(--surface)';
        const color = isCurrent ? 'var(--on-primary, #fff)' : 'var(--text)';
        return <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2 }}>
          <span style={{ fontFamily: 'monospace', fontSize: 12 }}>h={h}</span>
          <div aria-label={`Person ${i} height ${h}`} style={{
            width: 34, height: Math.max(8, Math.round((h / max) * MAX_BAR)), borderRadius: '6px 6px 0 0',
            border: `2px solid ${inStack ? 'var(--text)' : 'var(--border)'}`, background, color,
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center', fontFamily: 'monospace', fontSize: 12,
          }}>{i}</div>
        </div>;
      })}
    </div>
    {answer && <div style={row} aria-label="Visible counts">
      {answer.map((count, i) => <span key={i} style={{ ...chip, fontWeight: i === current ? 700 : 400 }}>[{i}] sees {count}</span>)}
    </div>}
  </figure>;
}

// Trace beat for the implementation scenes: the state after this operation, with its message.
function StepState({ step, heights }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Skyline heights={heights} answer={step.answer} current={step.i} popped={step.popped ?? -1} stack={step.stack} />
    <div style={row} aria-label="Stack, bottom to top">
      {step.stack.length ? step.stack.map((idx, k) => <span key={k} style={chip}>[{idx}] h={heights[idx]}</span>) : <em>empty stack</em>}
    </div>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step) return <StepState step={beat.step} heights={run.input.heights} />;
  if (id === 'input-output') return <>
    <p>Input: a queue of distinct heights, given as JSON. Output: one count per person.</p>
    <Skyline heights={run.input.heights} />
    <p>Output for this queue: <output>{run.result.join(', ')}</output></p>
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, each person's count is their column's visible total:</p>
    <Skyline heights={run.input.heights} answer={run.result} />
    <output aria-label="Expected answer">{run.result.join(', ')}</output>
  </>;
  if (id === 'edge-distinct') return <p role="note">Heights must be distinct. The parser rejects a queue with a repeated height.</p>;
  const example = sceneExample(id);
  if (example) return <>
    <Skyline heights={example.heights} answer={example.answer} current={id === 'edge-no-right' ? example.heights.length - 1 : -1} />
    {id === 'edge-no-right' && <p>The last person, at index {example.heights.length - 1}, has a count of {example.answer[example.answer.length - 1]}.</p>}
  </>;
  return null;
}
