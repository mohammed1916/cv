import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Binary', description: 'Write n in binary without leading zeros.' },
    { id: 'match', label: 'Agree', description: 'This mirrored pair already matches.' },
    { id: 'mismatch', label: 'Mismatch', description: 'Both bits in this mirrored pair must flip.' },
    { id: 'done', label: 'Result', description: 'Report the total flips.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Positive whole number n (1 to 1023 for this visualization)',
  url: 'https://leetcode.com/problems/minimum-number-of-flips-to-reverse-binary-string/',
  complexity: 'O(log n) time and O(log n) space for the binary string.',
  question: "Find the fewest bit flips that reverse a binary string of a given number.",
  approaches: [
    { name: "Compare mirror pairs", intuition: "Each mismatched mirror pair needs both of its bits flipped; matching pairs cost nothing.", time: "O(log n)", space: "O(log n)" },
  ],
  examples: [
    { label: 'Palindrome', input: '6' },
    { label: 'Alternating', input: '13' },
    { label: "Smallest n", input: "1" },
    { label: "Power of two", input: "512" },
    { label: "Largest n", input: "1023" },
    { label: "Long run: n = LCG value", input: "1023" },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="binary" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.i}
      roleAt={i => (i === step.i ? 'l' : i === step.j ? 'r' : '')} />
    <output aria-label="Flip count">{`flips so far: ${step.flips}`}</output>
  </>

const renderReasoning = () => <>
    <p>After the reversal, position i must hold the bit that now sits at its mirror. A bit that already agrees with its mirror costs nothing.</p>
    <p>When a mirrored pair disagrees, both of its bits must change, so each such pair adds two flips. The middle bit of an odd-length string always matches itself.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumNumberOfFlipsToReverseBinaryString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
