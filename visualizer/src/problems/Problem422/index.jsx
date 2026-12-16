import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--422.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WordSquareScene from './WordSquareScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '422',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Words (JSON array of lowercase strings)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.words) })),
  complexity: 'Time is O(n × m) at most for n words of at most m letters, stopping at the first mismatch. Space is O(1) beyond the input.',
  question: 'Decide whether a list of words forms a square: the k-th word must read the same as the k-th column.',
  approaches: [
    { name: 'Mirror cell check', intuition: 'For each cell (i, j), the cell (j, i) must exist and hold the same letter. Stop at the first failure.', time: 'O(n × m)', space: 'O(1)' },
    { name: 'Compare rows with columns', intuition: 'Build each column as a string and compare it with the matching word. Clear, but it builds strings the mirror check does not need.', time: 'O(n × m)', space: 'O(n × m)' },
  ],
}

function WordSquareVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WordSquareScene run={run} step={step} />} />
}

export default withProblemStory(WordSquareVisualizer, storyGuide);
