import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with n as the candidate.' },
    { id: 'step', label: 'Add n', description: 'If the candidate is odd, add n to it.' },
    { id: 'done', label: 'Complete', description: 'Report the even candidate.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n from 1 to 150, for example {"n":5}',
  url: 'https://leetcode.com/problems/smallest-even-multiple/',
  complexity: 'O(1) time. At most one addition is needed.',
  question: "Return the smallest positive number that is a multiple of both 2 and a given n.",
  approaches: [
    { name: "Check parity", intuition: "If n is even the answer is n, otherwise it is 2 times n.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Odd n', input: '{"n":7}' },
    { label: 'Even n', input: '{"n":12}' },
    { label: 'Smallest n', input: '{"n":1}' },
    { label: 'Largest n', input: '{"n":150}' },
    { label: 'Long run: n = 149', input: '{"n":149}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Candidates" length={2} valueAt={index => run.input.n * (index + 1)} active={step.multiple === run.input.n ? 0 : 1} indexOffset={1} />
    <output aria-label="Candidate">{`Candidate: ${step.multiple}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SmallestEvenMultiple() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A multiple of n is even when it is n times an even number. If n is even, n already works. If n is odd, 2n is the smallest even multiple.</p>
  </>} />
}
