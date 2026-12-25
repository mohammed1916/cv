import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No numbers have been formed.' },
    { id: 'skip', label: 'Leading zero', description: 'A zero cannot start the number.' },
    { id: 'odd', label: 'Odd end', description: 'The units digit is odd.' },
    { id: 'add', label: 'New number', description: 'A new even number joins the set.' },
    { id: 'repeat', label: 'Repeat', description: 'The number was already counted.' },
    { id: 'done', label: 'Result', description: 'Report the set size.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of digits (3 to 12 entries)',
  url: 'https://leetcode.com/problems/unique-3-digit-even-numbers/',
  complexity: 'O(n^3) time and O(n^3) space in the worst case for n digits. The visualization caps the input at 12 digits.',
  question: "Count the distinct three-digit even numbers that can be formed from the digits of a list.",
  approaches: [
    { name: "Enumerate digit triples", intuition: "Try every ordered choice of three digits and keep the distinct even results.", time: "O(n^3)", space: "O(n^3)" },
  ],
  examples: [
    { label: 'Zero present', input: '[4,1,6,0]' },
    { label: 'Repeats', input: '[5,2,2,8]' },
    { label: 'One even digit', input: '[9,7,8]' },
    { label: 'Minimum length all zeros', input: '[0,0,0]' },
    { label: 'Repeated nines', input: '[9,9,9,9]' },
    { label: 'Mixed digits', input: '[3,1,4,1,5]' },
    { label: 'Largest length alternating', input: '[9,0,9,0,9,0,9,0,9,0,9,0]' },
    { label: 'Long run: 12 digits', input: '[9,8,6,1,6,2,9,8,7,4,0,7]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="digits" length={run.input.length} valueAt={i => run.input[i]} active={step.picked?.length ? step.picked[step.picked.length - 1] : -1}
      roleAt={i => (step.picked?.[0] === i ? 'hundreds' : step.picked?.[1] === i ? 'tens' : step.picked?.[2] === i ? 'units' : '')} />
    <output aria-label="Distinct even numbers">{`distinct even numbers so far: ${step.count}${step.number !== null ? `, current ${step.number}` : ''}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function UniqueThreeDigitEvenNumbers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every choice of three different positions forms one candidate. The hundreds digit cannot be zero, and the units digit decides whether the number is even.</p>
    <p>A set keeps each distinct value once, so repeated digit choices that build the same number are counted only once.</p>
  </>} />
}
