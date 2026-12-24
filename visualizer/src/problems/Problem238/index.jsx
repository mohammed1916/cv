import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/product-of-array-except-self.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ProductExceptSelfScene from './ProductExceptSelfScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '238',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Numbers (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n): two passes over the array. Space is O(1) beyond the output array, since the output is built in place.',
  question: 'Given an integer array, return an array where each position holds the product of every other element, without using division.',
  approaches: [
    { name: 'Prefix and suffix passes', intuition: 'The left pass stores the product of everything to the left of each index. The right pass multiplies in the product of everything to the right.', time: 'O(n)', space: 'O(1) extra' },
    { name: 'Direct product per index', intuition: 'Multiply all other elements for each index. Correct but quadratic; used only as the test oracle.', time: 'O(n²)', space: 'O(1)' },
  ],
};

const renderVisual = ({ run, step }) => <ProductExceptSelfScene run={run} step={step} />

// Edge cases whose example input builds a valid trace with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { assertWorkspaceRun(algorithm, buildTrace(parseInput(item.inputExample))); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function ProductOfArrayExceptSelfVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default ProductOfArrayExceptSelfVisualizer;

