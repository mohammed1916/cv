import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/min-stack.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import MinStackScene from './MinStackScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '155',
  parse: parseInput,
  build: ops => assertWorkspaceRun(algorithm, buildTrace(ops)),
  inputLabel: 'Operations as a JSON array of push, pop, top and getMin',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.ops) })),
  complexity: 'Every operation takes O(1) time. Space is O(n) for the two stacks.',
  question: 'Design a stack that supports push, pop, top and retrieving the minimum value in constant time.',
  intuition: 'We apply each operation in turn and repeat until the last one, and every push also stores the minimum at its depth.',
  approaches: [
    { name: 'Parallel minimum stack', intuition: 'Store with each value the smallest value at or below it, so the top of the companion stack is always the current minimum.', time: 'O(1) per operation', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <MinStackScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinStackVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Each stack entry stores the minimum seen up to that point, so popping restores the previous minimum without scanning the stack."}</p></>} />
}
