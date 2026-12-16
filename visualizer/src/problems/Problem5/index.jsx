import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-palindrome.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PalindromeScene from './PalindromeScene';
import { getLearningSteps } from './learningSteps';
import LearningScenes from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '5',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String s (letters and digits)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n²) for n characters, one table cell per window. Space is O(n²) for the table.',
  question: 'Given a string of letters and digits, return the longest substring that reads the same forwards and backwards.',
  approaches: [
    { name: 'Bottom-up DP over windows', intuition: 'A window is a palindrome when its ends match and the inside is a palindrome. Fill windows by increasing length, and remember the longest one that is marked true.', time: 'O(n²)', space: 'O(n²)' },
  ],
}

function PalindromeVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <PalindromeScene run={run} step={step} />} />
}

export default withProblemStory(PalindromeVisualizer, storyGuide);
