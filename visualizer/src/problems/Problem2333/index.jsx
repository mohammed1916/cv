import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from './minimumSumSquaredDifferenceExamples';
import MinimumSumSquaredDifferenceScene from './MinimumSumSquaredDifferenceScene';
import LearningScenes, { getLearningSteps } from './LearningScenes';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '2333',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'JSON with nums1, nums2, k1 and k2',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums1: example.nums1, nums2: example.nums2, k1: example.k1, k2: example.k2 }),
  })),
  complexity: 'Time is O(n log V) for n pairs and maximum difference V: each binary-search probe costs O(n). Space is O(n).',
  question: 'Spend at most k1 operations on nums1 and k2 on nums2, each a unit change, to minimise the sum of squared differences.',
  approaches: [
    { name: 'Binary search on a threshold', intuition: 'Lower the largest differences first. Binary search the smallest threshold whose cost fits the budget, then spend any leftovers on differences equal to it.', time: 'O(n log V)', space: 'O(n)' },
  ],
};

function MinimumSumSquaredDifferenceVisualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyGuide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <MinimumSumSquaredDifferenceScene run={run} step={step} />}
    />
  );
}

export default MinimumSumSquaredDifferenceVisualizer;
