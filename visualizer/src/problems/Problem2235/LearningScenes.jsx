// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Equation for a pair of operands, shown as text so the answer is readable without the chart.
function Sum({ num1, num2, sum }) {
  return <output aria-label="Sum for this example" style={{ ...chip, justifySelf: 'center' }}>
    {`${num1} + ${num2} = ${sum}`}
  </output>;
}

// A small number line from -100 to 100 with the start, the move and the stopping point marked.
function NumberLine({ start, end }) {
  const pos = value => `${((value + 100) / 200) * 100}%`;
  const from = Math.min(start, end);
  const to = Math.max(start, end);
  return <div aria-label="Number line" style={{ position: 'relative', height: 36, width: '100%', maxWidth: 420, margin: '0 auto' }}>
    <div style={{ position: 'absolute', top: 16, left: 0, right: 0, height: 2, background: 'var(--border)' }} />
    <div style={{ position: 'absolute', top: 12, left: pos(from), width: `calc(${pos(to)} - ${pos(from)})`, height: 10, background: 'color-mix(in srgb, var(--primary) 35%, transparent)' }} />
    <span style={{ position: 'absolute', top: 0, left: pos(start), transform: 'translateX(-50%)', ...chip }}>{start}</span>
    <span style={{ position: 'absolute', top: 0, left: pos(end), transform: 'translateX(-50%)', ...chip, fontWeight: 700 }}>{end}</span>
  </div>;
}

// Trace beat for the implementation scenes: the operands and the sum after this operation.
function StepState({ step }) {
  const { num1, num2, sum } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Sum num1={num1} num2={num2} sum={sum ?? '?'} />
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON object with num1 and num2, each an integer from -100 to 100. Output: one integer, their sum.</p>
    <Sum num1={run.input.num1} num2={run.input.num2} sum={run.result} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the expected answer is:</p>
    <output aria-label="Expected answer" style={{ ...chip, justifySelf: 'center' }}>{run.result}</output>
  </>;
  if (id === 'sum-rule') return <>
    <p>Each operand is a signed amount. Positive moves up, negative moves down, and the sum is where the total ends.</p>
    <NumberLine start={run.input.num1} end={run.result} />
  </>;
  if (id === 'number-line' || id === 'signs-decide-direction') return <>
    <p>Start at num1 and move by num2 on the number line.</p>
    <NumberLine start={run.input.num1} end={run.result} />
  </>;
  if (id === 'order-free') return <>
    <p>Swapping the operands gives the same answer.</p>
    <Sum num1={run.input.num2} num2={run.input.num1} sum={run.result} />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>The chosen method is one addition on the two operands.</p>
    <Sum num1={run.input.num1} num2={run.input.num2} sum={run.result} />
  </>;
  if (beat?.example) return <>
    <Sum num1={beat.example.num1} num2={beat.example.num2} sum={beat.example.sum} />
    <NumberLine start={beat.example.num1} end={beat.example.sum} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
