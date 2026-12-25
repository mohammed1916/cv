import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BandWindowView from './BandWindowView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a zero total.' },
    { id: 'window', label: 'Band', description: 'Find the second amounts that fit.' },
    { id: 'add', label: 'Add', description: 'Add the band size to the total.' },
    { id: 'done', label: 'Result', description: 'Report the number of splits.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and limit, e.g. {"n":5,"limit":2}',
  url: 'https://leetcode.com/problems/distribute-candies-among-children-iii/',
  complexity: 'O(min(n, limit)) time and O(1) space: one band per value of the first child. The visualization caps n and limit at 30.',
  question: "Count the ways to split n candies among three children when no child may receive more than a limit.",
  approaches: [
    { name: "Enumerate first child", intuition: "Loop over the first child's share and count the valid range for the other two in closed form.", time: "O(min(n, limit))", space: "O(1)" },
    { name: "Inclusion-exclusion", intuition: "Count all splits, then subtract those where one child exceeds the limit.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Tight limit', input: '{"n":5,"limit":2}' },
    { label: 'Loose limit', input: '{"n":3,"limit":3}' },
    { label: 'One child', input: '{"n":1,"limit":1}' },
    { label: 'Equal split', input: '{"n":4,"limit":2}' },
    { label: 'Largest n and limit', input: '{"n":30,"limit":30}' },
    { label: 'Limit zero', input: '{"n":5,"limit":0}' },
    { label: 'Long run: n = 29', input: '{"n":29,"limit":10}' },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <BandWindowView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function DistributeCandiesAmongChildrenIII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderStep}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>For each first-child amount the valid second amounts form one contiguous range, so its size is a subtraction instead of a loop.</p>
    </>} />
}
