import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const show = value => (value === Infinity ? '∞' : String(value))

const definition = {
  phases: [
    { id: 'start', label: 'Nothing covered', description: 'Covering zero walls costs nothing.' },
    { id: 'wall', label: 'Consider wall', description: 'Paying for this wall adds its coverage.' },
    { id: 'done', label: 'Complete', description: 'Report the cost of covering every wall.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with cost and time arrays of equal length',
  url: 'https://leetcode.com/problems/painting-the-walls/',
  complexity: 'O(n^2) time and O(n) space. The visualization caps input at 10 walls.',
  question: "Given paint costs and times for walls, paint all walls with the minimum cost where a free painter may help.",
  approaches: [
    { name: "Dynamic programming over walls", intuition: "Track the cheapest cost for covering each number of walls, combining paid and free painters.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five walls', input: '{"cost":[7,2,9,4,6],"time":[3,1,4,2,5]}' },
    { label: 'Single wall', input: '{"cost":[5],"time":[1]}' },
    { label: 'Single task', input: '{"cost":[5],"time":[3]}' },
    { label: 'Equal costs and times', input: '{"cost":[4,4,4],"time":[2,2,2]}' },
    { label: 'Largest input', input: '{"cost":[100,100,100,100,100,100,100,100,100,100],"time":[10,10,10,10,10,10,10,10,10,10]}' },
    { label: 'Long run: 10 tasks', input: '{"cost":[4,77,74,99,76,69,82,87,84,41],"time":[6,7,6,5,6,9,8,1,8,5]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Cheapest cost to cover c walls (capped at n)" length={step.best.length} valueAt={index => show(step.best[index])} active={run.input.cost.length} />
    <output aria-label="Step">{step.message}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function PaintingWalls() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The paid painter's wall i takes time[i] units, and during that time the free painter can paint time[i] other walls.</p>
    <p>So a paid wall covers time[i] + 1 walls, and the question becomes the cheapest set of paid walls that covers every wall.</p>
  </>} />
}
