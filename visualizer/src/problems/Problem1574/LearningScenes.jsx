// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { edgeCases } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const Cell = ({ value, index, tone }) => <span className="guided-learning__piece" data-tone={tone} style={{ fontFamily: 'monospace' }}>{value} <small>#{index}</small></span>;

function ArrayStrip({ values, tone }) {
  return <div className="guided-learning__pieces">{values.map((v, k) => <Cell key={k} value={v} index={k} tone={tone?.(k)} />)}</div>;
}

function Sorted({ input }) {
  const sorted = input.every((v, i) => i === 0 || input[i - 1] <= v);
  return <p role="status">{sorted ? 'This array is already non-decreasing.' : 'This array has at least one value that breaks the order.'}</p>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;
  const edge = edgeCases.find(e => e.id === id);
  if (edge) return <>
    <p>{edge.text}</p>
    <ArrayStrip values={edge.input} />
    <Sorted input={edge.input} />
  </>;
  if (id === 'input-output') return <>
    <p>The input is an array of 1 to 12 digits, each from 0 to 9. The output is the length of the shortest block to remove.</p>
    <ArrayStrip values={run.input} />
  </>;
  if (id === 'expected-result') return <>
    <p>The answer for this input is {run.result}.</p>
    <p role="status">Removing {run.result} contiguous values leaves a non-decreasing array.</p>
  </>;
  if (id === 'two-ends' || id === 'two-pointers-idea' || id === 'join-rule' || id === 'two-ends-join' || id === 'chosen-approach' || id === 'try-every-block' || id === 'keep-one-side') {
    return <p>{getText(id)}</p>;
  }
  if (id.startsWith('impl-')) {
    const phase = id.slice(5);
    const frames = run.frames.filter(f => f.phase === phase);
    return <>
      <ArrayStrip values={run.input} />
      <p role="status">{frames.length ? frames.at(-1).message : `No ${phase} step for this input.`}</p>
    </>;
  }
  return <ArrayStrip values={run.input} />;
}

const getText = id => ({
  'two-ends': 'The kept values form a sorted prefix on the left and a sorted suffix on the right.',
  'two-pointers-idea': 'Measure both sorted ends, then join them with the smallest valid gap.',
  'join-rule': 'A prefix value may sit before a suffix value only when it is no larger.',
  'two-ends-join': 'Two forward-moving pointers find the smallest valid join in one linear pass.',
  'chosen-approach': 'Two pointers over the two sorted ends give the answer in linear time.',
  'try-every-block': 'Trying every block is correct but slow.',
  'keep-one-side': 'Keeping one side alone can miss the best answer.',
}[id]);
