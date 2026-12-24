import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ExpressionStackView from './ExpressionStackView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "JSON string holding the expression (e.g. \"add(1,mul(2,-3))\")",
  url: "https://leetcode.com/problems/evaluate-valid-expressions/",
  complexity: "O(L) time for an expression of length L, with O(depth) recursion space. Division is exact, so integer division is safe. The visualization caps the text at 80 characters and writes it without spaces.",
  question: "Evaluate a nested expression made from add, sub, mul and div calls with integer arguments.",
  approaches: [
    { name: "Recursive descent", intuition: "Read each call, evaluate its two arguments recursively, and apply the operator.", time: "O(L)", space: "O(depth)" },
    { name: "Explicit stack", intuition: "Push each open call onto a stack and reduce it when both arguments are known.", time: "O(L)", space: "O(L)" },
  ],
  examples: [
    { label: "Nested product", input: "\"add(1,mul(2,-3))\"" },
    { label: "Exact division", input: "\"div(sub(10,4),3)\"" },
    { label: "Mixed operators", input: "\"sub(mul(-2,add(3,4)),div(12,-4))\"" },
    { label: "Single number", input: "\"7\"" },
    { label: "Negative division", input: "\"div(-9,-3)\"" },
    { label: "Deep nesting at 78 characters", input: "\"add(add(add(add(add(add(add(add(add(add(add(1,1),1),1),1),1),1),1),1),1),1),1)\"" },
    { label: "Long run: six operations", input: "\"mul(mul(sub(add(sub(sub(2,2),1),4),3),2),1)\"" },
  ],
}

const renderVisual = ({ run, step }) => <ExpressionStackView run={run} step={step} />

const renderReasoning = ({ run, step }) => (
        <p>
          {step ? step.message : ''} {run ? `Result: ${JSON.stringify(run.result)}.` : ''}
        </p>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem3749Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
  )
}
