import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bounds', description: 'Set the search bounds from the smallest and largest house values.' },
    { id: 'probe', label: 'Test capability', description: 'Walk the houses, robbing each one within the cap and skipping its neighbour.' },
    { id: 'done', label: 'Answer', description: 'Report the smallest capability that allows k robberies.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 10 house values, 1 to 20) and k (JSON)',
  url: 'https://leetcode.com/problems/house-robber-iv/',
  complexity: 'O(n log(max value)) time. The visualization caps the input at 10 houses.',
  question: "Rob houses with no two adjacent; minimise the largest cost among robbed houses while robbing at least k.",
  approaches: [
    { name: "Binary search on capability", intuition: "Test whether a capability lets a greedy scan rob at least k houses.", time: "O(n log(max value))", space: "O(1)" },
  ],
  examples: [
    { label: 'Six houses, k three', input: '{"nums":[15,4,11,6,2,9],"k":3}' },
    { label: 'Equal houses, k two', input: '{"nums":[7,7,7,7],"k":2}' },
    { label: 'Single house', input: '{"nums":[5],"k":1}' },
    { label: 'Equal houses', input: '{"nums":[4,4,4,4],"k":2}' },
    { label: 'Alternating largest values', input: '{"nums":[20,1,20,1,20,1,20,1,20,1],"k":5}' },
    { label: 'Long run: ten houses', input: '{"nums":[7,17,6,3,13,15,17,18,4,14],"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <AnswerRangeBar title="Capability search" min={run.domain[0]} max={run.domain[1]} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
    <IndexedSequence label="Houses" length={run.sorted.length} valueAt={i => run.sorted[i]} roleAt={i => (step.picked || []).includes(i) ? 'robbed' : ''} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function HouseRobberFour() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A capability works when at least k houses with values within it can be robbed with no two neighbours taken.</p>
    <p>Taking the leftmost eligible house and skipping its neighbour gives the maximum count for a cap, and a higher cap never robs fewer houses.</p>
  </>} />
}
