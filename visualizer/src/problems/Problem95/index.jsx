import withProblemStory from '../../components/shared/withProblemStory';
import AlgorithmWorkspace from '../../components/shared/AlgorithmWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--95.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import UniqueBinarySearchTreesIIScene from './UniqueBinarySearchTreesIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '95',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n (an integer from 1 to 8)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'The number of output trees is the Catalan number C(n), which grows roughly as 4^n, so the output itself dominates time and space. The recursion adds a factor for building each tree.',
  question: 'Given n, return every structurally unique binary search tree whose nodes store the values 1 to n.',
  approaches: [
    { name: 'Recursion over root choices', intuition: 'Choose each value as the root. Every tree on the left range and every tree on the right range can be combined under that root, which gives all shapes exactly once.', time: 'O(C(n) × n)', space: 'O(C(n) × n)' },
  ],
}

function UniqueBinarySearchTreesIIVisualizer() {
  return <AlgorithmWorkspace definition={definition} renderVisual={({ run, step }) => <UniqueBinarySearchTreesIIScene run={run} step={step} />} />
}

export default withProblemStory(UniqueBinarySearchTreesIIVisualizer, storyGuide);
