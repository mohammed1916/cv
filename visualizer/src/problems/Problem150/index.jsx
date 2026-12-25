import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/eval-rpn.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import EvalRPNScene from './EvalRPNScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '150',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tokens (JSON array of strings)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tokens) })),
  complexity: 'Time is O(n) for n tokens, because each token is pushed once and popped at most once. Space is O(n) for the stack.',
  question: 'Evaluate an expression written in postfix (reverse Polish) notation, where each operator applies to the two values before it.',
  intuition: 'Keep numbers on a stack. Each operator takes the two newest values, combines them, and puts the result back.',
  approaches: [
    { name: 'Stack evaluation', intuition: 'Push numbers. When an operator appears, pop the right and left operands, apply the operator, and push the result.', time: 'O(n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <EvalRPNScene run={run} step={step} />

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

export default function EvalRPNVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"A stack holds the operands. Each operator pops two values and pushes the result, so the pop order decides which value is the left operand."}</p></>} />
}
