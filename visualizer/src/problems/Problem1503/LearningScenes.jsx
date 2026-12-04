// Scenes for the guided story. Pictures come from the same ants and trace frames the walkthrough uses.
import { edgeCase, exitTimes, getLearningSteps } from './learningSteps.js'

export { getLearningSteps };

// A plank drawn as positions 0 to length; each ant is marked with the way it walks and the time it needs.
function PlankRow({ input }) {
  const cells = Array.from({ length: input.length + 1 }, (_, i) => i);
  const ants = exitTimes(input);
  return <div className="guided-learning__pieces" aria-label="Plank">
    {cells.map(position => {
      const here = ants.filter(ant => ant.position === position);
      return <div className="guided-learning__piece" key={position} data-position={position}>
        <small>{position}</small>
        <strong>{here.map(ant => (ant.side === 'left' ? '←' : '→')).join(' ') || '·'}</strong>
        {here.map((ant, k) => <small key={k}>{ant.time} unit{ant.time === 1 ? '' : 's'}</small>)}
      </div>;
    })}
  </div>;
}

function EdgeScene({ edge }) {
  const times = exitTimes(edge.input);
  return <>
    <PlankRow input={edge.input} />
    <table className="guided-table">
      <thead><tr><th>Ant at</th><th>Walks</th><th>Time to fall</th></tr></thead>
      <tbody>{times.length ? times.map((ant, k) => <tr key={k}><td>{ant.position}</td><td>{ant.side}</td><td>{ant.time}</td></tr>)
        : <tr><td colSpan={3}>No ants</td></tr>}</tbody>
    </table>
    <p role="status">The largest time is {Math.max(0, ...times.map(ant => ant.time))}, which the solver returns as {edge.answer}.</p>
  </>;
}

function TraceStrip({ frames }) {
  return <div className="guided-learning__pieces" aria-label="Trace steps">
    {frames.map((frame, k) => <span className="guided-learning__piece" key={k}>{frame.message}</span>)}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = edgeCase(scene.id);
  if (edge) return <EdgeScene edge={edge} />;
  const frames = run && beat?.step ? run.frames.filter(frame => frame.phase === beat.step.phase) : [];
  if (scene.id.startsWith('impl-')) return <>
    <TraceStrip frames={frames.length ? frames : (beat?.step ? [beat.step] : [])} />
    {run && <p role="status">Result so far: {beat?.step?.snapshot?.answer ?? 0}</p>}
  </>;
  if (scene.id === 'chosen-formula' && run) return <>
    <PlankRow input={run.input} />
    <p>Largest exit time for this input: {run.result}</p>
  </>;
  return null;
}
