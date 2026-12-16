import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/remove-nth-node.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RemoveNthNodeScene from './RemoveNthNodeScene';
import { getLearningSteps } from './learningSteps';
import LearningScenes from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '19',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'List and n, as "[values]; n"',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input })),
  complexity: 'Time is O(L) for a list of L nodes: one pass to place fast, then at most one more pass for both pointers. Extra space is O(1), using only the dummy node and two pointers.',
  question: 'Given a singly linked list and a count n, delete the node that is n places from the end and return the head, in one pass.',
  approaches: [
    { name: 'Two pointers with a fixed gap', intuition: 'Keep fast n+1 nodes ahead of slow. When fast falls off the end, slow is just before the node to delete.', time: 'O(L)', space: 'O(1)' },
    { name: 'Count, then walk', intuition: 'Count the nodes first, then walk to the node before the target. This needs two passes but is easier to check by hand.', time: 'O(L)', space: 'O(1)' },
  ],
};

function RemoveNthNodeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <RemoveNthNodeScene run={run} step={step} />} />;
}

export default withProblemStory(RemoveNthNodeVisualizer, storyGuide);
