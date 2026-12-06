// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace, INT_MIN, INT_MAX } from './algorithm';
import { edgeSceneInputs, edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const UPPER_LIMIT = Math.trunc(INT_MAX / 10);
const LOWER_LIMIT = Math.trunc(INT_MIN / 10);

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const column = { display: 'grid', gap: 8, justifyItems: 'center' };
const cell = hot => ({
  minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
  background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
});

// The digits of x, left to right. The highlighted digit is the one at index "at" (the digit popped first is the last one).
function DigitRow({ x, at = -1, label }) {
  const text = String(Math.abs(x));
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
    {x < 0 && <span style={cell(false)}>-</span>}
    {[...text].map((digit, index) => <span key={index} style={cell(index === at)}>{digit}</span>)}
  </div>;
}

// The digit string of x reversed, keeping the sign in front, as an unbounded number and as text.
function reversedText(x) {
  const sign = x < 0 ? '-' : '';
  const digits = [...String(Math.abs(x))].reverse().join('');
  return { sign, digits, value: Number(sign + digits) };
}

// Input digits on top, reversed digits below, and the answer after the 32-bit check.
function ReverseSplit({ x }) {
  const text = String(Math.abs(x));
  const reversed = reversedText(x);
  const { result } = buildTrace(x);
  return <figure aria-label={`Digits of ${x} reversed`} style={column}>
    <DigitRow x={x} at={text.length - 1} label="Digits of the input" />
    <span aria-hidden="true">reverse the order ↓</span>
    <div aria-label="Reversed digits" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center' }}>
      {reversed.sign && <span style={cell(false)}>{reversed.sign}</span>}
      {[...reversed.digits].map((digit, index) => <span key={index} style={cell(index === 0)}>{digit}</span>)}
    </div>
    <figcaption>Unbounded reversal: {reversed.sign}{reversed.digits}. Answer after the 32-bit check: {result}.</figcaption>
  </figure>;
}

// Position of a value on the 32-bit range, clamped to the ends of the bar.
function pct(value) {
  return Math.min(100, Math.max(0, ((value - INT_MIN) / (INT_MAX - INT_MIN)) * 100));
}

// The signed 32-bit range as a bar. Marks sit above (row 0) or below (row 1) so close values stay readable.
function BoundsLine({ marks }) {
  return <div aria-label="32-bit range" style={{ position: 'relative', height: 76, width: '100%', maxWidth: 520, margin: '12px auto 8px' }}>
    <div style={{ position: 'absolute', top: 30, left: 0, right: 0, height: 8, borderRadius: 4, background: 'var(--surface2)', border: '1px solid var(--border)' }} />
    {marks.map(mark => {
      const beyond = mark.value > INT_MAX || mark.value < INT_MIN;
      const label = `${mark.label}${beyond ? ' (beyond range)' : ''}`;
      const dot = <span style={{ display: 'block', width: 12, height: 12, margin: '2px auto', borderRadius: 6, background: mark.hot ? 'var(--primary)' : 'var(--text)' }} />;
      return <span key={mark.label} style={{
        position: 'absolute', left: `${pct(mark.value)}%`, transform: 'translateX(-50%)', top: mark.row ? 46 : 0,
        textAlign: 'center', fontFamily: 'monospace', fontSize: 12, whiteSpace: 'nowrap', color: 'var(--text)',
      }}>
        {mark.row ? null : label}
        {dot}
        {mark.row ? label : null}
      </span>;
    })}
    <small style={{ position: 'absolute', bottom: 0, left: 0, right: 0, textAlign: 'center' }}>
      {INT_MIN} to {INT_MAX}
    </small>
  </div>;
}

// Each pop and the push or stop that follows it, taken from the trace of x.
function PopPushTrack({ x }) {
  const { frames } = buildTrace(x);
  const rows = frames.flatMap((frame, index) => {
    if (frame.phase !== 'pop') return [];
    const outcome = frames.slice(index + 1).find(next => next.phase === 'push' || next.phase === 'done');
    const stopped = outcome?.phase === 'done';
    return [{ digit: frame.digit, left: frame.x, res: stopped ? frame.res : outcome?.res ?? frame.res, stopped }];
  });
  if (!rows.length) return <p>No digits are popped for this input.</p>;
  return <table aria-label="Pop and push steps" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '8px auto' }}>
    <thead><tr>
      <th style={{ padding: '2px 8px' }}>Step</th>
      <th style={{ padding: '2px 8px' }}>Digit popped</th>
      <th style={{ padding: '2px 8px' }}>x left</th>
      <th style={{ padding: '2px 8px' }}>res after</th>
    </tr></thead>
    <tbody>{rows.map((row, index) => <tr key={index} style={row.stopped ? { color: 'var(--primary)' } : undefined}>
      <td style={{ padding: '2px 8px', textAlign: 'center' }}>{index + 1}</td>
      <td style={{ padding: '2px 8px', textAlign: 'center' }}>{row.digit}</td>
      <td style={{ padding: '2px 8px', textAlign: 'center' }}>{row.left}</td>
      <td style={{ padding: '2px 8px', textAlign: 'center' }}>{row.stopped ? `stopped at ${row.res}, return 0` : row.res}</td>
    </tr>)}</tbody>
  </table>;
}

// Trace beat for the implementation scenes: the state after this operation, with the digits and the bound.
function TraceState({ step }) {
  const marks = [{ label: `res ${step.res}`, value: step.res, hot: true, row: 0 }, { label: 'zero', value: 0, row: 1 }];
  if (step.limit !== null && step.limit !== undefined) marks.push({ label: `limit ${step.limit}`, value: step.limit, row: 1 });
  return <div style={column}>
    <p><strong>{step.message}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Current state">
      <span style={chip}>x = {step.x}</span>
      <span style={chip}>digit = {step.digit ?? '·'}</span>
      <span style={chip}>res = {step.res}</span>
    </div>
    <DigitRow x={step.x} label="Digits of x still to pop" />
    <small>Digits built so far:</small>
    <DigitRow x={step.res} label="Digits of res" />
    <BoundsLine marks={marks} />
    {step.limit !== null && step.limit !== undefined && <small>limit {step.limit}</small>}
  </div>;
}

// One scene for an edge input: its digits, its reversal against the range, and its answer.
function EdgeScene({ x }) {
  const reversed = reversedText(x);
  return <>
    <ReverseSplit x={x} />
    <BoundsLine marks={[{ label: `reversed ${reversed.value}`, value: reversed.value, hot: true, row: 0 }, { label: 'zero', value: 0, row: 1 }]} />
  </>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: one signed 32-bit integer x. Output: the digits of x reversed, keeping the sign, or 0 when the reversed value is out of range.</p>
    <ReverseSplit x={run?.input?.x ?? edgeExamples.negative} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run?.result ?? 0)}</output>
    <ReverseSplit x={run?.input?.x ?? edgeExamples.negative} />
  </>;
  if (id === 'rule-reverse-digits') return <>
    <p>Reversal keeps the sign and moves digits from the right end to the left end.</p>
    <ReverseSplit x={edgeExamples.negative} />
  </>;
  if (id === 'alt-text-reverse') return <>
    <p>This approach is one option for the same answer. It is compared with the others in the next scenes.</p>
    <ReverseSplit x={edgeExamples.overflow} />
    <BoundsLine marks={[{ label: 'parsed value', value: reversedText(edgeExamples.overflow).value, hot: true, row: 0 }]} />
  </>;
  if (id === 'alt-wide-integer') return <>
    <p>This approach is one option for the same answer. It is compared with the others in the next scenes.</p>
    <ReverseSplit x={edgeExamples.overflow} />
    <BoundsLine marks={[{ label: 'full reversal', value: reversedText(edgeExamples.overflow).value, hot: true, row: 0 }]} />
  </>;
  if (id === 'alt-checked-pop-push') return <>
    <p>This approach is one option for the same answer. It is compared with the others in the next scenes.</p>
    <PopPushTrack x={edgeExamples.overflow} />
  </>;
  if (id === 'chosen-strategy') return <>
    <p>The visualizer runs pop-and-push with a bound check before every push.</p>
    <PopPushTrack x={run?.input?.x ?? edgeExamples.trailingZero} />
  </>;
  if (id === 'intuition-last-digit') return <>
    <p>Worked example: each digit is peeled off and appended.</p>
    <DigitRow x={edgeExamples.trailingZero} at={String(Math.abs(edgeExamples.trailingZero)).length - 1} label="Digits of 4050" />
    <span aria-hidden="true">last digit is the remainder; x / 10 drops it ↓</span>
    <DigitRow x={Math.trunc(edgeExamples.trailingZero / 10)} label="x after the pop" />
  </>;
  if (id === 'intuition-check-before-push') {
    const checks = buildTrace(edgeExamples.overflow).frames.filter(frame => frame.phase === 'check_max');
    const last = checks[checks.length - 1];
    return <>
      <p>Worked example: the upper check compares res with the largest value that can still be multiplied by 10.</p>
      <BoundsLine marks={[
        { label: `res ${last?.res ?? 0}`, value: last?.res ?? 0, hot: true, row: 0 },
        { label: `limit ${UPPER_LIMIT}`, value: UPPER_LIMIT, row: 1 },
      ]} />
    </>;
  }
  if (id === 'intuition-sign-bounds') return <>
    <p>The two limits below are not symmetric around zero.</p>
    <BoundsLine marks={[
      { label: `upper ${UPPER_LIMIT}`, value: UPPER_LIMIT, row: 0 },
      { label: `lower ${LOWER_LIMIT}`, value: LOWER_LIMIT, row: 1 },
    ]} />
  </>;
  if (edgeSceneInputs[id] !== undefined) return <>
    <p>Example for this edge case:</p>
    <EdgeScene x={edgeSceneInputs[id]} />
  </>;
  if (beat?.step) return <TraceState step={beat.step} />;
  if (beat?.narration) return <p role="status">{beat.narration}</p>;
  return null;
}
