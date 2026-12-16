import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/three-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ThreeSumScene from './ThreeSumScene';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '15',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of integers',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n²) after an O(n log n) sort: each of the n first values scans the rest with two pointers. Space is O(n) for the sorted copy, plus the output.',
  question: 'Find every distinct triple of values from the array whose sum is zero. Triples are compared by their values, so repeated values must not produce repeated triples.',
  approaches: [
    { name: 'Sort and two pointers', intuition: 'Sort the values, fix one value, and close the remaining pair with pointers that move toward each other. Skip repeated values at each choice.', time: 'O(n²)', space: 'O(n)' },
  ],
};

function ThreeSumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <ThreeSumScene run={run} step={step} />} />;
}

export default withProblemStory(ThreeSumVisualizer, storyGuide);
