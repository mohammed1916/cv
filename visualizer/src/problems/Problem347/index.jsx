import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/top-kfrequent.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TopKFrequentScene from './TopKFrequentScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '347',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(text)),
  inputLabel: 'JSON: {"nums": [integers], "k": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, k: example.k }),
  })),
  complexity: 'Time is O(n) for counting and bucketing, plus the scan over buckets. Space is O(n) for the counts and buckets.',
  question: 'Given an integer array and a number k, return the k values that occur most often. The answer is unique.',
  approaches: [
    { name: 'Bucket sort by frequency', intuition: 'Count values, put each value into the bucket whose index is its count, then read buckets from the highest index down until k values are collected.', time: 'O(n)', space: 'O(n)' },
  ],
}

function TopKFrequentVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TopKFrequentScene run={run} step={step} />} />
}

export default withProblemStory(TopKFrequentVisualizer, storyGuide);
