import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Order the value and cost pairs by value.' },
    { id: 'accumulate', label: 'Weight', description: 'Add costs from the smallest value up.' },
    { id: 'median', label: 'Median', description: 'Half of the total cost is reached.' },
    { id: 'done', label: 'Result', description: 'Sum the cost of moving every value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and cost of the same length (values 1 to 50, costs 1 to 100)',
  url: 'https://leetcode.com/problems/minimum-cost-to-make-array-equal/',
  complexity: 'O(n log n) time with the sort; the weighted median is found in one pass.',
  question: "Each change of an element costs its price, and you want all elements equal; find the minimum total cost.",
  approaches: [
    { name: "Weighted median", intuition: "The best common value is a weighted median of the elements, so sort and find the point where half the weight lies on each side.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four items with costs', input: '{"nums":[5,9,3,7],"cost":[6,2,8,5]}' },
    { label: 'Equal', input: '{"nums":[2,2,2],"cost":[4,1,9]}' },
    { label: 'Single item', input: '{"nums":[50],"cost":[100]}' },
    { label: 'Equal values', input: '{"nums":[3,3,3,3],"cost":[1,2,3,4]}' },
    { label: 'Largest values', input: '{"nums":[50,1,50,1,50,1,50,1,50,1,50,1],"cost":[100,1,100,1,100,1,100,1,100,1,100,1]}' },
    { label: 'Long run: 12 items', input: '{"nums":[34,25,22,12,32,43,40,44,6,31,24,46],"cost":[71,84,22,23,32,68,84,24,83,19,6,23]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="Sorted value/cost" length={step.sorted.length} valueAt={i => step.sorted[i]} active={step.at}
    roleAt={i => (step.target !== null && i === step.at ? 'target' : i < step.at ? 'counted' : '')} />
  <output aria-label="Weighted median">{`running ${step.running} of ${step.total}, target ${step.target ?? 'pending'}, cost ${step.result ?? 'pending'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumCostToMakeArrayEqual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Moving one value by one step costs its weight, so the total cost is a weighted sum of distances to the target.</p>
    <p>The best target is the weighted median: the first value, in sorted order, where at least half the total weight has been reached.</p>
  </>} />
}
