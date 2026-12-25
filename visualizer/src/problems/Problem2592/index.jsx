import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Sort a copy of the values.' },
    { id: 'beat', label: 'Beat', description: 'The candidate beats the smallest unbeaten value.' },
    { id: 'skip', label: 'Skip', description: 'The candidate cannot beat the smallest unbeaten value.' },
    { id: 'done', label: 'Complete', description: 'Report the greatness.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of 1 to 12 integers from 0 to 99 (JSON)',
  url: 'https://leetcode.com/problems/maximize-greatness-of-an-array/',
  complexity: 'O(n log n) for the sort and one linear scan. The visualization caps input at 12 values.',
  question: "Permute an array so that as many positions as possible hold a value strictly greater than the original.",
  approaches: [
    { name: "Sort then greedy two pointers", intuition: "Sort the values and match each small value with the next larger one.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six values with ties', input: '[12,8,20,5,5,30]' },
    { label: 'Include zero and max', input: '[0,99,7]' },
    { label: 'Single value', input: '[7]' },
    { label: 'Repeated values tie', input: '[4,4,4]' },
    { label: 'Largest value alternating with zero', input: '[99,0,99,0,99,0,99,0,99,0,99,0]' },
    { label: 'Long run: 12 values', input: '[27,62,1,20,7,6,41,36,31,22,73,40]' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Sorted values" length={step.base.length} valueAt={i => step.base[i]}
      active={step.index} roleAt={i => (i === step.beaten ? 'smallest unbeaten' : '')} />
    <output aria-label="Greatness so far">{`Beaten so far: ${step.beaten}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximizeGreatness() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>After sorting, only the smallest value that is still unbeaten matters for each candidate.</p>
    <p>A candidate that beats it is matched and the pointer advances; otherwise the candidate is skipped.</p>
  </>} />
}
