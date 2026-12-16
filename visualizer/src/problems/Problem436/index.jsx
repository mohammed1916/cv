import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-right-interval.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FindRightIntervalScene from './FindRightIntervalScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '436',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Intervals (JSON array of [start, end]; starts unique)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.intervals) })),
  complexity: 'Time is O(n log n): one sort of the starts plus a binary search per interval. Space is O(n) for the sorted order and the answer.',
  question: 'For each interval, report the index of the interval whose start is the smallest start that is at least this interval end, or -1 when none exists.',
  approaches: [
    { name: 'Sort starts and binary search', intuition: 'Sort the starts once, then find the first start at or after each end with a lower-bound binary search.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function FindRightIntervalVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FindRightIntervalScene run={run} step={step} />} />
}

export default withProblemStory(FindRightIntervalVisualizer, storyGuide);
