// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { LIMIT, isHighlighted } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

function RowTable({ run, sceneId }) {
  return <table className="guided-table">
    <thead><tr><th>tweet_id</th><th>content</th><th>length</th><th>status</th></tr></thead>
    <tbody>{run.input.map(row => {
      const length = row.content.length
      return <tr key={row.tweet_id} data-highlight={isHighlighted(sceneId, row) ? 'yes' : undefined}>
        <td>{row.tweet_id}</td><td>{row.content}</td><td>{length}</td>
        <td>{length > LIMIT ? 'kept' : 'dropped'}</td>
      </tr>;
    })}</tbody>
  </table>;
}

// Frame table for implementation scenes: the same columns and statuses the walkthrough shows.
function StepTable({ step }) {
  return <table className="guided-table">
    <thead><tr>{step.columns.map(column => <th key={column}>{column}</th>)}</tr></thead>
    <tbody>{step.rows.map((row, index) => <tr key={index} data-status={row.status}>
      {step.columns.map(column => <td key={column}>{String(row[column] ?? '')}</td>)}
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
