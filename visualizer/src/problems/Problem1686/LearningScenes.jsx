// Scenes for the guided story. Pictures and text come from the same run the walkthrough uses.
import { edgeExampleFor, getLearningSteps } from './learningSteps.js';
import { buildTrace } from './algorithm.js';

export { getLearningSteps };

const OUTCOME = { 1: 'Alice wins', '-1': 'Bob wins', 0: 'Tie' };
const IMPLEMENTATION = ['total', 'sort', 'take', 'score', 'done'];

// Stones as chips in ranking order. Each chip shows its combined value, its owner once taken, and a ring on the stone played this frame.
function RankedStones({ order, total, taken, current }) {
  if (!order) {
    return <div aria-label="Combined values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
      {total.map((sum, stone) => <span key={stone} style={chip(false, null)}>
        <small>stone {stone}</small><strong>{sum}</strong>
      </span>)}
    </div>;
  }
  const takenBy = new Map(taken.map(t => [t.stone, t.player]));
  return <ol aria-label="Ranking by combined value" style={{ listStyle: 'none', padding: 0, margin: '8px 0', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {order.map((stone, turn) => <li key={stone} style={chip(stone === current, takenBy.get(stone) ?? null)}>
      <small>turn {turn + 1}</small>
      <strong>stone {stone}</strong>
      <small>sum {total[stone]}</small>
      <small>{takenBy.get(stone) ?? 'open'}</small>
    </li>)}
  </ol>;
}

function chip(isNow, player) {
  return {
    minWidth: 74, padding: '6px 8px', borderRadius: 8, textAlign: 'center', fontFamily: 'monospace',
    boxSizing: 'border-box', display: 'inline-flex', flexDirection: 'column', listStyle: 'none',
    border: `2px solid ${isNow ? 'var(--primary)' : 'var(--border)'}`,
    background: player === 'Alice' ? 'var(--primary)' : player === 'Bob' ? 'var(--surface2)' : 'var(--surface)',
    color: player === 'Alice' ? 'var(--on-primary, #fff)' : 'var(--text)',
  };
}

// Each score is a bar scaled to the larger total, so the lead is visible during play.
function ScoreBars({ aliceSum, bobSum }) {
  const max = Math.max(1, aliceSum, bobSum);
  return <div aria-label="Score bars" style={{ display: 'grid', gap: 6, fontFamily: 'monospace', margin: '8px 0' }}>
    <div>Alice <span style={{ display: 'inline-block', height: 10, width: `${(aliceSum / max) * 70}%`, background: 'var(--primary)', verticalAlign: 'middle' }} /> {aliceSum}</div>
    <div>Bob <span style={{ display: 'inline-block', height: 10, width: `${(bobSum / max) * 70}%`, background: 'var(--text-muted, var(--text))', verticalAlign: 'middle' }} /> {bobSum}</div>
  </div>;
}

function StoneTable({ alice, bob, total, takenBy, current }) {
  return <table className="guided-table">
    <thead><tr><th>Stone</th><th>Alice</th><th>Bob</th>{total && <th>Combined</th>}{takenBy && <th>Taken by</th>}</tr></thead>
    <tbody>{alice.map((a, i) => <tr key={i} style={{ background: i === current ? 'var(--surface2)' : undefined }}>
      <td>{i}</td><td>{a}</td><td>{bob[i]}</td>
      {total && <td>{total[i]}</td>}
      {takenBy && <td>{takenBy.get(i) ?? '-'}</td>}
    </tr>)}</tbody>
  </table>;
}

// Board for one frame: ranking, the table with ownership, and the running totals.
function FrameBoard({ run, snapshot }) {
  const { alice, bob } = run.input;
  const { total, taken, aliceSum, bobSum, current, order } = snapshot;
  const takenBy = new Map(taken.map(t => [t.stone, t.player]));
  return <>
    <RankedStones order={order} total={total} taken={taken} current={current} />
    <StoneTable alice={alice} bob={bob} total={total} takenBy={takenBy} current={current} />
    <ScoreBars aliceSum={aliceSum} bobSum={bobSum} />
  </>;
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run });
  const narration = beats[0]?.narration ?? '';
  const example = edgeExampleFor(scene.id);

  if (example) {
    const trace = buildTrace({ alice: example.alice, bob: example.bob });
    const last = trace.frames.at(-1).snapshot;
    return <>
      <p>{narration}</p>
      <p><strong>{example.label}</strong>: {OUTCOME[trace.result]} (result {trace.result}).</p>
      <FrameBoard run={{ input: example }} snapshot={last} />
    </>;
  }

  if (run && IMPLEMENTATION.includes(scene.id)) {
    if (!beats.length) return <p>{narration}</p>;
    return <>
      {beats.map((beat, i) => <div key={i}>
        <p role="status">{beat.narration}</p>
        {beat.step?.snapshot && <FrameBoard run={run} snapshot={beat.step.snapshot} />}
      </div>)}
    </>;
  }

  if (run && scene.id === 'input-output') return <>
    <p>{narration}</p>
    <StoneTable alice={run.input.alice} bob={run.input.bob} />
  </>;

  return <>
    <p>{narration}</p>
    {run && <StoneTable alice={run.input.alice} bob={run.input.bob} total={run.frames[0].snapshot.total} />}
  </>;
}
