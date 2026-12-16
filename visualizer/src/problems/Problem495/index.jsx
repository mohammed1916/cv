import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/teemo-attacking.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TeemoTimelineScene from './TeemoTimelineScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '495',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with sorted timeSeries and duration (visual shows up to 30 attacks)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ timeSeries: example.timeSeries, duration: example.duration }) })),
  complexity: 'Time is O(n) for one pass over the sorted attack times. Space is O(1) beyond the input.',
  question: 'Each attack poisons a target for a fixed number of seconds, and a new attack resets the poison. Find the total number of seconds the target is poisoned.',
  approaches: [
    { name: 'Sum the gaps', intuition: 'Add min(duration, gap to the next attack) for each attack, and the full duration for the last one.', time: 'O(n)', space: 'O(1)' },
    { name: 'Mark every second', intuition: 'Mark each poisoned second in a set and count the marks. Correct, but it costs time proportional to the total duration.', time: 'O(n × duration)', space: 'O(total poisoned seconds)' },
  ],
}

function TeemoAttackingVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TeemoTimelineScene run={run} step={step} />} />
}

export default withProblemStory(TeemoAttackingVisualizer, storyGuide);
