import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/implement-stack-using-queues.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MyStackScene from './MyStackScene';
import OverviewVisual from './OverviewVisual';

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

const renderVisual = ({ run, step }) => <MyStackScene run={run} step={step} />

// Edge cases whose example input builds a valid trace with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { assertWorkspaceRun(algorithm, buildTrace(parseInput(item.inputExample))); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function ImplementStackUsingQueuesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default ImplementStackUsingQueuesVisualizer;

