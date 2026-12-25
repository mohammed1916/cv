import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/random-pick-with-weight.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import RandomPickWithWeightScene from './RandomPickWithWeightScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '528',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'w (JSON array of positive integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.w) })),
  complexity: 'Constructor is O(n) for the prefix sums. Each pick is O(log n) by binary search. Space is O(n).',
  question: 'Given positive weights, pick an index at random so that index i is chosen with probability w[i] divided by the sum of all weights.',
  approaches: [
    { name: 'Prefix sums with binary search', intuition: 'Lay the weights end to end as consecutive integer intervals. Draw one integer in the total range and binary-search for the interval that contains it.', time: 'O(n) setup, O(log n) per pick', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <RandomPickWithWeightScene run={run} step={step} />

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

export default function RandomPickWithWeightVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"A running prefix sum turns the weights into ranges. A random target inside the total range is located with binary search."}</p></>} />
}
