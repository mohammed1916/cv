import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import PrefixStateView from './PrefixStateView'
import './PrefixStateView.css'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'table', label: 'Failure table', description: 'Find the longest border of each pattern prefix.' },
    { id: 'start', label: 'Setup', description: 'The table is ready; the matched prefix is empty.' },
    { id: 'read', label: 'Read', description: 'Call next() to take one bit from the stream.' },
    { id: 'fall', label: 'Fall back', description: 'Use the failure table instead of rereading bits.' },
    { id: 'advance', label: 'Extend', description: 'The bit continues the matched prefix.' },
    { id: 'miss', label: 'Miss', description: 'The bit starts no prefix; the state stays at 0.' },
    { id: 'found', label: 'Found', description: 'The matched prefix covers the whole pattern.' },
    { id: 'done', label: 'Result', description: 'Report the start index.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with stream (the bits it yields) and pattern',
  url: 'https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/',
  complexity: 'O(n + m) time and O(m) extra space for n bits read and a pattern of m bits. The visualization caps the stream at 60 bits and the pattern at 12 bits.',
  question: "Find the first position where a pattern appears in an infinite stream, for a large pattern.",
  approaches: [
    { name: "KMP over the stream", intuition: "Track the matched prefix length as each bit arrives, using the prefix function.", time: "O(n + m)", space: "O(m)" },
    { name: "Sliding window compare", intuition: "Compare the last window of bits with the pattern at each bit.", time: "O(n\u00b7m)", space: "O(m)" },
  ],
  examples: [
    { label: 'Longer pattern', input: '{"stream":"101101110010","pattern":"110010"}' },
    { label: 'Long run of zeros', input: '{"stream":"0000000001","pattern":"0001"}' },
    { label: 'Repeated prefix', input: '{"stream":"10101010110","pattern":"101011"}' },
    { label: 'Single bit', input: '{"stream":"1","pattern":"1"}' },
    { label: 'Overlapping matches', input: '{"stream":"00000","pattern":"00"}' },
    { label: 'Longest pattern', input: '{"stream":"000000000000000000000000000000000000000000000000101101101101","pattern":"101101101101"}' },
    { label: 'Long run: 60 bits', input: '{"stream":"010101010101010101010101010101010101010101010101010101011011","pattern":"1011"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <PrefixStateView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindPatternInStreamII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The failure table lets a mismatch jump to the longest prefix that still fits the bits already read, so each bit is read once and the state moves forward at most n times.</p>
  </>} />
}
