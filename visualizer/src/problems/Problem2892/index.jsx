import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GroupRunView from './GroupRunView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (positive integers) and k, e.g. {"nums":[2,3,4],"k":12}',
  url: 'https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/',
  complexity: 'O(n) time and O(1) extra space: each value is visited once and only the open group product is kept. The visualization caps nums at 20 values up to 1000 with k up to 10^6; official bounds were not verified for this teaching version.',
  question: "Repeatedly replace adjacent pairs with their product when the product stays within a limit, and find the smallest length that can remain.",
  approaches: [
    { name: "Greedy group with running product", intuition: "Extend the current group while the product stays within the limit, and start a new group when it would overflow.", time: "O(n)", space: "O(1)" },
    { name: "Dynamic programming over splits", intuition: "Try every grouping of consecutive values.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed run', input: '{"nums":[2,3,4,5,6],"k":30}' },
    { label: 'Large value stands alone', input: '{"nums":[9,1,8,7,1],"k":8}' },
    { label: 'All merge', input: '{"nums":[1,1,1,1],"k":1}' },
    { label: 'Equal values', input: '{"nums":[4,4,4,4,4,4],"k":16}' },
    { label: 'Several splits', input: '{"nums":[5,2,3,1,6,2,7],"k":12}' },
    { label: "Single element", input: "{\"nums\":[1],\"k\":1}" },
    { label: "Equal large values, k = 1000", input: "{\"nums\":[1000,1000,1000],\"k\":1000}" },
    { label: "Largest values and k", input: "{\"nums\":[1000,1,1000,1,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000],\"k\":1000000}" },
    { label: "Long run: 20 values", input: "{\"nums\":[357,594,996,720,805,2,903,155,712,723,972,215,697,542,328,463,630,271,890,215],\"k\":5000}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <GroupRunView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function MinimizingArrayAfterReplacingPairs() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ run, step }) => (
        <p>
          {step.message} {run ? `Final length: ${run.result}.` : ''}
        </p>
      )}
    />
  )
}
