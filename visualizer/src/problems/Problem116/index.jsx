import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import storyGuide from './storyGuide.json';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/next-pointers-perfect.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NextPointersTreeScene from './NextPointersTreeScene';
import LearningScenes from './LearningScenes';
import { getLearningSteps } from './learningSteps';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '116',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Perfect tree in level order (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input })),
  complexity: 'Time is O(n): every node is linked once. Space is O(1) extra for the pointers, because each level is walked with the pointers already built on the level above.',
  question: 'Given a perfect binary tree, make every node point to the node on its right at the same depth, with the rightmost node of each depth pointing to null.',
  approaches: [
    { name: 'Walk levels with next pointers', intuition: 'Use the already-linked level above to link the level below: the children of one parent are siblings, and the right child of a node joins the left child of its next neighbour.', time: 'O(n)', space: 'O(1) extra' },
  ],
}

function NextPointersVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => <NextPointersTreeScene run={run} step={step} />} />
}

export default withProblemStory(NextPointersVisualizer, storyGuide);
