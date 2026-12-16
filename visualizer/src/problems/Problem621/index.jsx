import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/task-scheduler.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TaskSchedulerScene from './TaskSchedulerScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '621',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON: {"tasks": ["A", ...], "n"}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ tasks: example.tasks, n: example.n }) })),
  complexity: 'Time is O(m) to count m tasks (at most 26 letters are stored). Space is O(1) beyond the frequency map. The visual previews only part of the skeleton.',
  question: 'Given a list of CPU tasks, each a letter, and a cooldown n, find the least number of time units needed to run all tasks when identical tasks must be at least n units apart. Idle units are allowed.',
  approaches: [
    { name: 'Frequency skeleton formula', intuition: 'The most frequent task sets the skeleton: (maxFreq − 1) blocks of n + 1 slots, then one slot per most-frequent letter. If there are more tasks than the skeleton holds, no idle time is needed and the answer is the task count.', time: 'O(m)', space: 'O(1)' },
  ],
}

function TaskSchedulerVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ step }) => <TaskSchedulerScene step={step} />} />
}

export default withProblemStory(TaskSchedulerVisualizer, storyGuide);
