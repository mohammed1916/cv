import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import TreeDiagram from '../../components/shared/TreeDiagram';
import IndexedSequence from '../../components/shared/IndexedSequence';
import TreeWalkView from '../../components/shared/TreeWalkView';
import { binaryTreeLayout } from '../../components/shared/binaryTreeLayout';
import styles from '../families/treeStories/TreeStory.module.css';
import edgeCaseData from './edgeCaseData.json';
import authoredExamples0 from '../../config/examples/tree--617.js';
import { definitions } from '../families/treeStories/definitions';
import { code, python, LINE_MAP } from './algorithm';

const base = definitions[617];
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

// Walk-through narration, written for each stage of the recursive merge.
const renderReasoning = ({ step }) => <>
  <h3>Goal</h3><p>{definition.goal}</p>
  <h3>Why these steps work</h3><p>{definition.strategy}</p>
  <p>The walk starts at both roots and matches positions by where nodes sit, not by their values. Where both trees have a node at the same position, their values are added into one new node; a position with only one node keeps that node, and a missing node counts as zero.</p>
  <p>The children are merged the same way, left first and then right. Each child call returns a node, and the current node takes those children before it is returned. Once every branch has returned, the merged tree is read back in level order, with null marking the gaps.</p>
  {step.message && <p>{step.message}</p>}
</>;

export default function Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning} />
  );
}
