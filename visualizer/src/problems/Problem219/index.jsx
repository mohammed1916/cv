import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--217.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ContainsDuplicateIIScene from './ContainsDuplicateIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '219',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'nums and k, as [a, b, c] k=<number>',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${JSON.stringify(example.nums)} k=${example.k}`,
  })),
  complexity: 'Time is O(n) expected with a hash set. Space is O(min(n, k)) for the window.',
  question: 'Given an integer array and k, decide whether two equal values sit at indices at most k apart.',
  approaches: [
    { name: 'Sliding window set', intuition: 'Keep the values of the last k indices in a set. A new value that is already in the set is a duplicate within distance k.', time: 'O(n)', space: 'O(min(n, k))' },
  ],
};

function ContainsDuplicateIIVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <ContainsDuplicateIIScene run={run} step={step} />} />
}

export default withProblemStory(ContainsDuplicateIIVisualizer, storyGuide);
