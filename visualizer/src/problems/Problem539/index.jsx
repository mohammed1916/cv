import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-time-difference.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DayClockScene from './DayClockScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '539',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Time points as a JSON array of "HH:MM" strings',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.timePoints) })),
  complexity: 'Time is O(n log n) because of the sort, where n is the number of time points. Space is O(n) for the minute values.',
  question: 'Given clock times in HH:MM form, find the smallest difference in minutes between any two of them, treating the clock as circular across midnight.',
  approaches: [
    { name: 'Sort the minutes and compare neighbours', intuition: 'Once the times are sorted, the closest pair is always adjacent. Add one more candidate for the gap that wraps from the last time through midnight to the first.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function MinimumTimeDifferenceVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DayClockScene run={run} step={step} />} />
}

export default withProblemStory(MinimumTimeDifferenceVisualizer, storyGuide);
