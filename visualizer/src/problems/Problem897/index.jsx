import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import TreeDiagram from '../../components/shared/TreeDiagram';
import IndexedSequence from '../../components/shared/IndexedSequence';
import TreeWalkView from '../../components/shared/TreeWalkView';
import { binaryTreeLayout } from '../../components/shared/binaryTreeLayout';
import styles from '../families/treeStories/TreeStory.module.css';
import edgeCaseData from './edgeCaseData.json';
import authoredExamples0 from '../../config/examples/tree--897.js';
import { definitions } from '../families/treeStories/definitions';

const definition = { ...definitions[897], examples: authoredExamples0 };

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

// Narration for the recorded frame: BST order is used to relink nodes into sorted order.
const renderReasoning = ({ step }) => <>
  <h3>Goal</h3><p>{definition.goal}</p>
  <h3>Why these steps work</h3><p>{definition.strategy}</p>
  <p>An inorder walk visits the nodes in sorted order. Each node is then relinked to the next one in that order, so every left pointer is cleared and the right pointers form one increasing chain ending in null.</p>
  {step.message && <p>{step.message}</p>}
</>;

export default function Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning} />
  );
}
