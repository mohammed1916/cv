import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/palindrome-number.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PalindromeNumberScene from './PalindromeNumberScene';
import LearningScenes from './LearningScenes';
import { getLearningSteps } from './learningSteps';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '9',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'x (32-bit signed integer)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.value })),
  complexity: 'Time is O(log x), about half the digit count. Space is O(1).',
  question: 'Decide whether a 32-bit signed integer reads the same forwards and backwards, without converting it to a string.',
  approaches: [
    { name: 'Reverse the right half', intuition: 'Move digits from x into rev until x is no longer larger than rev. A palindrome then matches either as x = rev (even length) or x = rev div 10 (odd length, middle digit dropped).', time: 'O(log x)', space: 'O(1)' },
  ],
}

function PalindromeNumberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <PalindromeNumberScene run={run} step={step} />} />
}

export default withProblemStory(PalindromeNumberVisualizer, storyGuide);
