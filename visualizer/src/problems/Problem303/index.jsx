import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/range-sum-query-immutable.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RangeSumScene from './RangeSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '303',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as { "nums": [...], "left": l, "right": r }',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example) })),
  complexity: 'Build is O(n) time and O(n) space. Each sumRange query is O(1) time.',
  question: 'Given an immutable integer array, answer many queries for the sum of nums[left..right] inclusive.',
  approaches: [
    { name: 'Prefix sums', intuition: 'Store running totals once. A range is the total through right minus the total before left.', time: 'O(n) build, O(1) per query', space: 'O(n)' },
  ],
}

function RangeSumQueryImmutableVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RangeSumScene run={run} step={step} />} />
}

export default withProblemStory(RangeSumQueryImmutableVisualizer, storyGuide);
