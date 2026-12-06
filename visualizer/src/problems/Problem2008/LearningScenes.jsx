// Scenes for the guided story. Requirement scenes show their authored example; implementation scenes draw the road and its DP totals from the trace frame.
import { edgeExamples, getLearningSteps } from './learningSteps';
import { buildTrace } from './algorithm';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' };

// The rides as chips, with the answer the example produces.
function RideExample({ example }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Rides in this example">
      {example.rides.map(([s, e, tip], i) => <span key={i} style={chip}>{s} → {e}, tip {tip}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Answer: ${result}`}</output>
  </div>;
}

// A road from point 0 to n. Each ride is drawn as an arc over its span, the current point is marked,
// rides ending here are outlined, and the best total is written above each reached point.
function Road({ n, rides, x, best, chosen }) {
  const left = p => `${(p / Math.max(1, n)) * 100}%`;
  const width = (s, e) => `${((e - s) / Math.max(1, n)) * 100}%`;
  return <div aria-label="Road with rides" style={{ position: 'relative', width: '100%', height: 150, margin: '8px 0' }}>
    {rides.map(([s, e, tip], i) => {
      const isChosen = chosen && chosen[0] === s && chosen[1] === e;
      const endsHere = e === x;
      return <div key={i} title={`ride ${s} to ${e}, tip ${tip}`} style={{
        position: 'absolute', left: left(s), width: width(s, e), top: 8 + (i % 3) * 14, height: 10,
        borderRadius: 5, boxSizing: 'border-box',
        background: isChosen ? 'var(--primary)' : 'var(--surface2)',
        border: endsHere ? '2px solid var(--primary)' : '1px solid var(--border)',
      }}>
        <span style={{ position: 'absolute', left: 0, top: -14, fontSize: 10, color: 'var(--text-muted)' }}>{s}→{e} (+{tip})</span>
      </div>;
    })}
    <div style={{ position: 'absolute', top: 96, left: 0, right: 0, height: 2, background: 'var(--border)' }} />
    {Array.from({ length: n + 1 }, (_, p) => p).map(p => {
      const reached = p <= x;
      const current = p === x;
      return <div key={p} style={{ position: 'absolute', left: left(p), top: 90, transform: 'translateX(-50%)', textAlign: 'center' }}>
        <div style={{ fontSize: 10, fontFamily: 'monospace', color: reached ? 'var(--text)' : 'var(--text-muted)', fontWeight: current ? 700 : 400 }}>
          {reached ? best[p] : ''}
        </div>
        <div style={{
          width: 12, height: 12, margin: '2px auto', borderRadius: 6,
          background: current ? 'var(--primary)' : reached ? 'var(--surface2)' : 'var(--surface)',
          border: '1px solid var(--border)',
        }} />
        <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{p}</div>
      </div>;
    })}
    {x !== undefined && x !== null && <span aria-label={`Current point ${x}`} style={{ position: 'absolute', left: left(x), top: 122, transform: 'translateX(-50%)', fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>x = {x}</span>}
  </div>;
}

// The beat for one trace frame: the road, the totals, and the arithmetic of the ride when one sets the total.
function StepState({ step }) {
  const { n, rides, x, best, chosen } = step.snapshot;
  let arithmetic = null;
  if (chosen) {
    const [s, e] = chosen;
    const ride = rides.find(([rs, re]) => rs === s && re === e);
    const tip = ride ? ride[2] : 0;
    arithmetic = `best[${s}] + (${e} - ${s}) + tip = ${best[s]} + ${e - s} + ${tip} = ${best[e]}`;
  }
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Road n={n} rides={rides} x={x} best={best} chosen={chosen} />
    {chosen && <output aria-label="Ride taken">{`Ride ${chosen[0]} → ${chosen[1]} sets the total at point ${x}: ${arithmetic}.`}</output>}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: a road length n and rides [start, end, tip]. Output: the largest total you can earn.</p>
    {run && <div style={row} aria-label="Rides in the current input">{run.input.rides.map(([s, e, tip], i) => <span key={i} style={chip}>{s} → {e}, tip {tip}</span>)}</div>}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : ''}</output>
  </>;
  if (id === 'pay-rule') return <>
    <p>{getLearningSteps({ scene, run }).at(-1).narration}</p>
    <RideExample example={{ n: 10, rides: [[1, 10, 20]] }} />
  </>;
  if (id === 'no-overlap-rule') return <>
    <p>{getLearningSteps({ scene, run }).at(-1).narration}</p>
    <RideExample example={edgeExamples.overlap} />
  </>;
  if (id === 'edge-invalid-ride') return <p role="note">{getLearningSteps({ scene, run }).at(-1).narration}</p>;
  if (EDGE_SCENES.has(id)) return <>
    <p>{getLearningSteps({ scene, run }).at(-1).narration}</p>
    <RideExample example={edgeExamples[EDGE_KEY[id]]} />
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.narration) return <p>{beat.narration}</p>;
  return null;
}

const EDGE_KEY = {
  'edge-meet-at-point': 'meet',
  'edge-long-ride': 'long',
  'edge-start-not-one': 'lateStart',
  'edge-overlap': 'overlap',
  'edge-zero-tip': 'zeroTip',
  'edge-adjacent': 'adjacent',
};
const EDGE_SCENES = new Set(Object.keys(EDGE_KEY));
