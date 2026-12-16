import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/262.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TripsAndUsersScene from './TripsAndUsersScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '262',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Trips and users as [trips, users] (JSON)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'SQL problem. The simulation is O(T + U) for T trips and U users with hash lookups. Space is O(U + D) for the ban set and D counted days.',
  question: 'SQL problem: for each request day, find the share of cancelled trips among trips where neither the client nor the driver is banned, rounded to two decimals. This page simulates that query logic; it does not execute SQL.',
  approaches: [
    { name: 'Exclude banned parties, then group by day', intuition: 'Build the ban set, skip any trip touching it, then count total and cancelled trips per day and round the ratio.', time: 'O(T + U)', space: 'O(U + D)' },
  ],
}

function TripsAndUsersVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TripsAndUsersScene run={run} step={step} />} />
}

export default withProblemStory(TripsAndUsersVisualizer, storyGuide);
