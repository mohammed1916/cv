import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/range-sum-query-2d-mutable.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RangeSumQuery2DMutableScene from './RangeSumQuery2DMutableScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '308',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with matrix and operations',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ matrix: example.matrix, operations: example.operations }),
  })),
  complexity: 'Each update and each rectangle sum touches O(log m × log n) tree cells, with four prefix walks for a rectangle. Building takes O(mn log m log n); space is O(mn). Visual trace limit: at most 8 x 8 cells and 30 operations.',
  question: 'Given a two-dimensional matrix of integers, answer many rectangle-sum queries while single cells are changed between queries.',
  intuition: 'Keep the matrix sums in a grid of Fenwick trees. Changing one cell adds its difference to the covering tree cells, and a rectangle is four corner prefix sums combined by inclusion-exclusion.',
  approaches: [
    { name: 'Two-dimensional Fenwick tree', intuition: 'Store block sums in a 2D binary indexed tree. An update adds its delta through covering rows and columns; a rectangle sum uses four corner prefix sums with inclusion-exclusion.', time: 'O(log m × log n) per operation', space: 'O(mn)' },
  ],
}

function RangeSumQuery2DMutableVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RangeSumQuery2DMutableScene run={run} step={step} />} />
}

export default withProblemStory(RangeSumQuery2DMutableVisualizer, storyGuide);
