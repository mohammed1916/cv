import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Binary form', description: 'Write the number in binary, most significant bit first.' },
    { id: 'pair', label: 'Compare neighbours', description: 'Each adjacent pair of bits must differ.' },
    { id: 'fail', label: 'Repeated bit', description: 'Two equal neighbours break the alternation.' },
    { id: 'done', label: 'Answer', description: 'True when every neighbouring pair differs.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Positive integer (JSON)',
  url: 'https://leetcode.com/problems/binary-number-with-alternating-bits/',
  complexity: 'O(b) time for b bits and O(b) space for the binary string.',
  question: "Check whether a number's binary digits alternate between zero and one.",
  intuition: "We compare each binary digit with the one before it, and repeat until a pair matches or the digits run out.",
  approaches: [
    { name: "Shift and XOR", intuition: "Shifting the number and XORing with itself leaves all ones exactly when the bits alternate.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Alternating', input: '21' },
    { label: 'Repeated pair', input: '11' },
    { label: 'Single bit', input: '1' },
    { label: 'Largest 32-bit value', input: '2147483647' },
    { label: 'Single high bit', input: '1073741824' },
    { label: 'Alternating high bits', input: '1431655765' },
    { label: 'Power of two plus one', input: '1025' },
  ],
}

export default function AlternatingBits() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <IndexedSequence label={`Bits of ${step.bits} (most significant first)`} length={step.bits.length} active={step.i ?? -1}
      valueAt={i => step.bits[i]}
      roleAt={i => (step.i !== null && i === step.i ? 'r' : step.i !== null && i === step.i - 1 ? 'l' : '')} />
    <output aria-label="Result">{step.result === null ? 'Checking' : step.result ? 'Alternating' : 'Not alternating'}</output>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p><strong>Why neighbours:</strong> an alternating number is one where each bit differs from the one beside it, so one adjacent comparison per bit is enough.</p>
  </>} />
}
