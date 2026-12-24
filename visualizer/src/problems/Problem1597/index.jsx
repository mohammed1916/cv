import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import ExpressionTreeView from './ExpressionTreeView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Both stacks begin empty.' },
    { id: 'read', label: 'Read', description: 'Take the next token from the left.' },
    { id: 'leaf', label: 'Operand', description: 'A number becomes a leaf node.' },
    { id: 'open', label: 'Open', description: 'A "(" waits on the operator stack.' },
    { id: 'compare', label: 'Compare', description: 'Check precedence before pushing an operator.' },
    { id: 'combine', label: 'Combine', description: 'Pop an operator and two operands into a node.' },
    { id: 'discard', label: 'Close', description: 'Remove the matching "(".' },
    { id: 'push', label: 'Push', description: 'Store the operator for later.' },
    { id: 'finish', label: 'Drain', description: 'Combine whatever operators remain.' },
    { id: 'done', label: 'Result', description: 'The last operand is the root.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Infix string in double quotes (e.g. "12+3*4")',
  url: 'https://leetcode.com/problems/build-binary-expression-tree-from-infix-expression/',
  complexity: 'O(n) time and O(n) space for n tokens, using two stacks. Each token is read once and each node is combined once. The visualization caps the string at 21 characters with no spaces; the tree is drawn with the operators and numbers as written.',
  question: "Build an expression tree from an infix arithmetic expression.",
  approaches: [
    { name: "Two-stack shunting-yard", intuition: "Push numbers as leaves and combine operators by precedence, using a stack for operators and a stack for subtrees.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Precedence', input: '"12+3*4"' },
    { label: 'Left associativity', input: '"100/7/2"' },
    { label: 'Parentheses', input: '"(2+9)*(10-4)/3"' },
    { label: "Single number", input: "\"7\"" },
    { label: "Same precedence, left to right", input: "\"9-3-2\"" },
    { label: "Nested groups, twenty-one characters", input: "\"(9+9)*(9+9)*(9+9)*9\"" },
    { label: "Long run: 21 characters", input: "\"3*2/5/3-3+7/4/5*1-8+7\"" },
  ],
}

const renderVisualStep = ({ run, step }) => <ExpressionTreeView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BuildExpressionTree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={renderVisualStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Operators wait on their stack until a weaker or equal operator arrives, so higher-precedence work is grouped into subtrees first.</p>
    </>}
  />
}
