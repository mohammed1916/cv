import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import FrequencyCountTable from '../../components/shared/FrequencyCountTable'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'All values start on the right side.' },
    { id: 'scan', label: 'Middle value', description: 'Use each value as the middle of a triplet.' },
    { id: 'done', label: 'Complete', description: 'Report the count modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array nums of integers 0 to 100 (JSON object)',
  url: 'https://leetcode.com/problems/count-special-triplets/',
  complexity: 'O(n) time with hash counts. The visualization caps input at 30 values.',
  question: "Count index triples i < j < k where the middle value is double each outer value.",
  approaches: [
    { name: "Hash counts while scanning", intuition: "Keep counts of values seen to the left and to the right of each middle position, then multiply matching counts.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two doubles', input: '{"nums":[8,4,2,8,4]}' },
    { label: 'Zeros', input: '{"nums":[0,1,0,0]}' },
    { label: 'Three zeros', input: '{"nums":[0,0,0]}' },
    { label: 'All equal values', input: '{"nums":[5,5,5,5]}' },
    { label: 'Largest value 100', input: '{"nums":[100,0,100,100,0,100,100]}' },
    { label: 'Long run: 30 values', input: '{"nums":[31,14,77,2,65,53,71,21,79,10,15,18,48,73,36,21,74,99,44,21,96,71,70,29,9,36,100,4,53,26]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => {
  const { nums } = run.input
  return <>
    <IndexedSequence label="nums" length={nums.length} valueAt={i => nums[i]} active={step.index}
      roleAt={i => (step.index >= 0 && i < step.index ? 'left' : i > step.index && step.index >= 0 ? 'right' : '')} />
    <FrequencyCountTable title="Left counts" entries={step.left} />
    <FrequencyCountTable title="Right counts" entries={step.right} />
    <output aria-label="Triplets so far">{`Triplets so far: ${step.total}${step.target !== undefined ? `. Target ${step.target}, adding ${step.contribution}` : ''}`}</output>
  </>
}

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function SpecialTriplets() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>In a special triplet the middle value x pairs with two copies of 2x, one on each side.</p>
    <p>Sweeping left to right, the right side loses the current value and the left side gains it, so each product is ready in constant time.</p>
  </>} />
}
