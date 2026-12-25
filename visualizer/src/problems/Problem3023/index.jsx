import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import StreamWindowView from './StreamWindowView'
import './StreamWindowView.css'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Set the pattern length and an empty window.' },
    { id: 'read', label: 'Read', description: 'Call next() to take one bit from the stream.' },
    { id: 'slide', label: 'Slide', description: 'Append the bit and keep only the last m bits.' },
    { id: 'check', label: 'Check', description: 'The window is full, so compare it with the pattern.' },
    { id: 'compare', label: 'Agree', description: 'This window bit equals the pattern bit.' },
    { id: 'mismatch', label: 'Mismatch', description: 'This window cannot be the pattern; slide on.' },
    { id: 'found', label: 'Found', description: 'Every bit of the window matched.' },
    { id: 'done', label: 'Result', description: 'Report the start index.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with stream (the bits it yields) and pattern',
  url: 'https://leetcode.com/problems/find-pattern-in-infinite-stream-i/',
  complexity: 'O(n * m) time and O(m) extra space for n bits read and a pattern of m bits. The visualization caps the stream at 60 bits and the pattern at 12 bits.',
  question: "Find the first position where a pattern appears in an infinite stream of bits.",
  approaches: [
    { name: "Sliding window compare", intuition: "Keep the last window of bits and compare it with the pattern at each new bit.", time: "O(n\u00b7m)", space: "O(m)" },
    { name: "KMP over the stream", intuition: "Advance a prefix-function state as each bit arrives.", time: "O(n + m)", space: "O(m)" },
  ],
  examples: [
    { label: 'Pattern inside a longer run', input: '{"stream":"0110101101","pattern":"1011"}' },
    { label: 'Single bit', input: '{"stream":"000001","pattern":"1"}' },
    { label: 'Five bit pattern', input: '{"stream":"1111011","pattern":"11011"}' },
    { label: "Single bit", input: '{"stream":"1","pattern":"1"}' },
    { label: "Pattern repeats", input: '{"stream":"10101010","pattern":"10"}' },
    { label: "Maximum pattern length", input: '{"stream":"000000000000000000000000110100111010111111111111111111111111","pattern":"110100111010"}' },
    { label: "Long run: 60 bits", input: '{"stream":"110101001101011010011110100011100111011011000000110001110011","pattern":"11101"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <StreamWindowView run={run} step={step} />

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function FindPatternInStreamI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The window holds only the most recent m bits, so memory stays at m bits no matter how long the stream runs.</p>
  </>} />
}
