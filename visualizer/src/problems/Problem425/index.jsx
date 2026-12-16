import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/word-squares.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import WordSquaresScene from './WordSquaresScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '425',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Words as a JSON array',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.words) })),
  complexity: 'Time depends on the search: each row tries only the words that match its forced prefix. Space is O(W × n) for the prefix index over W words of length n, plus the recursion depth n.',
  question: 'Given distinct words of equal length, return every square of those words in which row i and column i read the same. A word may be reused.',
  approaches: [
    { name: 'Backtracking with a prefix index', intuition: 'Fill rows top to bottom. The letters already placed in a column fix the start of the next row, so look up only the words with that prefix.', time: 'Output-sensitive; worst case grows with the number of candidates per row', space: 'O(W × n) index plus O(n) recursion' },
  ],
}

function WordSquaresVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <WordSquaresScene run={run} step={step} />} />
}

export default withProblemStory(WordSquaresVisualizer, storyGuide);
