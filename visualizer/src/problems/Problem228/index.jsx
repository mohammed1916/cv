import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/summary-ranges.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RunsScene from './RunsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '228',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Sorted unique integers as a JSON array, e.g. [0, 1, 2, 4]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n): each value is visited once. Space is O(r) for the r ranges written out (the output itself).',
  question: 'Given a sorted list of unique integers, write the smallest list of ranges that covers every value exactly once. A run of one value is written as that value; a longer run is written as "start->end".',
  approaches: [
    { name: 'Single pass with run boundaries', intuition: 'Start a run at a value, extend it while the next value is exactly one larger, then write it out and begin again.', time: 'O(n)', space: 'O(r)' },
  ],
}

function SummaryRangesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RunsScene run={run} step={step} />} />
}

export default withProblemStory(SummaryRangesVisualizer, storyGuide);
