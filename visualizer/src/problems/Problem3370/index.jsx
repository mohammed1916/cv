import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the candidate 1.' },
    { id: 'grow', label: 'Grow', description: 'Append a set bit: candidate times 2 plus 1.' },
    { id: 'done', label: 'Complete', description: 'Report the first candidate at least n.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (1 to 1000), for example {"n":5}',
  url: 'https://leetcode.com/problems/smallest-number-with-all-set-bits/',
  complexity: 'O(log n) time and O(1) extra space.',
  question: "Find the smallest number that is at least n and whose binary form has every bit set.",
  approaches: [
    { name: "Grow by bit length", intuition: "Start from the smallest all-ones value with enough bits to reach n.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Invented twenty', input: '{"n":20}' },
    { label: 'Invented three', input: '{"n":3}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Largest allowed n', input: '{"n":1000}' },
    { label: 'Long run: 999', input: '{"n":999}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <output aria-label="Candidate">{`Candidate ${step.candidate} in binary: ${step.candidate.toString(2)}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SmallestAllSetBits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A number with every bit set has the form 2^k - 1, so the candidates are 1, 3, 7, 15, and so on.</p>
    <p>The first candidate that is at least n is the answer, because no smaller all-ones number reaches n.</p>
  </>} />
}
