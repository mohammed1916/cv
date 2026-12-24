import { StoryGuideContext } from '../../components/shared/StoryGuideContext';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/maximum-gap.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MaximumGapScene from './MaximumGapScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '164',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (JSON array of integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) with n buckets and one pass per value. Space is O(n) for the buckets. Visual trace view limit: 64 values.',
  question: 'Given integers, return the largest difference between two neighbours after sorting, without sorting directly. Return 0 for fewer than two values.',
  approaches: [
    { name: 'Bucket sort by value range', intuition: 'Use n buckets of width ceil(range / (n − 1)). Gaps inside a bucket are smaller than the width, so the answer is between buckets: compare each bucket’s minimum with the previous non-empty bucket’s maximum.', time: 'O(n)', space: 'O(n)' },
  ],
}

function MaximumGapVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MaximumGapScene run={run} step={step} />} />
}

export default function WithStoryGuide() {
  return <StoryGuideContext.Provider value={storyGuide}><MaximumGapVisualizer /></StoryGuideContext.Provider>
}
