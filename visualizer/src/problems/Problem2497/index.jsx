import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Graph', description: 'Build the neighbour list of every node.' },
    { id: 'center', label: 'Center', description: 'Pick the k best positive neighbours of one center.' },
    { id: 'done', label: 'Complete', description: 'Report the best star.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with vals, edges (pairs of node numbers) and k',
  url: 'https://leetcode.com/problems/maximum-star-sum-of-a-graph/',
  complexity: 'O(m log m) time for m edges. The visualization caps the graph at ten nodes.',
  question: "Choose a center node and up to k neighbouring edges to maximise the star sum of values.",
  approaches: [
    { name: "Sort neighbours by value", intuition: "For each center, sort its positive neighbour values and add the largest ones up to k.", time: "O(m log m)", space: "O(m)" },
  ],
  examples: [
    { label: 'Chain with one cut', input: '{"vals":[5,-2,7,1],"edges":[[0,1],[1,2],[2,3]],"k":1}' },
    { label: 'Branching tree with two cuts', input: '{"vals":[-30,15,-7,4,9,-11],"edges":[[0,1],[0,2],[2,3],[2,4],[4,5]],"k":2}' },
    { label: 'Single node, k = 1', input: '{"vals":[7],"edges":[],"k":1}' },
    { label: 'Equal values', input: '{"vals":[5,5,5],"edges":[[0,1],[0,2]],"k":1}' },
    { label: 'Extreme values, k = 10', input: '{"vals":[100,-100,100,-100,100,-100,100,-100,100,-100],"edges":[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7],[0,8],[0,9]],"k":10}' },
    { label: 'Long run: 10 nodes', input: '{"vals":[50,82,-93,0,-12,-2,47,94,63,19],"edges":[[3,2],[6,7],[9,7],[8,0],[6,4],[5,0],[5,7],[6,1],[6,5],[0,3],[9,1],[0,1],[0,7],[1,4],[6,2]],"k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Node values" length={run.input.vals.length} valueAt={index => run.input.vals[index]} active={step.index} roleAt={index => (step.marked.includes(index) ? 'neighbour' : '')} />
  <output aria-label="Best star sum">{`Best star sum so far: ${step.best ?? '(none)'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumStarSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A star uses one center and at most k of its edges. Only positive neighbour values can help the sum.</p>
    <p>For each center, sort its neighbours by value and take the largest positive ones up to k.</p>
  </>} />
}
