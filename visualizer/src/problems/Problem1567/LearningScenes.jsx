import { buildTrace } from './algorithm'
import { edgeExamples, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const signOf = x => (x === 0 ? '0' : x > 0 ? '+' : '-')

// Chips for one array: each value with its sign, so the flips and zeros can be seen directly.
function SignRow({ values }) {
  return <div className="guided-learning__pieces" aria-label="Values with signs">
    {values.map((x, i) => <span key={i} className="guided-learning__piece" data-tone={signOf(x)}>{i}: {x} ({signOf(x)})</span>)}
  </div>;
}

function Lengths({ snapshot }) {
  return <table className="guided-table" aria-label="Running lengths">
    <tbody>
      <tr><th>index</th><td>{snapshot.index ?? '-'}</td></tr>
      <tr><th>pos</th><td>{snapshot.pos}</td></tr>
      <tr><th>neg</th><td>{snapshot.neg}</td></tr>
      <tr><th>best</th><td>{snapshot.best}</td></tr>
    </tbody>
  </table>;
}

// Each scene draws its own picture: edge scenes show their authored input and answer, implementation
// scenes show the running lengths for the current beat, and the rest show the input in signs.
export default function LearningScenes({ scene, run, beat }) {
  const edge = edgeExamples[scene.id];
  if (edge) {
    const trace = buildTrace(edge.input);
    return <>
      <p>{edge.label}.</p>
      <SignRow values={edge.input} />
      <p>Answer: <strong>{trace.result}</strong></p>
    </>;
  }
  if (beat?.step?.snapshot) return <>
    <Lengths snapshot={beat.step.snapshot} />
    {beat.step.snapshot.x !== undefined && beat.step.snapshot.x !== null && <p>Current value: {beat.step.snapshot.x}</p>}
  </>;
  if (run) return <SignRow values={run.input} />;
  return null;
}
