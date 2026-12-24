import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Zero', description: 'Count the number 0, which is the palindrome "0".' },
    { id: 'length', label: 'Length', description: 'Count the palindromes of this bit length that do not exceed n.' },
    { id: 'done', label: 'Complete', description: 'Report the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer n from 0 to 10^15',
  url: 'https://leetcode.com/problems/count-binary-palindromic-numbers/',
  complexity: 'O(log^2 n) time: each of the O(log n) bit lengths is counted by binary search.',
  question: "Count the binary palindromes from 1 up to n.",
  approaches: [
    { name: "Count by bit length", intuition: "Count palindromes for each bit length with binary search over the lengths.", time: "O(log^2 n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '9' },
    { label: 'Zero', input: '0' },
    { label: 'Smallest n', input: '0' },
    { label: 'One', input: '1' },
    { label: 'Largest n', input: '1000000000000000' },
    { label: 'Long run: n = 731584290123', input: '731584290123' },
  ],
}

const renderVisual = ({ run, step }) => <>
    {(() => { const bits = run.input.toString(2); return <IndexedSequence label="Bits of n (most significant first)" length={bits.length}
      valueAt={i => bits[i]} active={-1} roleAt={i => i < step.length ? 'processed' : 'pending'} /> })()}
    <output aria-label="Bit length">{`Bit length processed: ${step.length} of ${run.input.toString(2).length || 0}`}</output>
    <output aria-label="Count">{`Palindromes of this length: ${step.count}. Running total: ${step.total}`}</output>
  </>

const renderReasoning = () => <>
    <p>A binary palindrome of a given length is fixed by its first half, and the palindromes of one length come out in increasing order.</p>
    <p>So the palindromes that do not exceed n form a prefix of the first halves, and binary search finds where it ends.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CountBinaryPalindromes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
