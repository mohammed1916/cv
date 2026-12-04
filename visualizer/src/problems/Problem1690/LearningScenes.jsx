// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
export { getLearningSteps } from './learningSteps.js'

const PHASE_OF_SCENE = { 'phase-base': 'base', 'phase-choose': 'choose', 'phase-done': 'done' }

function StoneRow({ values, interval }) {
  return <div className="guided-learning__pieces" aria-label="Stones in the row">
    {values.map((value, k) => <span key={k} className="guided-learning__piece"
      data-tone={interval && k >= interval[0] && k <= interval[1] ? 'g1' : undefined}>{k}: {value}</span>)}
  </div>;
}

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

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const phase = PHASE_OF_SCENE[id];
  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase);
    const latest = frames.at(-1);
    if (!latest) return <p role="status">No {phase} step runs for this input.</p>;
    return <>
      <StoneRow values={run.input} interval={latest.snapshot.interval} />
      <ScoreTable table={latest.snapshot.table} interval={latest.snapshot.interval} />
    </>;
  }
  if (id === 'algorithm-trace') return null;
  if (id === 'chosen-interval-table' || id === 'alt-interval-table') {
    return <ScoreTable table={run.frames.at(-1).snapshot.table} interval={run.frames.at(-1).snapshot.interval} />;
  }
  return <StoneRow values={run.input} />;
}
