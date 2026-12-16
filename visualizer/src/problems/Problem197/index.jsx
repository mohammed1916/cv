import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/rising-temperature.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RisingTemperatureScene from './RisingTemperatureScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '197',
  parse: parseInput,
  build: rows => assertWorkspaceRun(algorithm, buildTrace(rows)),
  inputLabel: 'Weather rows (JSON array of {id, recordDate, temperature})',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.weather) })),
  complexity: 'Time is O(n) with a date index (a pairwise comparison would be O(n²)). Extra space is O(n).',
  question: 'Given a Weather table of dates and temperatures, return the ids of days that were warmer than the calendar day immediately before them.',
  intuition: 'Index the rows by date. For each row, compute the calendar day before it and look that date up, so a missing day is never mistaken for a neighbouring stored row.',
  approaches: [
    { name: 'Index by date, look up yesterday', intuition: 'Store each row by its date, then for each row compute the previous date and compare temperatures if that date exists.', time: 'O(n)', space: 'O(n)' },
  ],
};

function RisingTemperatureVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RisingTemperatureScene run={run} step={step} />} />;
}

export default withProblemStory(RisingTemperatureVisualizer, storyGuide);
