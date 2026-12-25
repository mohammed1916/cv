import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import BitColumns from './BitColumns'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a total of 0.' },
    { id: 'fold', label: 'Fold XOR', description: 'XOR each value into the total.' },
    { id: 'diff', label: 'Difference', description: 'Compare the total with k.' },
    { id: 'bit', label: 'Flip bit', description: 'Remove one differing bit, which costs one flip.' },
    { id: 'done', label: 'Complete', description: 'Report the flip count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (up to 20 values from 0 to 15) and k (0 to 15)',
  url: 'https://leetcode.com/problems/minimum-number-of-operations-to-make-array-xor-equal-to-k/',
  complexity: 'O(n) time and O(1) space.',
  question: "Find the fewest bit flips needed in an array so that the XOR of all values equals k.",
  approaches: [
    { name: "XOR difference and bit count", intuition: "XOR all values, compare with k, and count the set bits of the difference.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums": [7,4,1], "k": 5}' },
    { label: 'Example 2', input: '{"nums": [9,9,6], "k": 0}' },
    { label: "Single zero", input: '{"nums":[0],"k":0}' },
    { label: "All equal values", input: '{"nums":[4,4,4,4],"k":4}' },
    { label: "Largest values", input: '{"nums":[15,15,15],"k":15}' },
    { label: "Long run: 20 values", input: '{"nums":[8,5,1,3,4,4,4,15,9,8,0,4,14,15,14,14,13,4,12,1],"k":7}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => (
    <>
      <table aria-label="XOR state">
        <tbody>
          <tr><th scope="row">Values</th><td>{run.nums.join(', ')}</td></tr>
          <tr><th scope="row">Total XOR</th><td>{step.total}</td></tr>
          <tr><th scope="row">Differing bits</th><td>{step.diff ?? 'not yet computed'}</td></tr>
          <tr><th scope="row">Flips</th><td>{step.flips}</td></tr>
        </tbody>
      </table>
      {step.phase !== 'start' && step.phase !== 'fold' && <BitColumns total={step.total} k={run.k} diff={step.diff} />}
    </>
  )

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

export default function XorToK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Flipping one bit of one element changes the XOR of the whole array in exactly that bit.</p>
    <p>So the fewest flips equal the number of bits where the array XOR differs from k.</p>
  </>} />
}
