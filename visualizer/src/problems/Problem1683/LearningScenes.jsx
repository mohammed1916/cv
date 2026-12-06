// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { LIMIT, isHighlighted } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// One bar per row: its length against the limit of fifteen. The dashed line is the limit, so a bar that
// reaches past it is kept and a bar that stops short of it, or sits exactly on it, is dropped.
function LengthBar({ length, status, max = 40 }) {
  if (length == null) return <small>not measured yet</small>;
  const kept = status === 'kept';
  return <div aria-label={`Length ${length}, ${kept ? 'kept' : 'dropped'}`} style={{ position: 'relative', width: 160, height: 14, background: 'var(--surface2)', borderRadius: 4 }}>
    <div style={{ width: `${Math.min(100, (length / max) * 100)}%`, height: '100%', borderRadius: 4, background: kept ? 'var(--primary)' : 'var(--text-muted, var(--text))' }} />
    <div data-limit="15" style={{ position: 'absolute', left: `${(LIMIT / max) * 100}%`, top: -3, bottom: -3, borderLeft: '2px dashed var(--text)' }} />
  </div>;
}

function RowTable({ run, sceneId }) {
  return <table className="guided-table">
    <thead><tr><th>tweet_id</th><th>content</th><th>length against 15</th><th>status</th></tr></thead>
    <tbody>{run.input.map(row => {
      const length = row.content.length;
      const status = length > LIMIT ? 'kept' : 'dropped';
      return <tr key={row.tweet_id} data-highlight={isHighlighted(sceneId, row) ? 'yes' : undefined}>
        <td>{row.tweet_id}</td><td>{row.content}</td>
        <td><LengthBar length={length} status={status} /> {length}</td>
        <td>{status}</td>
      </tr>;
    })}</tbody>
  </table>;
}

// Frame table for implementation scenes: the same columns and statuses the walkthrough shows,
// plus the bar for each row measured so far. The row being checked is marked by its status.
function StepTable({ step }) {
  return <table className="guided-table">
    <thead><tr>{step.columns.map(column => <th key={column}>{column}</th>)}</tr></thead>
    <tbody>{step.rows.map((row, index) => <tr key={index} data-status={row.status} data-current={index === step.current ? 'yes' : undefined}>
      {step.columns.map(column => <td key={column}>{column === 'length'
        ? <><LengthBar length={row.length} status={row.status} /> {String(row.length ?? '')}</>
        : String(row[column] ?? '')}</td>)}
    </tr>)}</tbody>
  </table>;
}

function OutputStrip({ run }) {
  return <div className="guided-learning__pieces" aria-label="Output so far">
    {run.result.length ? run.result.map(id => <span key={id} className="guided-learning__piece">{id}</span>) : <span>No ids</span>}
  </div>;
}

export default function LearningScenes({ scene, run, beat }) {
  if (!run) return <p>Run an input to see this scene.</p>;
  if (beat?.step) return <StepTable step={beat.step} />;
  return <>
    <RowTable run={run} sceneId={scene.id} />
    {['input-output', 'expected-output', 'sorted-output', 'none-kept', 'all-kept'].includes(scene.id) && <OutputStrip run={run} />}
  </>;
}
