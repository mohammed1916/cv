import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/non-overlapping-intervals.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import IntervalTimelineScene from './Problem435Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '435',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Intervals as a JSON array of [start, end] pairs',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.val })),
  complexity: 'Time is O(n log n) for the sort, then O(n) for the greedy pass. Space is O(n) for the sorted copy (O(log n) extra for the sort in the Python version).',
  question: 'Given intervals, find the fewest intervals to remove so that the rest do not overlap. Intervals that only touch at an endpoint do not overlap.',
  approaches: [
    { name: 'Greedy by earliest end', intuition: 'Keeping the interval that ends earliest leaves the most room; keep every interval that starts at or after the last kept end.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function NonOverlappingIntervalsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <IntervalTimelineScene run={run} step={step} />} />
}

export default withProblemStory(NonOverlappingIntervalsVisualizer, storyGuide);
