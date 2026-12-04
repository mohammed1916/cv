import { EDGE_CASES, edgeRun, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// A row of the fixed example text with the window highlighted and vowels marked.
function WindowRow({ text, start, k }) {
  return <div className="guided-learning__pieces" aria-label="Example text">
    {[...text].map((ch, i) => {
      const inside = start !== null && start !== undefined && i >= start && i < start + k
      return <span key={i} className="guided-learning__piece" data-tone={inside ? 'window' : undefined}
        style={{ fontFamily: 'monospace', fontWeight: 'aeiou'.includes(ch) ? 700 : 400, outline: inside ? '2px solid var(--primary)' : 'none' }}>{ch}</span>;
    })}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_CASES[scene.id];
  if (edge) {
    const trace = edgeRun(scene.id);
    const best = trace.frames.at(-1).snapshot;
    return <>
      <p>{beat?.narration}</p>
      <WindowRow text={edge.input.text} start={best.bestStart} k={edge.input.k} />
      <p role="status">Answer for this example: {trace.result}.</p>
    </>;
  }
  if (beat?.step) {
    const { snapshot } = beat.step;
    return <>
      <p>{beat.narration}</p>
      {run && <WindowRow text={run.input.text} start={snapshot.start} k={run.input.k} />}
      <p>Window count {snapshot.count ?? '-'}, best {snapshot.best}.</p>
    </>;
  }
  return <p>{beat?.narration}</p>;
}
