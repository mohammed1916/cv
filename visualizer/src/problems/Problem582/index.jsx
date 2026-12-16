import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/kill-process.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import KillProcessScene from './KillProcessScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '582',
  intuition: 'We do this step for each process on the stack and repeat until every descendant is killed, then stop and return the list.',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Process table (JSON object with pid, ppid and kill)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ pid: example.pid, ppid: example.ppid, kill: example.kill }),
  })),
  complexity: 'Time is O(n) for n processes: one pass builds the children map and the search visits each process once. Space is O(n) for the map, the stack and the result.',
  question: 'Given parallel lists of process IDs and parent IDs, list every process that is terminated when one chosen process is killed, including all of its descendants.',
  approaches: [
    { name: 'Depth-first search from the kill target', intuition: 'Build a parent-to-children map, then recurse into every child of each killed process.', time: 'O(n)', space: 'O(n)' },
    { name: 'Breadth-first search', intuition: 'Use a queue instead of recursion to visit the same descendants level by level.', time: 'O(n)', space: 'O(n)' },
  ],
}

function KillProcessVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <KillProcessScene run={run} step={step} />} />
}

export default withProblemStory(KillProcessVisualizer, storyGuide);
