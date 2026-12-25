import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with every bit of the largest value set.' },
    { id: 'drop', label: 'Clear bit', description: 'A merge plan within k keeps every remaining value free of this bit.' },
    { id: 'keep', label: 'Keep bit', description: 'Clearing this bit is impossible within k merges.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum OR.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (1 to 8 values, 0 to 15) and k (0 to 7), e.g. {"nums":[3,5,3,2,7],"k":2}',
  url: 'https://leetcode.com/problems/minimize-or-of-remaining-elements-using-operations/',
  complexity: 'O(B * n^2) time for B bits, with an O(n^2) segment DP per bit. The visualization caps the input at 8 values.',
  question: "Find the smallest possible OR of the remaining elements after a limited number of merge operations.",
  approaches: [
    { name: "Greedy bits with merge count", intuition: "Decide bits from high to low and check whether the mask can be cleared within the operation budget.", time: "O(B\u00b7n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five values, k of two', input: '{"nums":[3,9,5,6,12],"k":2}' },
    { label: 'Zero k, four values', input: '{"nums":[15,0,7,4],"k":0}' },
    { label: "Single zero", input: '{"nums":[0],"k":0}' },
    { label: "Equal values", input: '{"nums":[5,5,5],"k":0}' },
    { label: "Largest values", input: '{"nums":[15,15,15,15,15,15,15,15],"k":7}' },
    { label: "Long run: 8 values", input: '{"nums":[3,13,5,5,10,13,5,8],"k":5}' },
  ],
}

const bits = v => (v === null || v === undefined ? '-' : v.toString(2).padStart(4, '0'))

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={-1} />
    <table aria-label="Bit decision">
      <tbody>
        <tr><th scope="row">Bit</th><td>{step.bit < 0 ? '-' : step.bit}</td></tr>
        <tr><th scope="row">Candidate</th><td>{bits(step.candidate)}</td></tr>
        <tr><th scope="row">Merges needed</th><td>{step.merges === null ? 'impossible' : step.merges ?? '-'}</td></tr>
        <tr><th scope="row">Answer</th><td>{bits(step.answer)}</td></tr>
      </tbody>
    </table>
    <output aria-label="Merge budget">{`Budget k: ${run.input.k}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function MinimizeOrRemaining() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Merging neighbours replaces a segment with its AND, so the remaining elements are the segment ANDs and the cost is the number of elements merged away.</p>
    <p>Bits are decided from the top. A bit is cleared only when some split keeps every segment AND free of all chosen-cleared bits within k merges.</p>
  </>} />
}
