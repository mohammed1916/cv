import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import PairGridView from './PairGridView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2183',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with nums and k, e.g. {"nums":[1,2,3,4,5],"k":2}',
  url: 'https://leetcode.com/problems/count-array-pairs-divisible-by-k/',
  complexity: 'O(n^2) pair checks in this visualization. The efficient version groups values by gcd with k. The page caps n at 10 and values at 30.',
  question: "Count pairs of positions whose product is divisible by k.",
  approaches: [
    { name: "Group by gcd and match complements", intuition: "Only gcd(value, k) matters; count the values per gcd and match each gcd with the gcds whose product is a multiple of k.", time: "O(n * d(k))", space: "O(n + d(k))" },
  ],
  examples: [
    { label: 'Five values', input: '{"nums":[1,2,3,4,5],"k":2}' },
    { label: 'No pair', input: '{"nums":[1,2,3,4],"k":5}' },
    { label: 'Split factors', input: '{"nums":[2,3],"k":6}' },
    { label: 'Single value', input: '{"nums":[6],"k":6}' },
    { label: 'Equal values', input: '{"nums":[2,2,2],"k":4}' },
    { label: 'No divisible pairs', input: '{"nums":[1,1,1],"k":7}' },
    { label: 'Largest values and k', input: '{"nums":[30,30,30,30,30,30,30,30,30,30],"k":30}' },
    { label: 'Long run: 10 values', input: '{"nums":[26,4,2,17,10,19,17,18,14,2],"k":12}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PairGridView run={run} step={step} />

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

export default function Problem2183Visualizer() {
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
