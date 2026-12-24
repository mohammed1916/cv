import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with x equal to 0.' },
    { id: 'try', label: 'Try x', description: 'Reverse x and add it to x.' },
    { id: 'done', label: 'Complete', description: 'Report whether a match was found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with num from 0 to 1000, for example {"num":443}',
  url: 'https://leetcode.com/problems/sum-of-number-and-its-reverse/',
  complexity: 'O(num * digits) time for the search. The visualization caps num at 1000.',
  question: "Decide whether a non-negative integer num equals some x plus the reverse of x.",
  approaches: [
    { name: "Try every candidate", intuition: "Test each x from 0 up to num and compare x plus its reverse with num.", time: "O(num * digits)", space: "O(1)" },
  ],
  examples: [
    { label: 'Match', input: '{"num":443}' },
    { label: 'No match', input: '{"num":63}' },
    { label: 'Smallest value', input: '{"num":0}' },
    { label: 'Equal digits', input: '{"num":111}' },
    { label: 'Largest value', input: '{"num":1000}' },
    { label: 'Near upper limit', input: '{"num":956}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Candidates tried" length={step.checked} valueAt={index => index} active={step.x} />
    <output aria-label="Candidate">{`Candidates checked: ${step.checked}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SumAndReverse() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A number x plus its reverse is at most num, so the search only needs candidates from 0 up to num.</p>
    <p>Reversing a number takes its digits from the last one up, the same way as the mirror distance problem.</p>
  </>} />
}
