import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/254.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FactorCombinationsScene from './FactorCombinationsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '254',
  parse: parseInput,
  build: n => assertWorkspaceRun(algorithm, buildTrace(n)),
  inputLabel: 'n (positive integer)',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.input[0]) })),
  complexity: 'Time is about O(√n) per recursive call with the divisor scan, and the search visits each valid split once. Space is O(log n) for the recursion plus the output. The workspace caps n for visual frames only.',
  intuition: 'We try each factor from the smallest upward and repeat until the square of the next candidate no longer fits in the remaining value. Each factor that divides it gives a pair, and the partner is split again.',
  question: 'Given n, list every way to write n as a product of two or more factors, each between 2 and n − 1, with the factors in nondecreasing order and no repeated orderings.',
  approaches: [
    { name: 'Trial division with recursion on the quotient', intuition: 'Try each candidate factor from the last chosen one upward while factor × factor fits. Each divisor gives a pair, and the quotient is split again with factors no smaller than the divisor.', time: 'Roughly O(√n) per level, output-sensitive overall', space: 'O(log n) recursion plus output' },
  ],
}

function FactorCombinationsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FactorCombinationsScene run={run} step={step} />} />
}

export default withProblemStory(FactorCombinationsVisualizer, storyGuide);
