// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
export { getLearningSteps } from './learningSteps.js'

const PHASE_OF_SCENE = { 'phase-base': 'base', 'phase-choose': 'choose', 'phase-done': 'done' }

// The stones in a row. Stones inside the interval still in play are highlighted; a removed end is struck through.
function StoneRow({ values, interval, removed = null }) {
  return <div className="guided-learning__pieces" aria-label="Stones in the row">
    {values.map((value, k) => {
      const inPlay = interval && k >= interval[0] && k <= interval[1];
      const isRemoved = removed === k;
      return <span key={k} className="guided-learning__piece"
        data-tone={inPlay && !isRemoved ? 'g1' : undefined}
        style={{ textDecoration: isRemoved ? 'line-through' : undefined, opacity: inPlay || !interval ? 1 : 0.4 }}>
        {k}: {value}
      </span>;
    })}
  </div>;
}

// The interval table. Only the cells on or above the diagonal hold values; the active cell is marked.
function ScoreTable({ table, interval }) {
  return <table className="guided-table" aria-label="Interval scores">
    <thead><tr><th>i \ j</th>{table.map((_, j) => <th key={j}>{j}</th>)}</tr></thead>
    <tbody>{table.map((row, i) => <tr key={i}>
      <th>{i}</th>
      {row.map((value, j) => <td key={j} data-active={interval && interval[0] === i && interval[1] === j ? 'true' : undefined}>
        {j >= i ? value : ''}
      </td>)}
    </tr>)}</tbody>
  </table>;
}

// One choose frame: the two removals side by side, each with the remaining range, its sum, and the opponent's best reply.
function RemovalChoice({ snapshot }) {
  const { stones, prefix, table, interval, takeLeft, takeRight } = snapshot;
  const [i, j] = interval;
  const leftSum = prefix[j + 1] - prefix[i + 1];
  const rightSum = prefix[j] - prefix[i];
  const oppLeft = table[i + 1][j];
  const oppRight = table[i][j - 1];
  const kept = Math.max(takeLeft, takeRight);
  const option = (label, removed, range, sum, opp, net, winning) => <div aria-label={label} style={{
    flex: '1 1 220px', border: '1px solid var(--border)', borderRadius: 8, padding: 8,
    background: winning ? 'var(--surface-2, var(--surface))' : 'var(--surface)',
  }}>
    <p><strong>{label}</strong></p>
    <StoneRow values={stones} interval={interval} removed={removed} />
    <p>Remaining {range}: sum <output>{sum}</output></p>
    <p>Opponent's best on that row: <output>{opp}</output></p>
    <p>Net gain: {sum} minus {opp} = <output>{net}</output>{winning ? ' (kept)' : ''}</p>
  </div>;
  return <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    {option('Remove the left stone', i, `${i + 1}..${j}`, leftSum, oppLeft, takeLeft, takeLeft >= takeRight)}
    {option('Remove the right stone', j, `${i}..${j - 1}`, rightSum, oppRight, takeRight, takeRight > takeLeft)}
  </div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const phase = PHASE_OF_SCENE[id];
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase);
    const latest = frames.at(-1);
    if (!latest) return <p role="status">No {phase} step runs for this input.</p>;
    if (phase === 'choose') return <>
      <StoneRow values={run.input} interval={latest.snapshot.interval} />
      <RemovalChoice snapshot={latest.snapshot} />
      <ScoreTable table={latest.snapshot.table} interval={latest.snapshot.interval} />
    </>;
    return <>
      <StoneRow values={run.input} interval={latest.snapshot.interval} />
      <ScoreTable table={latest.snapshot.table} interval={latest.snapshot.interval} />
    </>;
  }
  if (id === 'algorithm-trace') return null;
  if (id === 'chosen-interval-table' || id === 'alt-interval-table') {
    const last = run.frames.at(-1);
    return <ScoreTable table={last.snapshot.table} interval={last.snapshot.interval} />;
  }
  return <StoneRow values={run.input} />;
}
