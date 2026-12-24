import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Explain the swap rule.' },
    { id: 'collect', label: 'Position', description: 'Show the letters at each position.' },
    { id: 'compare', label: 'Compare', description: 'Compare sorted parity classes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "s1" and "s2" (lowercase, equal length), JSON',
  url: 'https://leetcode.com/problems/check-if-strings-can-be-made-equal-with-operations-ii/',
  complexity: 'O(n log n) time for sorting each parity class. The visualization caps strings at 12 letters.',
  question: "Decide whether two strings of any even length can be made equal by repeatedly swapping letters whose positions differ by an even number.",
  approaches: [
    { name: "Sort letters by position parity", intuition: "Even and odd positions never mix, so compare the sorted letters within each parity class.", time: "O(n log n)", space: "O(n)" },
    { name: "Count letters per parity", intuition: "Use letter counts per parity class instead of sorting.", time: "O(n)", space: "O(1) for 26 letters" },
  ],
  examples: [
    { label: 'Six letters, repeated pattern', input: '{"s1":"cabbad","s2":"bcdaba"}' },
    { label: 'Two letters swapped', input: '{"s1":"ab","s2":"ba"}' },
    { label: "Single letter", input: "{\"s1\":\"a\",\"s2\":\"a\"}" },
    { label: "Repeated letters", input: "{\"s1\":\"aaaa\",\"s2\":\"aaaa\"}" },
    { label: "Twelve letters reversed", input: "{\"s1\":\"abcdefghijkl\",\"s2\":\"lkjihgfedcba\"}" },
    { label: "Long run: 12 seeded letters", input: "{\"s1\":\"hurwlkjsjwly\",\"s2\":\"ijqzkryhmtmr\"}" },
  ],
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label='Letters of s1' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function CheckIfStringsCanBeMadeEqualWithOperationsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Each swap exchanges two letters of the same parity, so the multiset of letters at even positions and at odd positions never changes.</p>
    <p>When both parity classes match as multisets, the swaps can arrange the letters in the target order.</p>
  </>} />
}
