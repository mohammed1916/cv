import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/sort-characters-by-frequency.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SortByFrequencyScene from './SortByFrequencyScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '451',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'String (1 to 60 characters in this visual)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Time is O(n + d log d), where n is the string length and d is the number of distinct characters. Space is O(n) for the tally and the output.',
  question: 'Reorder a string so that equal characters are grouped together, with the groups arranged from the most frequent character to the least frequent.',
  approaches: [
    { name: 'Count, sort by count, emit blocks', intuition: 'Tally each character, order the distinct characters by their counts, then append each character repeated by its count.', time: 'O(n + d log d)', space: 'O(n)' },
  ],
}

function SortByFrequencyVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <SortByFrequencyScene run={run} step={step} />} />
}

export default withProblemStory(SortByFrequencyVisualizer, storyGuide);
