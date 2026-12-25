import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'check', label: 'Check', description: 'Are all the values already equal?' },
    { id: 'and', label: 'AND', description: 'Fold the values into a running bitwise AND.' },
    { id: 'done', label: 'Result', description: 'Zero if already equal, otherwise one operation.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (list of integers)',
  url: 'https://leetcode.com/problems/minimum-operations-to-equalize-array/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps nums at 10 values.',
  question: "Find the fewest operations to make all array values equal, where an operation uses the AND of values.",
  approaches: [
    { name: "Check the AND", intuition: "Check whether the AND of the values allows the array to become equal, then return the count.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[6,10,14]}' },
    { label: 'Already equal', input: '{"nums":[9,9,9,9]}' },
    { label: 'Single value', input: '{"nums":[1]}' },
    { label: 'Equal values', input: '{"nums":[3,3,3]}' },
    { label: 'Largest values', input: '{"nums":[31,31,31,31,31,31,31,31,31,31]}' },
    { label: 'Long run: 10 values', input: '{"nums":[15,12,23,31,12,4,19,26,5,11]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (i <= step.index ? 'folded' : '')} />
    <output aria-label="Running AND">{`running AND = ${step.value ?? '-'}`}</output>
  </>

const renderReasoning = () => <>
    <p>An operation over the whole array replaces every element with the AND of all of them, so one operation always suffices when the values differ.</p>
    <p>The AND shown is the value every element takes after that single operation.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumOperationsToEqualizeArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
