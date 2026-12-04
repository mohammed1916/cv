// Scenes for the guided story. Pictures come from the same run the walkthrough uses.
import { EDGE_INPUTS, getLearningSteps } from './learningSteps';

export { getLearningSteps };

// Prefix remainders of the current run, shown as a row of chips.
function RemainderStrip({ run }) {
  const { nums, p } = run.input;
  let prefix = 0;
  const rows = nums.map((value, i) => {
    prefix = (prefix + value) % p;
    return { i, value, prefix };
  });
  return <div className="guided-learning__pieces">{rows.map(row => <span className="guided-learning__piece" key={row.i}>
    value {row.value}: prefix {row.prefix}
  </span>)}</div>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>The input is a list <code>nums</code> and an integer <code>p</code>. The answer is the shortest contiguous run to remove, or -1.</p>
    <p>Current input: <code>{JSON.stringify(run.input)}</code></p>
  </>;
  if (id === 'expected-answer') return <p role="status">Answer for this input: <strong>{run.result}</strong></p>;
  if (id.startsWith('edge-')) return <>
    <p>Edge example: <code>{EDGE_INPUTS[id]}</code></p>
    <p>Current total remainder: <strong>{run.frames[0].snapshot.total}</strong> (p = {run.input.p})</p>
  </>;
  if (id === 'intuition-prefix' || id === 'intuition-need' || id === 'intuition-latest') return <>
    <p>Prefix remainders for the current input:</p>
    <RemainderStrip run={run} />
  </>;
  if (id.startsWith('impl-')) {
    const phase = id.replace('impl-', '');
    const count = run.frames.filter(frame => frame.phase === phase).length;
    return <p role="status">{count} frame{count === 1 ? '' : 's'} in this step for the current input.</p>;
  }
  return <p>{scene.title}</p>;
}
