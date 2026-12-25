import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import TreeDiagram from '../../components/shared/TreeDiagram';
import IndexedSequence from '../../components/shared/IndexedSequence';
import TreeWalkView from '../../components/shared/TreeWalkView';
import { binaryTreeLayout } from '../../components/shared/binaryTreeLayout';
import styles from '../families/treeStories/TreeStory.module.css';
import edgeCaseData from './edgeCaseData.json';
import authoredExamples0 from '../../config/examples/tree--623.js';
import { definitions } from '../families/treeStories/definitions';
import { code, python, LINE_MAP } from './algorithm';

const base = definitions[623];
const definition = {
  ...base,
  examples: authoredExamples0,
  code,
  python,
  pythonStages: undefined,
  build: raw => {
    const trace = base.build(raw);
    return { ...trace, frames: trace.frames.map(frame => ({ ...frame, activeLine: LINE_MAP[frame.activeLine] ?? frame.activeLine })) };
  },
};

const display = value => typeof value === 'object' ? JSON.stringify(value) : String(value);

// Both input trees (or the working tree) drawn at one recorded frame, with the active nodes highlighted.
const renderVisual = ({ step }) => <>
  <div className={styles.trees}>{step.trees.map(({ label, root }, index) => <section key={index} className={styles.tree}>
    <h3>{label}</h3><TreeDiagram {...binaryTreeLayout(root)} activeIds={new Set(step.active)}
      labelForNode={node => step.nodeLabels?.[node.id] !== undefined ? `return ${step.nodeLabels[node.id]}` : step.active.includes(node.id) ? 'Current' : ''} />
  </section>)}</div>
  {step.treeWalk && <TreeWalkView {...step.treeWalk} />}
  {step.output && !step.treeWalk && <IndexedSequence label="Recorded values / traversal frontier" length={step.output.length} active={step.output.length - 1} valueAt={i => display(step.output[i])} />}
  {Object.keys(step.metrics).length > 0 && <table><caption>Current decision state</caption><tbody>{Object.entries(step.metrics).map(([key, value]) => <tr key={key}><th>{key}</th><td>{display(value)}</td></tr>)}</tbody></table>}
  {step.phase === 'done' && <output aria-label="Algorithm result">Result: {display(step.result)}</output>}
</>;

// Edge cases whose example input parses with this problem's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
});
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
};

// Narration tied to the recorded frame: where the new row goes, which parents are touched, and the final state.
const renderReasoning = ({ step }) => {
  const snap = step.snapshot ?? {};
  const { value: v, depth: d } = snap;
  const listOf = values => values?.length ? values.join(', ') : 'none';
  let stage;
  if (step.phase === 'start') {
    stage = d === 1
      ? `The new row goes at depth 1, so ${v} becomes a new root and the whole old tree hangs below it on the left.`
      : `The new row goes at depth ${d}. Every node one level above it gets two new children holding ${v}, and the old subtrees move down with them.`;
  } else if (step.phase === 'descend') {
    stage = !snap.rowValues
      ? 'The row just above the insertion depth is the root itself, so there is nothing to walk down to.'
      : `Walk down to depth ${d}. The nodes on that row are ${listOf(snap.rowValues)}, and each one will receive a new pair of children.`;
  } else if (step.phase === 'insert') {
    stage = snap.parentValue === undefined
      ? `The old root becomes the left child of a new root with value ${v}, and the right side stays empty.`
      : `Node ${snap.parentValue} gets a new left child ${v} that keeps its old left subtree, and a new right child ${v} that keeps its old right subtree.`;
  } else {
    const inserted = snap.inserted ?? 0;
    stage = `${inserted === 0 ? 'No new nodes were added.' : `All ${inserted} new node${inserted === 1 ? ' is' : 's are'} in place.`} Reading the tree level by level gives [${(step.result ?? []).map(x => (x === null ? 'null' : x)).join(', ')}].`;
  }
  return <>
    <h3>Goal</h3><p>{definition.goal}</p>
    <h3>Why these steps work</h3><p>{definition.strategy}</p>
    <p>{stage}</p>
  </>;
};

export default function Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning} />
  );
}
