import { EDGE_CASES, WORKED, sortedOf } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Values in a row; an optional label sits under each value (for pointers).
function ValueRow({ values, labels = {} }) {
  return <div className="guided-learning__pieces">
    {values.map((value, i) => <span key={i} className="guided-learning__piece" data-index={i}>
      {value}{labels[i] ? <small> {labels[i]}</small> : null}
    </span>)}
  </div>;
}

function pointerLabels(snapshot) {
  const labels = {};
  const { sorted, left, right } = snapshot;
  if (left > right) return labels;
  if (left < sorted.length) labels[left] = 'l';
  if (right >= 0) labels[right] = labels[right] ? 'l, r' : 'r';
  return labels;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;

  if (EDGE_CASES[id]) {
    const edge = EDGE_CASES[id];
    return <>
      <p>Input: nums = [{edge.nums.join(', ')}], target = {edge.target}</p>
      <ValueRow values={sortedOf(edge.nums)} />
      <p>Answer: <strong>{edge.answer}</strong></p>
    </>;
  }

  if (id.startsWith('impl-')) {
    if (!beat?.step) return <p>This step is not needed for the current input.</p>;
    const snapshot = beat.step.snapshot;
    return <>
      <ValueRow values={snapshot.sorted} labels={pointerLabels(snapshot)} />
      {snapshot.add !== null ? <p>Added {snapshot.add}. Running total {snapshot.total}.</p> : <p>Running total {snapshot.total}.</p>}
    </>;
  }

  if (id === 'alt-brute-force') {
    return <p>Worked example: {2 ** WORKED.nums.length - 1} nonempty subsets to check.</p>;
  }

  return <ValueRow values={sortedOf(WORKED.nums)} />;
}
