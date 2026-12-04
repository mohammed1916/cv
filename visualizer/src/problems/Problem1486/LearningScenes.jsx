import { buildTrace } from './algorithm.js'
import { EDGE_BY_ID } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// The sequence as chips. A snapshot marks how many values are already folded in and which one is active.
function ValueRow({ run, snapshot }) {
  const { n, start } = run.input
  const folded = snapshot ? snapshot.values.length : n
  return <div className="guided-learning__pieces" aria-label="Sequence values">
    {Array.from({ length: n }, (_, i) => <span key={i} className="guided-learning__piece"
      data-tone={i < folded ? 'added' : undefined} data-active={snapshot?.index === i || undefined}>
      {start + 2 * i}
    </span>)}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_BY_ID[scene.id];
  if (edge) {
    const edgeRun = buildTrace(edge.input);
    return <>
      <p>Input: n = {edge.input.n}, start = {edge.input.start}</p>
      <ValueRow run={edgeRun} />
      <output aria-label="Answer">Answer: {edgeRun.result}</output>
    </>;
  }
  const step = beat?.step;
  if (step) {
    return <>
      <ValueRow run={run} snapshot={step.snapshot} />
      <output aria-label="Running result">Running result: {step.snapshot.result}</output>
    </>;
  }
  return <ValueRow run={run} />;
}
