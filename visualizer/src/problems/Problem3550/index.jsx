import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'check', label: 'Check index', description: 'Compare the digit sum at this index with the index.' },
    { id: 'done', label: 'Return', description: 'Return the first matching index, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON array of 1 to 12 integers from 0 to 1000)',
  url: 'https://leetcode.com/problems/smallest-index-with-digit-sum-equal-to-index/',
  complexity: 'O(n * d) time, where d is the number of digits per value. O(1) extra space.',
  question: "Find the smallest index whose digit sum equals that index.",
  approaches: [
    { name: "Scan indices", intuition: "Check each index's digit sum in order and return the first match.", time: "O(n d)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five values with a zero', input: '[9,0,14,6,6]' },
    { label: 'Example 2', input: '[1,10,11,12]' },
    { label: 'One value', input: '[0]' },
    { label: 'Equal values', input: '[5,5,5]' },
    { label: 'Largest values', input: '[1000,0,1000,0,1000,0,1000,0,1000,0,1000,0]' },
    { label: 'Long run: 12 values', input: '[860,819,580,549,695,895,622,498,569,18,770,631]' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Values (index in brackets)" length={run.input.length} valueAt={i => run.input[i]}
    active={step.index} roleAt={i => (step.phase === 'done' && i === step.index ? 'match' : '')} />
  <output aria-label="Digit sum state">{`${step.message}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function DigitSumIndex() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>The digit sum of each value is compared with its own index, and the scan stops at the first match.</p>
    <p>Because the scan goes in index order, the first match is automatically the smallest index.</p>
  </>} />
}
