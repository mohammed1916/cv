import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/merge-two-sorted-lists.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MergeTwoSortedListsScene from './MergeTwoSortedListsScene';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '21',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Two sorted lists, as "[list1]; [list2]"',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${JSON.stringify(example.list1)}; ${JSON.stringify(example.list2)}`,
  })),
  complexity: 'Time is O(m + n) for lists of m and n nodes: each node is visited once. Extra space is O(1), because the existing nodes are relinked rather than copied.',
  question: 'Given the heads of two sorted linked lists, splice them into one sorted list made from their nodes, and return its head.',
  approaches: [
    { name: 'Splice by comparing heads', intuition: 'Attach the smaller head to a tail pointer, advance that list, and attach whatever remains of the other list when one list runs out.', time: 'O(m + n)', space: 'O(1)' },
    { name: 'Collect and sort', intuition: 'Copy all values into an array, sort, and rebuild a list. Simple, but it ignores the sorted input and uses extra space.', time: 'O((m + n) log(m + n))', space: 'O(m + n)' },
  ],
};

function MergeTwoSortedListsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <MergeTwoSortedListsScene run={run} step={step} />} />;
}

export default withProblemStory(MergeTwoSortedListsVisualizer, storyGuide);
