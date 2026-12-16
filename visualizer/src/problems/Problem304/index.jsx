import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/range-sum-query-2d-immutable.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RangeSumQuery2DScene from './RangeSumQuery2DScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '304',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as { "matrix": [[...]], "row1", "col1", "row2", "col2" }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example) })),
  complexity: 'Build is O(m n) time and space. Each sumRegion query is O(1) time.',
  question: 'Given an immutable integer matrix, answer many queries for the sum of the cells inside an axis-aligned rectangle, inclusive.',
  intuition: 'Precompute the sum of every top-left block once. Any rectangle is then the big block minus two strips, plus back their shared corner.',
  approaches: [
    { name: 'Padded 2D prefix table', intuition: 'Store block sums once. Inclusion-exclusion removes the strips above and left, then adds back their overlap.', time: 'O(m n) build, O(1) per query', space: 'O(m n)' },
  ],
}

function RangeSumQuery2DVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RangeSumQuery2DScene run={run} step={step} />} />
}

export default withProblemStory(RangeSumQuery2DVisualizer, storyGuide);
