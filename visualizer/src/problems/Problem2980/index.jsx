import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No even numbers have been counted yet.' },
    { id: 'even', label: 'Even number', description: 'An even number adds one to the count.' },
    { id: 'odd', label: 'Odd number', description: 'An odd number is skipped.' },
    { id: 'found', label: 'Found', description: 'Two even numbers make a trailing zero possible.' },
    { id: 'done', label: 'Complete', description: 'Report that no pair was found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums: 2 to 20 integers from 1 to 100, e.g. {"nums":[1,2,3,4,5]}',
  url: 'https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/',
  complexity: 'O(n) time and O(1) space. The visualization caps the input at 20 values.',
  question: "Check whether some subset of at least two numbers has a bitwise OR with a trailing zero bit.",
  approaches: [
    { name: "Count evens", intuition: "A trailing zero needs at least two even numbers, so count evens and stop at two.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,3,4,5]}' },
    { label: 'Example 2', input: '{"nums":[1,3,5,7,9]}' },
    { label: "Two equal values", input: '{"nums":[4,4]}' },
    { label: "Extreme values", input: '{"nums":[100,1]}' },
    { label: "All equal values", input: '{"nums":[5,5,5,5,5,5]}' },
    { label: "Long run: 20 values", input: '{"nums":[5,88,69,58,26,72,42,37,16,20,68,71,4,22,78,45,49,81,63,64]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index}
      roleAt={i => (run.input.nums[i] % 2 === 0 ? 'even' : 'odd')} />
    <output aria-label="Even count">{`Even numbers counted: ${step.evens}`}</output>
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

export default function CheckTrailingZeros() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The OR of a set of numbers has a trailing zero only when every number in the set is even, because one odd number sets the lowest bit.</p>
    <p>Two even numbers always form such a set, so counting evens is enough.</p>
  </>} />
}
