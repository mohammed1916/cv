import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/letter-combinations.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LetterCombinationsScene from './LetterCombinationsScene';
import LearningScenes, { getLearningSteps } from './LearningScenes';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '17',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'Digits (text of 2–9)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.digits })),
  complexity: 'Time is O(4^n × n) for n ≤ 4 digits (each digit adds up to four letters, and each string is copied). Space is O(n) for the path plus the output.',
  question: 'Given digits 2–9, list every letter combination that a phone keypad mapping could spell, one letter per digit.',
  approaches: [
    { name: 'Backtracking over the keypad', intuition: 'Append one letter per digit level, record a path when every digit has a letter, then undo the last letter to try the next one.', time: 'O(4^n × n)', space: 'O(n)' },
  ],
}

function LetterCombinationsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyGuide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => <LetterCombinationsScene run={run} step={step} />} />
}

export default withProblemStory(LetterCombinationsVisualizer, storyGuide);
