import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/implement-stack-using-queues.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MyStackScene from './MyStackScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '225',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Calls as a JSON array, e.g. [["push", 4], ["top"], ["pop"], ["empty"]]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'push costs O(n) because older values are re-queued; pop, top and empty cost O(1). Space is O(n) for the values in the two queues.',
  intuition: 'Keep the newest value at the front of q1. After every push, move the older values behind it, so the front of the queue is always the top of the stack.',
  question: 'Build a last-in, first-out stack that only uses first-in, first-out queue operations (enqueue at the back, dequeue or read at the front).',
  approaches: [
    { name: 'Two queues, re-queue on push', intuition: 'On push, enqueue the new value into the scratch queue, move the older values behind it, then swap the queues. The stack top is always at the front of the main queue.', time: 'push O(n), pop O(1)', space: 'O(n)' },
  ],
}

function ImplementStackUsingQueuesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <MyStackScene run={run} step={step} />} />
}

export default withProblemStory(ImplementStackUsingQueuesVisualizer, storyGuide);
