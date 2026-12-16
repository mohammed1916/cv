import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/273.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IntegerWordsScene from './IntegerWordsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '273',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Whole number from 0 to 2147483647',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.input[0]) })),
  complexity: 'Time is O(1): there are at most four thousands groups and each group has three digits. Space is O(1) besides the output string.',
  intuition: 'We read one thousands group at a time and repeat that step until every group from billions down to ones has been read.',
  question: 'Write a non-negative whole number in English words, with each thousands group named and zero groups left out.',
  approaches: [
    { name: 'Thousands groups', intuition: 'Read the number three digits at a time from the largest scale. Spell each non-zero group, then add its scale name.', time: 'O(1)', space: 'O(1)' },
  ],
}

function IntegerWordsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IntegerWordsScene run={run} step={step} />} />
}

export default withProblemStory(IntegerWordsVisualizer, storyGuide);
