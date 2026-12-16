import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/range-sum-query-mutable.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RangeSumQueryMutableScene from './RangeSumQueryMutableScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '307',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON with nums and operations',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, operations: example.operations }),
  })),
  complexity: 'Each update and each range query touches O(log n) Fenwick cells. Building takes O(n log n) with repeated inserts; space is O(n). Visual trace limit: at most 64 elements and 64 operations.',
  question: 'Given an integer array, answer many sum queries over index ranges while single values are changed between queries.',
  approaches: [
    { name: 'Fenwick tree (binary indexed tree)', intuition: 'Store partial sums in cells that cover power-of-two ranges. An update adds its delta up the tree, and a range sum is two prefix walks down the tree.', time: 'O(log n) per operation', space: 'O(n)' },
  ],
}

function RangeSumQueryMutableVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RangeSumQueryMutableScene run={run} step={step} />} renderReasoning={({ step }) => <p>{step.why}</p>} />
}

export default withProblemStory(RangeSumQueryMutableVisualizer, storyGuide);
