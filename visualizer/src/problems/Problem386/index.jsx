import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--386.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LexicographicalNumbersScene from './LexicographicalNumbersScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '386',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Bound n (whole number)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(n) because each number from 1 to n is visited once and each visit tries at most ten children. Space is O(log n) for the recursion depth, plus the output.',
  question: 'List the integers from 1 to n in lexicographical (dictionary) order, without sorting strings.',
  approaches: [
    { name: 'Depth-first over decimal prefixes', intuition: 'Visit a number, then its children num*10+0 up to num*10+9 while they are at most n. Roots 1 to 9 start the walk.', time: 'O(n)', space: 'O(log n)' },
  ],
}

function LexicographicalNumbersVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LexicographicalNumbersScene run={run} step={step} />} />
}

export default withProblemStory(LexicographicalNumbersVisualizer, storyGuide);
