import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'The empty prefix needs zero pieces.' },
    { id: 'skip', label: 'Leading zero', description: 'A piece cannot start with 0.' },
    { id: 'big', label: 'Too large', description: 'A piece whose value exceeds k is not allowed.' },
    { id: 'piece', label: 'Valid piece', description: 'A piece at most k extends the best count from its start.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest pieces, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (digits) and k (JSON)',
  url: 'https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/',
  complexity: 'O(n^2) substring checks, each in O(n) time. The visualization caps s at 12 digits and k at 1000.',
  question: "Split a digit string into the fewest pieces with no leading zeros, where each piece's value is at most k.",
  approaches: [
    { name: "Dynamic programming over substrings", intuition: "Let each prefix's best split depend on the valid last pieces that end there.", time: "O(n^2) checks", space: "O(n)" },
  ],
  examples: [
    { label: 'Digits with a zero', input: '{"s":"8054","k":17}' },
    { label: 'Repeated digits, larger k', input: '{"s":"11223","k":44}' },
    { label: 'Single digit', input: '{"s":"7","k":7}' },
    { label: 'Equal digits', input: '{"s":"5555","k":5}' },
    { label: 'Twelve nines, largest k', input: '{"s":"999999999999","k":1000}' },
    { label: 'Long run: 12 digits', input: '{"s":"258845663963","k":500}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Digits of s (the current piece is marked)" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.end - 1}
      roleAt={i => {
        if (step.start < 0) return ''
        if (i === step.start) return 'l'
        if (i === step.end - 1) return 'r'
        return i > step.start && i < step.end - 1 ? 'inside piece' : ''
      }} />
    <IndexedSequence label="Fewest pieces for each prefix (- = unset)" length={step.dp.length} valueAt={i => (step.dp[i] === null || step.dp[i] === Infinity ? '-' : step.dp[i])} active={step.end}
      roleAt={i => (step.start >= 0 && i === step.start ? 'from' : '')} />
    <output aria-label="Piece">{step.start >= 0 ? `Piece ${run.input.s.slice(step.start, step.end)} covers digits ${step.start} to ${step.end - 1}` : `String ${run.input.s}, k = ${run.input.k}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PartitionIntoValuesAtMostK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A piece is valid when its first digit is not 0 and its value is at most k. Each prefix is split by choosing its last piece.</p>
    <p>The fewest pieces for a prefix is one more than the fewest for the prefix before that last piece. The l and r markers bound the piece being tested.</p>
  </>} />
}
