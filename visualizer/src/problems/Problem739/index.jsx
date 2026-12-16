import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/daily-temperatures.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DailyTemperaturesScene from './DailyTemperaturesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '739',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Temperatures (JSON array of integers 30 to 100)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.temps) })),
  complexity: 'Time is O(n) because each index is pushed once and popped at most once. Space is O(n) for the stack and the answer.',
  question: 'Given daily temperatures, return an array whose i-th value is how many days you must wait after day i for a strictly warmer day. Use 0 when no warmer day comes.',
  approaches: [
    { name: 'Monotonic decreasing stack', intuition: 'Keep indices of days still waiting for a warmer day. A warmer day pops and resolves every colder day on top.', time: 'O(n)', space: 'O(n)' },
    { name: 'Nested scan', intuition: 'For each day, scan forward until a warmer day appears. Simple, but it repeats work.', time: 'O(n²)', space: 'O(1) extra' },
  ],
}

function DailyTemperaturesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DailyTemperaturesScene run={run} step={step} />} />
}

export default withProblemStory(DailyTemperaturesVisualizer, storyGuide);
