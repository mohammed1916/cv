import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/implement-queue-using-stacks.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ImplementQueueUsingStacksScene from './ImplementQueueUsingStacksScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '232',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Operations (JSON array of [name, value?])',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Each element moves from the inbox to the outbox at most once, so push, pop, peek and empty take amortised O(1) time. Space is O(n) for the two stacks.',
  question: 'Build a first-in, first-out queue that supports push, pop, peek and empty, using only last-in, first-out stacks.',
  approaches: [
    { name: 'Two stacks with lazy transfer', intuition: 'Push onto an inbox stack. When the front is needed and the outbox is empty, pour the inbox into the outbox, which reverses the order so the oldest value is on top.', time: 'Amortised O(1)', space: 'O(n)' },
  ],
};

const renderVisual = ({ run, step }) => <ImplementQueueUsingStacksScene run={run} step={step} />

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

function ImplementQueueUsingStacksVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default ImplementQueueUsingStacksVisualizer;

