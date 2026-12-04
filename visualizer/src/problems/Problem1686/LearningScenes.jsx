// Scenes for the guided story. Pictures and text come from the same run the walkthrough uses.
import { edgeExampleFor, getLearningSteps } from './learningSteps.js';
import { buildTrace } from './algorithm.js';

export { getLearningSteps };

const OUTCOME = { 1: 'Alice wins', '-1': 'Bob wins', 0: 'Tie' };

function StoneTable({ alice, bob }) {
  return <table className="guided-table">
    <thead><tr><th>Stone</th><th>Alice</th><th>Bob</th></tr></thead>
    <tbody>{alice.map((a, i) => <tr key={i}><td>{i}</td><td>{a}</td><td>{bob[i]}</td></tr>)}</tbody>
  </table>;
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run });
  const narration = beats[0]?.narration ?? '';
  const example = edgeExampleFor(scene.id);

  if (example) {
    const result = buildTrace({ alice: example.alice, bob: example.bob }).result;
    return <>
      <p>{narration}</p>
      <p><strong>{example.label}</strong>: {OUTCOME[result]} (result {result}).</p>
      <StoneTable alice={example.alice} bob={example.bob} />
    </>;
  }

  if (run && ['total', 'sort', 'take', 'score', 'done'].includes(scene.id)) {
    return <>
      {beats.map((beat, i) => <p key={i} role="status">{beat.narration}</p>)}
    </>;
  }

  return <>
    <p>{narration}</p>
    {run && scene.id === 'input-output' && <StoneTable alice={run.input.alice} bob={run.input.bob} />}
  </>;
}
