import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/three-sum-closest.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ThreeSumClosestScene from './ThreeSumClosestScene';
import LearningScenes from './LearningScenes';
import { getLearningSteps } from './learningSteps';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '16',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums and target',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: example.target }),
  })),
  complexity: 'Time is O(n²) after an O(n log n) sort: each of the n first values scans the rest with two pointers. Space is O(n) for the sorted copy.',
  question: 'Choose three values from the array so that their sum is as close as possible to the target, and return that sum.',
  approaches: [
    { name: 'Sort and two pointers', intuition: 'Sort the values, fix one value, and move two pointers inward. A sum below the target needs a larger left value; a sum at or above it needs a smaller right value.', time: 'O(n²)', space: 'O(n)' },
  ],
};

function ThreeSumClosestVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <ThreeSumClosestScene run={run} step={step} />} />;
}

export default withProblemStory(ThreeSumClosestVisualizer, storyGuide);
