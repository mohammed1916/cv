// Scenes for the guided story. Pictures are drawn from the run input, the arc split and the trace frames.
import { edgeExamples, arcs } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const BAR_MAX = 110;

const chip = on => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: '1px solid var(--border)',
  background: on ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
});

// One column per edge, height proportional to its length. The edges picked by `on` are filled with the primary colour.
// `edge` outlines the edge the current trace step reads.
function EdgeBars({ input, on, edge = -1, label = 'Edge lengths around the loop' }) {
  const { distance } = input;
  const max = Math.max(1, ...distance);
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, justifyContent: 'center', minHeight: BAR_MAX + 40 }}>
      {distance.map((length, i) => <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 2, width: 34 }}>
        <span style={{ fontFamily: 'monospace', fontSize: '0.8em' }}>{length}</span>
        <div style={{
          width: 26, height: Math.max(2, Math.round(length / max * BAR_MAX)), borderRadius: 4,
          border: i === edge ? '2px solid var(--text)' : '1px solid var(--border)',
          background: on(i) ? 'var(--primary)' : 'var(--surface2)',
        }} />
        <span style={{ fontFamily: 'monospace', fontSize: '0.75em' }}>e{i}</span>
      </div>)}
    </div>
    <figcaption>Edge i joins stop i to the next stop around the loop. Filled edges are the ones counted.</figcaption>
  </figure>;
}

// The forward arc (lower stop to higher stop) as a predicate over edge indices.
function forwardOn({ lo, hi }) {
  return i => i >= lo && i < hi;
}

// Horizontal bars for the sums being compared. The rows marked hot are the ones that matter for the answer.
function SumBars({ rows }) {
  const max = Math.max(1, ...rows.map(row => row.value));
  return <div aria-label="Sum comparison" style={{ display: 'grid', gap: 6, margin: '8px 0' }}>
    {rows.map(row => <div key={row.label} style={{ display: 'grid', gridTemplateColumns: '9em 1fr 3em', gap: 8, alignItems: 'center' }}>
      <span>{row.label}</span>
      <div style={{
        height: 14, width: `${row.value / max * 100}%`, minWidth: 2, borderRadius: 4,
        border: '1px solid var(--border)', background: row.hot ? 'var(--primary)' : 'var(--surface2)',
      }} />
      <output>{row.value}</output>
    </div>)}
  </div>;
}

// The lengths read in one pass, shown as chips followed by their sum.
function PassChips({ label, lengths, sum, on }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', margin: '6px 0' }}>
    <span>{label}:</span>
    {lengths.map((length, i) => <span key={i} style={chip(on)}>{length}</span>)}
    {!lengths.length && <small>no edges</small>}
    <span>sum <output>{sum}</output></span>
  </div>;
}

// Prefix sums p0 to pn over the loop. The two stops are highlighted, and their difference is the forward arc.
function PrefixRow({ distance, lo, hi }) {
  const prefix = [0];
  distance.forEach((length, i) => prefix.push(prefix[i] + length));
  return <div aria-label="Prefix sums" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {prefix.map((value, k) => {
      const hot = k === lo || k === hi;
      return <span key={k} style={{
        minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
        background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}><small>p{k}</small><br />{value}</span>;
    })}
  </div>;
}

function Answer({ input }) {
  const { forward, other, result } = arcs(input);
  return <output aria-label="Arc lengths">{`Forward ${forward}, other ${other}, shorter ${result}`}</output>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = beat?.narration ? <p>{beat.narration}</p> : null;

  if (id === 'expected-answer') return <>
    {narration}
    <output aria-label="Expected answer">{run?.result}</output>
    {run && <EdgeBars input={run.input} on={(() => {
      const { forward, other, lo, hi } = arcs(run.input);
      const takeForward = forward <= other;
      return i => (i >= lo && i < hi) === takeForward;
    })()} label="Shorter arc highlighted" />}
  </>;

  if (id === 'input-output') return <>
    {narration}
    {run && <EdgeBars input={run.input} on={() => false} />}
    {run && <p>Stops {run.input.start} and {run.input.destination} are the two ends of the route.</p>}
  </>;

  if (id === 'two-arcs-rule') {
    if (!run) return narration;
    const { forward, other, total, lo, hi } = arcs(run.input);
    return <>
      {narration}
      <EdgeBars input={run.input} on={forwardOn({ lo, hi })} label="Two arcs of the loop" />
      <p>Filled edges are the forward arc ({forward}). The rest are the other arc ({other}). Together they make the loop total {total}.</p>
    </>;
  }

  if (id === 'shorter-rule') {
    if (!run) return narration;
    const { forward, other, result } = arcs(run.input);
    return <>
      {narration}
      <SumBars rows={[
        { label: 'Forward arc', value: forward, hot: forward === result },
        { label: 'Other arc', value: other, hot: other === result },
      ]} />
      <output aria-label="Shorter arc">{`Answer ${result}`}</output>
    </>;
  }

  if (id === 'one-arc-enough') {
    if (!run) return narration;
    const { lo, hi, forward } = arcs(run.input);
    return <>
      {narration}
      <EdgeBars input={run.input} on={forwardOn({ lo, hi })} label="Edges read for one arc" />
      <p>One pass reads {hi - lo} of {run.input.distance.length} edges, giving {forward}.</p>
    </>;
  }

  if (id === 'loop-total-gives-other') {
    if (!run) return narration;
    const { total, forward, other } = arcs(run.input);
    return <>
      {narration}
      <SumBars rows={[
        { label: 'Loop total', value: total, hot: false },
        { label: 'Forward arc', value: forward, hot: false },
        { label: 'Other arc', value: other, hot: true },
      ]} />
      <output aria-label="Subtraction">{`${total} minus ${forward} equals ${other}`}</output>
    </>;
  }

  if (id === 'subtraction-is-exact') {
    if (!run) return narration;
    const { total, forward, other, lo, hi } = arcs(run.input);
    return <>
      {narration}
      <EdgeBars input={run.input} on={i => !forwardOn({ lo, hi })(i)} label="Edges left after removing the forward arc" />
      <output aria-label="Exact remainder">{`${total} minus ${forward} is ${other}, with every edge counted once`}</output>
    </>;
  }

  if (edgeExamples[id]) {
    const example = edgeExamples[id];
    const { forward, other, result, lo, hi } = arcs(example);
    const takeForward = forward <= other;
    return <>
      {narration}
      <EdgeBars input={example} on={i => (i >= lo && i < hi) === takeForward} label="Edge case lengths" />
      <SumBars rows={[
        { label: 'Forward arc', value: forward, hot: forward === result },
        { label: 'Other arc', value: other, hot: other === result },
      ]} />
      <Answer input={example} />
    </>;
  }

  if (id === 'sum-both-arcs') {
    if (!run) return narration;
    const { distance } = run.input;
    const { lo, hi, forward, other } = arcs(run.input);
    const inForward = distance.map((_, i) => i >= lo && i < hi);
    return <>
      {narration}
      <PassChips label="Pass 1, forward arc" lengths={distance.filter((_, i) => inForward[i])} sum={forward} on />
      <PassChips label="Pass 2, other arc" lengths={distance.filter((_, i) => !inForward[i])} sum={other} on={false} />
    </>;
  }

  if (id === 'total-minus-arc') {
    if (!run) return narration;
    const { distance } = run.input;
    const { lo, hi, forward, other, total } = arcs(run.input);
    return <>
      {narration}
      <PassChips label="Whole loop" lengths={distance} sum={total} on={false} />
      <PassChips label="Forward arc" lengths={distance.slice(lo, hi)} sum={forward} on />
      <output aria-label="Remainder">{`${total} minus ${forward} is ${other}`}</output>
    </>;
  }

  if (id === 'prefix-sums') {
    if (!run) return narration;
    const { lo, hi, forward } = arcs(run.input);
    return <>
      {narration}
      <PrefixRow distance={run.input.distance} lo={lo} hi={hi} />
      <output aria-label="Prefix difference">{`p${hi} minus p${lo} is ${forward}`}</output>
    </>;
  }

  if (id === 'chosen-strategy') {
    if (!run) return narration;
    const loopReads = run.frames.filter(frame => frame.phase === 'circle').length;
    const forwardReads = run.frames.filter(frame => frame.phase === 'forward').length;
    return <>
      {narration}
      <SumBars rows={[
        { label: 'Loop pass reads', value: loopReads, hot: true },
        { label: 'Forward pass reads', value: forwardReads, hot: true },
      ]} />
      <p>Total reads are {loopReads + forwardReads} for {run.input.distance.length} edges.</p>
    </>;
  }

  if (beat?.step) {
    const { snapshot } = beat.step;
    return <>
      <p><strong>{beat.step.message}</strong></p>
      <EdgeBars input={run.input} on={forwardOn({ lo: snapshot.lo, hi: snapshot.hi })} edge={snapshot.edge} label="Trace step on the loop" />
      <output aria-label="Route totals">{`Loop ${snapshot.total} · forward ${snapshot.forward}${snapshot.other !== undefined ? ` · other ${snapshot.other}` : ''}`}</output>
    </>;
  }

  if (run) return <>
    {narration}
    <EdgeBars input={run.input} on={forwardOn(arcs(run.input))} />
  </>;
  return narration;
}
