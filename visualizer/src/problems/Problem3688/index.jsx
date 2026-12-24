import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a result of 0.' },
    { id: 'take', label: 'Even', description: 'OR an even number into the result.' },
    { id: 'skip', label: 'Odd', description: 'Skip an odd number.' },
    { id: 'done', label: 'Complete', description: 'Report the OR of the even numbers.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integers from 1 to 100 (JSON object with nums)',
  url: 'https://leetcode.com/problems/bitwise-or-of-even-numbers-in-an-array/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the list at 12 numbers.',
  question: "Return the bitwise OR of all even numbers in an array.",
  approaches: [
    { name: "Single pass OR", intuition: "Scan the array once and OR together the even values.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"nums":[1,2,4,5,6]}' },
    { label: 'All odd', input: '{"nums":[1,3,5]}' },
    { label: 'Single number', input: '{"nums":[1]}' },
    { label: 'Equal numbers', input: '{"nums":[4,4,4]}' },
    { label: 'Largest values allowed', input: '{"nums":[100,99]}' },
    { label: 'Long run: 12 numbers', input: '{"nums":[28,39,58,61,8,3,6,17,16,71,82,53]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Numbers in nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]}
      active={step.index} roleAt={index => (index <= step.index ? (run.input.nums[index] % 2 === 0 ? 'even' : 'odd') : '')} />
    <output aria-label="Running OR">{`Running OR of evens: ${step.result}`}</output>
  </>

const renderReasoning = () => <>
    <p>Only the even numbers are OR-ed together. An empty set of even numbers gives 0, which is the starting value.</p>
    <p>OR keeps every bit that is set in any chosen number, so the running result only grows.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function BitwiseOrOfEvens() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
