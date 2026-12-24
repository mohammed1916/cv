import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Check n', description: 'Compare the digit sum of n with the target.' },
    { id: 'try', label: 'Round up', description: 'Round n up to a multiple of the current power of ten and check its digit sum.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest addition.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (1 to 1000) and target (1 to 30)',
  url: 'https://leetcode.com/problems/minimum-addition-to-make-integer-beautiful/',
  complexity: 'O(log n) candidates, each with O(digits) work. The visualization caps n at 1000.',
  question: "Find the smallest non-negative addend that makes the digit sum of n plus addend at most target.",
  approaches: [
    { name: "Round up at digit positions", intuition: "Each candidate rounds n up at one position so the trailing digits become zero; test the candidates in order.", time: "O(log n) candidates", space: "O(digits)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":999,"target":1}' },
    { label: 'Example 2', input: '{"n":1999,"target":1}' },
    { label: 'Smallest values', input: '{"n":1,"target":1}' },
    { label: 'Target equals n', input: '{"n":30,"target":30}' },
    { label: 'Largest n', input: '{"n":1000,"target":30}' },
    { label: 'Long run: large n', input: '{"n":938,"target":23}' },
  ],
}

const renderVisualStep = ({ step }) => <>
  <IndexedSequence label="Digits of the candidate" length={String(step.candidate).length} valueAt={i => String(step.candidate)[i]} active={-1} roleAt={() => ''} />
  <output aria-label="Candidate digit sum">{`Candidate ${step.candidate} has digit sum ${step.sum}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumAdditionBeautiful() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Lowering the digit sum means making trailing digits zero. For each power of ten, the smallest number at or above n that is a multiple of it has the smallest digit sum in its block.</p>
    <p>So checking the rounded-up candidates in order finds the smallest valid number, and the answer is that number minus n.</p>
  </>} />
}
