import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import TreeDiagram from '../../components/shared/TreeDiagram';
import IndexedSequence from '../../components/shared/IndexedSequence';
import TreeWalkView from '../../components/shared/TreeWalkView';
import { binaryTreeLayout } from '../../components/shared/binaryTreeLayout';
import styles from '../families/treeStories/TreeStory.module.css';
import authoredExamples0 from '../../config/examples/tree--701.js';
import { definitions } from '../families/treeStories/definitions';
import { code, python, familyLine } from './algorithm';

const base = definitions[701];
const definition = {
  ...base,
  examples: authoredExamples0,
  code,
  python,
  pythonStages: undefined,
  build: raw => {
    const trace = base.build(raw);
    return { ...trace, frames: trace.frames.map(frame => ({ ...frame, activeLine: familyLine(frame) })) };
  },
};

const display = value => (typeof value === 'object' ? JSON.stringify(value) : String(value));

// The tree stage: one diagram per tree in the step, the walk through it, the decision state and the result.
function renderTreeVisual(step) {
  return <>
    <div className={styles.trees}>{step.trees.map(({ label, root }, index) => <section key={index} className={styles.tree}>
      <h3>{label}</h3><TreeDiagram {...binaryTreeLayout(root)} activeIds={new Set(step.active)}
        labelForNode={node => step.nodeLabels?.[node.id] !== undefined ? `return ${step.nodeLabels[node.id]}` : step.active.includes(node.id) ? 'Current' : ''} />
    </section>)}</div>
    {step.treeWalk && <TreeWalkView {...step.treeWalk} />}
    {step.output && !step.treeWalk && <IndexedSequence label="Recorded values / traversal frontier" length={step.output.length} active={step.output.length - 1} valueAt={i => display(step.output[i])} />}
    {Object.keys(step.metrics).length > 0 && <table><caption>Current decision state</caption><tbody>{Object.entries(step.metrics).map(([key, value]) => <tr key={key}><th>{key}</th><td>{display(value)}</td></tr>)}</tbody></table>}
    {step.phase === 'done' && <output aria-label="Algorithm result">Result: {display(step.result)}</output>}
  </>;
}

export default function TreeVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => renderTreeVisual(step)}
    renderReasoning={() => <>
      <h3>Goal</h3><p>{definition.goal}</p><h3>Why these steps work</h3><p>{definition.strategy}</p>
      <h3>Boundary cases to compare</h3><ul>{definition.examples.slice(1).map(e => <li key={e.label}>{e.label}</li>)}</ul>
    </>} />;
}
