import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import NumberLineView from './NumberLineView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2195',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with nums and k, e.g. {"nums":[5,6,8],"k":2}',
  url: 'https://leetcode.com/problems/append-k-integers-with-minimal-sum/',
  complexity: 'O(n log n) time for the sort and O(n + k) for the gap walk. The page caps the list at 10 values and k at 10.',
  question: "Append k distinct positive integers that are not already in an array so that the total added sum is as small as possible.",
  approaches: [
    { name: "Fill the gaps from one upward", intuition: "Walk the sorted distinct values and take each unused positive integer in order until k are chosen.", time: "O(n log n)", space: "O(1) extra" },
  ],
  examples: [
    { label: 'Gap fill', input: '{"nums":[5,6,8],"k":2}' },
    { label: 'Start at one', input: '{"nums":[1,2,3],"k":2}' },
    { label: 'Single value', input: '{"nums":[7],"k":3}' },
    { label: 'Smallest input', input: '{"nums":[1],"k":1}' },
    { label: 'Repeated values', input: '{"nums":[4,4,4,9],"k":3}' },
    { label: 'Long run: 10 values', input: '{"nums":[2,9,4,11,6,13,8,15,10,17],"k":10}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <NumberLineView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2195Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
