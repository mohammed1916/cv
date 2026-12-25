import OverviewVisual from './OverviewVisual';
import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/construct-binary-tree-from-inorder-and-postorder-traversal.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, idea } from './algorithm';
import ConstructBinaryTreeScene from './ConstructBinaryTreeScene';
import LearningScenes from './LearningScenes'
import { getLearningSteps } from './learningSteps'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '106',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Traversals as JSON {"inorder": [...], "postorder": [...]}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ inorder: example.inorder, postorder: example.postorder }),
  })),
  complexity: 'Time is O(n^2) for this slicing version, because each call copies slices and searches for the root. Space is O(n^2) in the worst case for the copied slices; an index map and index ranges bring both to O(n).',
  question: 'Given the inorder and postorder traversals of a binary tree with distinct values, rebuild the tree.',
  intuition: idea,
  approaches: [
    { name: 'Recursive split on the postorder root', intuition: 'The last postorder value is the root. Its position in inorder separates the left subtree (before it) from the right subtree (after it), and the postorder slices split the same way.', time: 'O(n^2) with slicing', space: 'O(n^2) with slicing' },
  ],
}

function ConstructBinaryTreeVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} definition={definition} renderVisual={({ run, step }) => <ConstructBinaryTreeScene run={run} step={step} />} />
}

export default withProblemStory(ConstructBinaryTreeVisualizer, storyGuide);
