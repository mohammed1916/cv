import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import TripGraphView from './TripGraphView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2247',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with n, edges ([a, b, cost]) and k',
  url: 'https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/',
  complexity: 'O(2^n * n^2) time and O(2^n * n) space for the bitmask table. The visualization caps the graph at 6 cities.',
  question: "Find the maximum total cost of a trip that uses at most k highways and visits distinct cities.",
  approaches: [
    { name: "Bitmask dynamic programming over visited cities", intuition: "dp[mask][v] holds the best cost of a trip that visits exactly the cities in the mask and ends at v.", time: "O(2^n * n^2)", space: "O(2^n * n)" },
  ],
  examples: [
    { label: 'k = 2', input: '{"n":4,"edges":[[0,2,4],[2,3,1],[3,1,6],[0,1,2]],"k":2}' },
    { label: 'k = 3', input: '{"n":4,"edges":[[0,2,4],[2,3,1],[3,1,6],[0,1,2]],"k":3}' },
    { label: 'Too many highways', input: '{"n":4,"edges":[[0,2,4],[2,3,1],[3,1,6],[0,1,2]],"k":4}' },
    { label: 'Single city', input: '{"n":1,"edges":[],"k":0}' },
    { label: 'Equal costs tie', input: '{"n":3,"edges":[[0,1,5],[1,2,5],[0,2,5]],"k":2}' },
    { label: 'Largest graph: six cities', input: '{"n":6,"edges":[[0,1,100],[1,2,3],[2,3,50],[3,4,7],[4,5,100],[5,0,2],[1,4,9]],"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <TripGraphView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2247Visualizer() {
  return (
    <GuidedProblemWorkspace edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
