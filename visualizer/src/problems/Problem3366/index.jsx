import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No moves used yet.' },
    { id: 'element', label: 'Element', description: 'Consider the fates of one number.' },
    { id: 'update', label: 'Keep best', description: 'Keep the smallest sum for each usage pattern.' },
    { id: 'done', label: 'Result', description: 'Choose the smallest final sum.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums, k, op1 and op2',
  url: 'https://leetcode.com/problems/minimum-array-sum/description/',
  complexity: 'O(n * op1 * op2) states with at most four fates each. The visualization caps nums at 6 values.',
  question: "Minimise the sum of an array after applying two limited operations to each value.",
  approaches: [
    { name: "Dynamic programming over operations left", intuition: "Track the minimum sum for each count of remaining operations of each kind, value by value.", time: "O(n * op1 * op2)", space: "O(op1 * op2)" },
  ],
  examples: [
    { label: 'Invented set', input: JSON.stringify({ nums: [9, 4, 7], k: 3, op1: 1, op2: 1 }) },
    { label: 'Two halvings', input: JSON.stringify({ nums: [12, 5], k: 4, op1: 2, op2: 0 }) },
    { label: 'Single small value', input: '{"nums":[1],"k":1,"op1":0,"op2":0}' },
    { label: 'Equal values', input: '{"nums":[5,5,5],"k":5,"op1":1,"op2":1}' },
    { label: 'Largest values and limits', input: '{"nums":[30,30,30,30,30,30],"k":15,"op1":4,"op2":4}' },
    { label: 'Long run: 6 values', input: '{"nums":[11,16,3,10,22,25],"k":9,"op1":2,"op2":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at} />
    <ul aria-label="Usage patterns">
      {step.table.map(row => <li key={row.key}>{`used (halve, subtract) = (${row.key}), smallest sum ${row.sum}`}</li>)}
    </ul>
    {step.result !== undefined && <output aria-label="Minimum sum">{`Minimum sum ${step.result}`}</output>}
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumArraySum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each number is independent except for the shared move limits. A table keyed by how many halvings and subtractions were spent stores the smallest sum reachable with that usage.</p>
    <p>When a number gets both moves, the two orders can give different values, so the cheaper order is kept.</p>
  </>} />
}
