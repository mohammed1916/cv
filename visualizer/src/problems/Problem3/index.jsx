import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/longest-substring-without-repeating.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LongestSubstringScene from './LongestSubstringScene';
import LearningScenes from './LearningScenes';
import { getLearningSteps } from './learningSteps';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '3',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String (raw text, up to 40 characters drawn)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n) because right and left each move forward at most n times. Space is O(k) for the map of distinct characters, where k is the alphabet size seen.',
  question: 'Given a string, return the length of the longest substring that has no repeated character.',
  approaches: [
    { name: 'Sliding window with last-seen positions', intuition: 'Move right across the string. When a character repeats inside the window, jump left just past its previous position. Keep the best window length.', time: 'O(n)', space: 'O(k)' },
  ],
}

function LongestSubstringWithoutRepeating() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <LongestSubstringScene run={run} step={step} />} />
}

export default withProblemStory(LongestSubstringWithoutRepeating, storyGuide);
