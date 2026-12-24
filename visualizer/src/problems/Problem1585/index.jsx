import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Positions', description: 'Record the positions of each digit in s.' },
    { id: 'match', label: 'Match', description: 'Match the next digit of t to its earliest unused position in s.' },
    { id: 'blocked', label: 'Blocked', description: 'A smaller digit sits before that position, so sorting cannot reach it.' },
    { id: 'missing', label: 'Missing', description: 'No unused copy of the needed digit remains in s.' },
    { id: 'done', label: 'Complete', description: 'Report whether s can become t.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Digit strings (JSON object with s and t of equal length)',
  url: 'https://leetcode.com/problems/check-if-string-is-transformable-with-substring-sort-operations/',
  complexity: 'O(n * 10) time with one queue of positions per digit. The visualization caps the strings at 8 digits.',
  question: "Decide whether one digit string can be sorted into another by swapping neighbouring digits when they are in order.",
  approaches: [
    { name: "Earliest unused position per digit", intuition: "Queue the positions of each digit; a smaller digit before the chosen one blocks the move.", time: "O(n * 10)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four digits, swap needed', input: '{"s":"7128","t":"8217"}' },
    { label: 'Blocked', input: '{"s":"12345","t":"12435"}' },
    { label: "Single digit, equal", input: "{\"s\":\"5\",\"t\":\"5\"}" },
    { label: "Already equal", input: "{\"s\":\"2024\",\"t\":\"2024\"}" },
    { label: "Two digits swapped", input: "{\"s\":\"21\",\"t\":\"12\"}" },
    { label: "Eight digits, full range", input: "{\"s\":\"98765432\",\"t\":\"23456789\"}" },
    { label: "Long run: 8 digits", input: "{\"s\":\"10060380\",\"t\":\"92304144\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s (digits)" length={run.s.length} active={step.active}
      valueAt={index => run.s[index]}
      roleAt={index => (step.consumed.includes(index) ? 'used' : '')} />
    <output aria-label="Target progress">{`t position ${Math.min(step.index + 1, run.t.length)} of ${run.t.length}: ${run.t}`}</output>
    <output aria-label="Status">{step.message}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TransformableString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Sorting a substring only moves smaller digits to the left. Each digit of t must therefore come from the earliest unused copy of that digit in s.</p>
    <p>That copy can be used only if no smaller digit still unused sits before it, because such a digit can never move past it.</p>
  </>} />
}
