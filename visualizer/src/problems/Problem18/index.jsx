import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/four-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FourSumScene from './FourSumScene';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '18',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums and target',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: example.target }),
  })),
  complexity: 'Time is O(n³) after an O(n log n) sort: two fixed positions and a pair search. Space is O(n) for the sorted copy, plus the output.',
  question: 'Find every distinct set of four values from the array whose sum equals the target. Quadruplets are compared by their values, so repeated values must not produce repeated quadruplets.',
  approaches: [
    { name: 'Sort, two fixed values, and two pointers', intuition: 'Sort the values, fix the first two, and close the remaining pair with pointers that move toward each other. Skip repeated values at each fixed position.', time: 'O(n³)', space: 'O(n)' },
  ],
};

function FourSumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <FourSumScene run={run} step={step} />} />;
}

export default withProblemStory(FourSumVisualizer, storyGuide);
