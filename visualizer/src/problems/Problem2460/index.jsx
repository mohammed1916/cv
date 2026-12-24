import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2460',
  phases: [
    { id: 'setup', label: 'Setup', description: 'Read the array from the left.' },
    { id: 'compare', label: 'Compare', description: 'Check an adjacent pair.' },
    { id: 'double', label: 'Double', description: 'Double the left value of an equal pair.' },
    { id: 'zero', label: 'Zero', description: 'Zero the right value of the pair.' },
    { id: 'shift', label: 'Shift', description: 'Move the nonzero values to the front.' },
    { id: 'done', label: 'Result', description: 'Return the rearranged array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [2,2,4,4,0]}',
  url: 'https://leetcode.com/problems/apply-operations-to-an-array/',
  complexity: 'O(n) time and O(n) extra space for the output. The visualization caps nums at 30 values.',
  question: "For each adjacent equal pair, double the first and zero the second, then move all zeros to the end.",
  approaches: [
    { name: "Two passes", intuition: "Apply the pair operations left to right, then shift the non-zero values forward.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,2,4,4,0]}' },
    { label: 'Example 2', input: '{"nums":[3,3,1]}' },
    { label: 'Smallest pair', input: '{"nums":[0,0]}' },
    { label: 'Equal values', input: '{"nums":[7,7,7,7,7]}' },
    { label: 'Largest values', input: '{"nums":[1000,0,1000,0,1000,0,1000,0,1000,0,1000,0,1000,0,1000,0,1000,0,1000,0,1000,0,1000,0,1000,0,1000,0,1000,0]}' },
    { label: 'Long run: 30 values', input: '{"nums":[940,365,843,197,52,635,331,568,711,929,277,498,915,701,374,774,696,383,772,483,362,467,195,107,422,842,773,375,823,706]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <IndexedSequence label="array" length={step.state.length} valueAt={i => step.state[i]} active={step.at}
    roleAt={i => (step.phase === 'zero' && i === step.at ? 'zeroed' : step.phase === 'compare' && (i === step.at || i === step.at + 1) ? 'pair' : '')} />
  <p role="status">{step.message}</p>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ApplyOperationsToArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Scanning left to right, an equal adjacent pair becomes a doubled left value and a zero on the right. The doubled value is not compared again, because the scan has already moved past it.</p>
    <p>Moving every nonzero value to the front keeps their order, and the zeros fill the rest.</p>
  </>} />
}
