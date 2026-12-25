import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'One each', description: 'Every child receives one dollar first.' },
    { id: 'eight', label: 'Top up', description: 'Add 7 dollars to a child so that child holds 8.' },
    { id: 'fix', label: 'Repair', description: 'Undo one 8 if the leftover would force a child to 4 or leave 9 or more.' },
    { id: 'done', label: 'Complete', description: 'Report the count of children with exactly 8 dollars.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with integer money and children',
  url: 'https://leetcode.com/problems/distribute-money-to-maximum-children/',
  complexity: 'O(children) time. The visualization caps children at twenty.',
  question: "Give each child at least one dollar with eight dollars each to spend, avoiding a child with exactly four, and maximise the children with eight.",
  approaches: [
    { name: "One each, then top up", intuition: "Give each child one dollar, then top up as many children as the money allows to eight, avoiding the forbidden amount.", time: "O(children)", space: "O(1)" },
  ],
  examples: [
    { label: 'Fifty money, six children', input: '{"money":50,"children":6}' },
    { label: 'Fewer coins than children', input: '{"money":4,"children":9}' },
    { label: 'Zero money for one child', input: '{"money":0,"children":1}' },
    { label: 'Money equals child count', input: '{"money":8,"children":8}' },
    { label: 'Largest money and children', input: '{"money":200,"children":20}' },
    { label: 'Long run: 19 children', input: '{"money":173,"children":19}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Dollars per child" length={run.input.children} valueAt={index => step.alloc[index]} active={step.index} roleAt={index => (step.alloc[index] === 8 ? 'eight' : '')} />
    <output aria-label="Money left">{`Dollars left to hand out: ${step.left}, children with 8: ${step.eights}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DistributeMoneyMaximumChildren() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each child must get at least one dollar, and nobody may get exactly four. Starting with one dollar each, the rest is handed out in blocks of seven, which turns a child into exactly 8.</p>
    <p>If every child already has 8 and money is left over, or only one child is left and exactly three dollars remain, one 8 has to give way.</p>
  </>} />
}
