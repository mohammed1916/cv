import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ElementChainView from './ElementChainView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "List of positive integers (e.g. [1,8,5,9])",
  url: "https://leetcode.com/problems/minimum-operations-to-make-the-array-beautiful/",
  complexity: "Dynamic search over candidate values: O(n times V squared) time in the simple form used here, where V is twice the largest input value, and O(V) space per layer. A greedy smallest-multiple choice is not enough, so every candidate keeps its cheapest chain. The visualization caps the array at 8 values of at most 20.",
  question: "Find the fewest operations to make an array beautiful, where each step changes the value at a position.",
  approaches: [
    { name: "Reach by dividing values", intuition: "Track the cheapest cost to reach each value that divides the next position's values.", time: "O(n * max value)", space: "O(max value)" },
  ],
  examples: [
    { label: "Expensive middle", input: "[1,8,5,9]" },
    { label: "Small chain", input: "[4,6,9]" },
    { label: "Mixed start", input: "[3,7,2,11]" },
    { label: 'Single value', input: '[6]' },
    { label: 'Equal values', input: '[5,5,5]' },
    { label: 'Alternating extremes', input: '[20,1,20,1,20,1,20,1]' },
    { label: 'Long run: 8 values', input: '[13,16,7,14,13,16,7,2]' },
  ],
}

const renderVisual = ({ run, step }) => <ElementChainView run={run} step={step} />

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

export default function Problem3717Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
  )
}
