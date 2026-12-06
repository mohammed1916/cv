// Scenes for the guided story. Pictures come from authored teaching inputs, the current run input, or the trace frames the walkthrough uses.
import { buildTrace } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const INT_MAX = 2147483647;
const ZERO_EXAMPLE = 0;
const SINGLE_DIGIT_EXAMPLE = 8;
const FULL_REVERSAL_EXAMPLE = 2147483647;

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const rowStyle = { display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center', alignItems: 'center' };
const captionStyle = { fontFamily: 'monospace', minWidth: 96, textAlign: 'right' };
const figureStyle = { margin: '8px 0', display: 'grid', gap: 6, justifyItems: 'center' };

function cellStyle(hot) {
  return {
    minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 6px', borderRadius: 6,
    border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
    background: hot ? 'var(--primary)' : 'var(--surface2)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  };
}

// A number written one cell per character. Hot indices are highlighted, for example the digit being moved.
function NumberRow({ label = '', value, hot = [] }) {
  const text = String(value);
  return <div aria-label={`${label} ${text}`.trim()} style={rowStyle}>
    {label !== '' && <span style={captionStyle}>{label}</span>}
    {[...text].map((char, index) => <span key={index} style={cellStyle(hot.includes(index))}>{char}</span>)}
  </div>;
}

// Digits of a value with the verdict the algorithm reaches for it.
function ExampleRow({ value, hotLast = false }) {
  const { result } = buildTrace(value);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <NumberRow value={value} hot={hotLast ? [String(value).length - 1] : []} />
    <output aria-label="Answer for this example">{`${value} → ${result ? 'true' : 'false'}`}</output>
  </div>;
}

// Outer digit pairs read from both ends inward. Pairs that differ are highlighted.
function Mirror({ value }) {
  const digits = [...String(Math.abs(value))];
  const n = digits.length;
  const pairs = Math.floor(n / 2);
  const hasMiddle = n % 2 === 1;
  const differ = new Set();
  const lines = [];
  for (let i = 0; i < pairs; i++) {
    const j = n - 1 - i;
    const same = digits[i] === digits[j];
    if (!same) { differ.add(i); differ.add(j); }
    lines.push(`${digits[i]} and ${digits[j]} ${same ? 'match' : 'differ'}`);
  }
  return <figure aria-label={`Mirror pairs for ${value}`} style={figureStyle}>
    <div style={rowStyle}>
      {digits.map((digit, index) => <span key={index} style={cellStyle(differ.has(index))}>{digit}</span>)}
    </div>
    <figcaption>
      {lines.length ? `Pairs from the ends inward: ${lines.join('; ')}.` : 'There is only one digit, so there is no pair.'}
      {hasMiddle ? ` The middle digit ${digits[pairs]} has no partner.` : ''}
    </figcaption>
  </figure>;
}

// The left half, the right half, and the right half reversed. A palindrome makes the reversed right half equal the left.
function Halves({ value }) {
  const digits = String(Math.abs(value));
  const n = digits.length;
  const left = digits.slice(0, Math.floor(n / 2));
  const right = digits.slice(Math.ceil(n / 2));
  const reversedRight = [...right].reverse().join('');
  return <figure aria-label={`Halves of ${value}`} style={figureStyle}>
    <NumberRow label="left half" value={left} />
    <NumberRow label="right half" value={right} />
    <NumberRow label="right, reversed" value={reversedRight} />
    <figcaption>
      {reversedRight === left
        ? `The reversed right half ${reversedRight} equals the left half.`
        : `The reversed right half ${reversedRight} differs from the left half ${left}.`}
    </figcaption>
  </figure>;
}

// The final comparison frame for a value: x, rev, and rev div 10 side by side.
function Compare({ value }) {
  const frame = buildTrace(value).frames.find(item => item.phase === 'compare');
  if (!frame) return null;
  return <div style={figureStyle} aria-label={`Final comparison for ${value}`}>
    <NumberRow label="x" value={frame.x} />
    <NumberRow label="rev" value={frame.rev} />
    <NumberRow label="rev div 10" value={Math.trunc(frame.rev / 10)} />
    <output>{frame.evenMatch ? 'x = rev, so the length is even' : frame.oddMatch ? 'x = rev div 10, so the middle digit was dropped' : 'no match'}</output>
  </div>;
}

// The shrinking x and the growing rev after each move, read from the trace frames.
function StateTrail({ value }) {
  const frames = buildTrace(value).frames.filter(frame => frame.phase === 'init' || frame.phase === 'advance');
  return <ol aria-label={`x and rev across the steps for ${value}`} style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8, justifyItems: 'center' }}>
    {frames.map((frame, index) => <li key={index} style={{ display: 'grid', gap: 2, justifyItems: 'center' }}>
      <NumberRow label="x" value={frame.x} />
      <NumberRow label="rev" value={frame.rev} />
    </li>)}
  </ol>;
}

function moveCount(value) {
  return buildTrace(value).frames.filter(frame => frame.phase === 'build').length;
}

// Implementation beat: the x and rev state of the trace frame behind this narration.
function StepState({ step }) {
  const lastX = [String(step.x).length - 1];
  let picture;
  if (step.phase === 'build') {
    picture = <>
      <NumberRow label="x" value={step.x} hot={lastX} />
      <NumberRow label="rev" value={step.rev} />
      <NumberRow label="next rev" value={step.nextRev} hot={[String(step.nextRev).length - 1]} />
    </>;
  } else if (step.phase === 'advance') {
    picture = <>
      <NumberRow label="x" value={step.x} />
      <NumberRow label="rev" value={step.rev} />
      <span style={chip}>removed digit {step.digit}</span>
    </>;
  } else if (step.phase === 'compare') {
    picture = <>
      <NumberRow label="x" value={step.x} />
      <NumberRow label="rev" value={step.rev} />
      <NumberRow label="rev div 10" value={Math.trunc(step.rev / 10)} />
    </>;
  } else if (step.phase === 'trailing_zero') {
    picture = <NumberRow label="x" value={step.x} hot={lastX} />;
  } else if (step.phase === 'done') {
    picture = <output>{`answer ${step.answer}`}</output>;
  } else {
    picture = <>
      <NumberRow label="x" value={step.x} />
      <NumberRow label="rev" value={step.rev} />
    </>;
  }
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Algorithm state" style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>{picture}</div>
    {step.compare && <p>{step.compare.verdict}</p>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const input = typeof run?.input === 'number' ? run.input : edgeExamples.evenLength;
  const oddDigits = String(edgeExamples.oddLength).length;

  if (id === 'input-output') return <>
    <p>Input: one 32-bit signed integer x. Output: true if it reads the same forwards and backwards, otherwise false.</p>
    <ExampleRow value={input} />
  </>;
  if (id === 'expected-answer') return <>
    <p>The verdict for the current input is shown as soon as the reasoning reaches it.</p>
    <ExampleRow value={input} />
  </>;
  if (id === 'palindrome-rule') return <>
    <p>A palindrome number reads the same digits in both directions.</p>
    <Mirror value={edgeExamples.evenLength} />
  </>;
  if (id === 'edge-negative') return <ExampleRow value={edgeExamples.negative} />;
  if (id === 'edge-trailing-zero') return <ExampleRow value={edgeExamples.trailingZero} hotLast />;
  if (id === 'edge-zero') return <>
    <p role="note">The input 0 is the single non-negative value that ends in 0 and is still a palindrome.</p>
    <ExampleRow value={ZERO_EXAMPLE} />
  </>;
  if (id === 'edge-single-digit') return <>
    <p role="note">A single digit such as 8 has no pair to differ from, so it is a palindrome.</p>
    <ExampleRow value={SINGLE_DIGIT_EXAMPLE} />
  </>;
  if (id === 'edge-even-length') return <>
    <Halves value={edgeExamples.evenLength} />
    <ExampleRow value={edgeExamples.evenLength} />
  </>;
  if (id === 'edge-odd-length') return <>
    <Halves value={edgeExamples.oddLength} />
    <Compare value={edgeExamples.oddLength} />
  </>;
  if (id === 'edge-near-miss') return <>
    <Mirror value={edgeExamples.nearMiss} />
    <ExampleRow value={edgeExamples.nearMiss} />
  </>;
  if (id === 'edge-large-value') return <>
    <Mirror value={edgeExamples.largeValue} />
    <p>{`The loop moved ${moveCount(edgeExamples.largeValue)} digits, so rev never grew past about half the digit count.`}</p>
  </>;
  if (id === 'digit-halves') return <>
    <p>{`Each row is x and rev for ${edgeExamples.evenLength}. The two numbers meet in the middle.`}</p>
    <StateTrail value={edgeExamples.evenLength} />
  </>;
  if (id === 'number-not-text') return <>
    <p>{`Each row is x and rev for ${edgeExamples.oddLength}. Only these two integers are kept.`}</p>
    <StateTrail value={edgeExamples.oddLength} />
  </>;
  if (id === 'middle-digit') return <>
    <Mirror value={edgeExamples.oddLength} />
    <Compare value={edgeExamples.oddLength} />
  </>;
  if (id === 'string-reversal') {
    const text = String(edgeExamples.evenLength);
    return <>
      <NumberRow label="x" value={text} />
      <NumberRow label="text reversed" value={[...text].reverse().join('')} />
      <p>The text copy holds one character per digit, which is the memory this visualizer avoids.</p>
    </>;
  }
  if (id === 'full-reversal') {
    const reversed = [...String(FULL_REVERSAL_EXAMPLE)].reverse().join('');
    return <div style={figureStyle}>
      <NumberRow label="x" value={FULL_REVERSAL_EXAMPLE} />
      <NumberRow label="reversed" value={reversed} />
      <output>{Number(reversed) > INT_MAX ? `The reversed value is above ${INT_MAX}, so it overflows.` : 'The reversed value fits in 32 bits.'}</output>
    </div>;
  }
  if (id === 'pairwise-digits') return <>
    <Mirror value={edgeExamples.oddLength} />
    <p>{`Each pair costs one comparison of two digits, and the ${oddDigits} digits form two pairs and a middle.`}</p>
  </>;
  if (id === 'chosen-strategy') return <>
    <Halves value={edgeExamples.oddLength} />
    <p>{`The loop made ${moveCount(edgeExamples.oddLength)} moves for ${oddDigits} digits.`}</p>
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (id !== undefined) return <p role="status">This input does not reach this phase, so the step is skipped.</p>;
  return null;
}
