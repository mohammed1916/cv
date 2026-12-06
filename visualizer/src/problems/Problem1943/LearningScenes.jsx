// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { buildTrace } from './algorithm';
import { edgeExamples, edgeAnswers } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

const pieces = list => list.length ? list.map(([s, e, m]) => `[${s}, ${e}) = ${m}`).join('  ') : 'none';

// Segments as chips, then the painting the sweep returns for them.
function Example({ segments, answer }) {
  const result = buildTrace({ segments }).result;
  const matches = JSON.stringify(result) === JSON.stringify(answer ?? result);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Segments">
      {segments.map(([s, e, c], i) => <span key={i} style={chip}>[{s}, {e}, {c}]</span>)}
    </div>
    <output aria-label="Painting for this example">{`Painting: ${pieces(result)}${matches ? '' : ' (check failed)'}`}</output>
  </div>;
}

// Number line for the sweep: one bar per segment, the current stretch shaded, and the pieces written so far below.
function NumberLine({ segments, left, right, painting }) {
  const lo = Math.min(...segments.map(s => s[0]));
  const hi = Math.max(...segments.map(s => s[1]));
  const W = 480, pad = 20, rowH = 22;
  const x = v => pad + (v - lo) / (hi - lo) * (W - 2 * pad);
  const pieceY = 20 + segments.length * rowH + 14;
  const H = pieceY + 26;
  const active = left !== null && right !== null ? segments.filter(([s, e]) => s <= left && right <= e) : [];
  return <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W }} role="img" aria-label="Number line sweep">
    {left !== null && right !== null && <rect x={x(left)} y={4} width={Math.max(2, x(right) - x(left))} height={H - 8} fill="var(--surface2)" stroke="var(--border)" />}
    {segments.map(([s, e, c], i) => {
      const on = active.includes(segments[i]);
      return <g key={i}>
        <line x1={x(s)} x2={x(e)} y1={24 + i * rowH} y2={24 + i * rowH} stroke={on ? 'var(--text)' : 'var(--border)'} strokeWidth={on ? 6 : 3} />
        <text x={x(s)} y={18 + i * rowH} fontSize={10} fill="var(--text)">{`colour ${c}`}</text>
      </g>;
    })}
    <line x1={pad} x2={W - pad} y1={pieceY - 6} y2={pieceY - 6} stroke="var(--border)" />
    {painting.map(([s, e, m], i) => <g key={`${s}-${e}-${i}`}>
      <rect x={x(s)} y={pieceY} width={Math.max(2, x(e) - x(s))} height={12} fill="var(--text)" opacity={0.25 + Math.min(m, 9) / 12} />
      <text x={x(s)} y={pieceY + 24} fontSize={10} fill="var(--text)">{`${s}-${e}: ${m}`}</text>
    </g>)}
    {[...new Set(segments.flatMap(([s, e]) => [s, e]))].map(v => <text key={v} x={x(v)} y={H - 1} fontSize={8} textAnchor="middle" fill="var(--text)">{v}</text>)}
  </svg>;
}

// Trace beat for implementation scenes: the state after this frame.
function StepState({ step, segments }) {
  const { left, right, total, painting = [], result } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {step.phase === 'sweep' && left !== null && <small>stretch [{left}, {right}) · running total {total}</small>}
    {step.phase === 'sweep' && segments && <NumberLine segments={segments} left={left} right={right} painting={painting} />}
    <div style={row} aria-label="Pieces so far">
      {painting.length ? painting.map(([s, e, m]) => <span key={`${s}-${e}`} style={chip}>[{s}, {e}) = {m}</span>) : <em>no pieces yet</em>}
    </div>
    {result !== undefined && <output aria-label="Result">{`Answer: ${JSON.stringify(result)}`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a JSON array of [start, end, colour] segments, with one to six segments on a line from 1 to 20. Output: the painted pieces, each with its mixed colour sum.</p>
    <Example segments={run ? run.input.segments : edgeExamples.equalSums} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? pieces(run.result) : 'none'}</output>
  </>;
  if (id === 'edge-equal-sums') return <>
    <p>Colours 2 and 3 together make the same total as colour 5 alone, so the stretches merge.</p>
    <Example segments={edgeExamples.equalSums} answer={edgeAnswers.equalSums} />
  </>;
  if (id === 'edge-single-segment') return <>
    <p>One segment, one piece, with its own colour.</p>
    <Example segments={edgeExamples.single} answer={edgeAnswers.single} />
  </>;
  if (id === 'edge-shared-endpoints') return <>
    <p>Two segments with the same endpoints add their colours over the whole interval.</p>
    <Example segments={edgeExamples.sharedEnds} answer={edgeAnswers.sharedEnds} />
  </>;
  if (id === 'edge-gap') return <>
    <p>The stretch from 3 to 5 is not covered, so it has no piece.</p>
    <Example segments={edgeExamples.gap} answer={edgeAnswers.gap} />
  </>;
  if (id === 'edge-touching') return <>
    <p>The segments meet at 4 without overlapping, so 4 starts the second piece.</p>
    <Example segments={edgeExamples.touching} answer={edgeAnswers.touching} />
  </>;
  if (id === 'edge-unit-length') return <>
    <p>The segment [3, 4) is one unit long, and it still forms its own piece.</p>
    <Example segments={edgeExamples.unitLength} answer={edgeAnswers.unitLength} />
  </>;
  if (id === 'edge-distinct-colours') return <p role="note">Two segments with the same colour are rejected by the input check before the trace starts.</p>;
  if (id === 'edge-limits') return <p role="note">More than six segments, a coordinate outside 1 to 20, or a colour outside 1 to 9 is rejected before the trace starts.</p>;
  if (id === 'running-sum' || id === 'boundaries-only' || id === 'merge-rule') return <Example segments={edgeExamples.equalSums} answer={edgeAnswers.equalSums} />;
  if (id === 'chosen-strategy') return <p>Sort the endpoints, then sweep them once, keeping a running total.</p>;
  if (beat?.step) return <StepState step={beat.step} segments={run?.input.segments} />;
  return null;
}
