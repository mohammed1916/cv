import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'encode', label: 'Encode', description: 'Write the next letter as its 8-bit ASCII code.' },
    { id: 'done', label: 'Complete', description: 'Compare the bit string with its reverse.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String (JSON object with s)',
  url: 'https://leetcode.com/problems/check-ascii-palindromic/',
  complexity: 'O(n) time and O(n) space for n letters. The visualization caps s at 16 letters.',
  question: "Write each letter as its 8-bit ASCII code, join the bits, and check whether the bit string reads the same backwards.",
  approaches: [
    { name: "Bit string palindrome check", intuition: "Build the bit string and compare it with its reverse.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'True', input: '{"s":"ff"}' },
    { label: 'False', input: '{"s":"leet"}' },
    { label: "One letter", input: "{\"s\":\"a\"}" },
    { label: "Two equal letters", input: "{\"s\":\"aa\"}" },
    { label: "Every letter doubled", input: "{\"s\":\"aabbccddeeffgghh\"}" },
    { label: "Long run: 16 letters", input: "{\"s\":\"acbadbbdcbdbbcba\"}" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index} />
    <output aria-label="Bits">{step.bits || '(no bits yet)'}</output>
  </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CheckAsciiPalindromic() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Every letter becomes exactly eight bits, so the joined string is just the bits in order.</p>
    <p>The check is the same as comparing the bit string with its reverse.</p>
  </>} />
}
