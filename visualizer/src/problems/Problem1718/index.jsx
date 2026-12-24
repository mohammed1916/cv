import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'All slots are empty.' },
    { id: 'place', label: 'Place', description: 'Put the largest value that fits into its slots.' },
    { id: 'undo', label: 'Undo', description: 'Clear the placement because no completion exists.' },
    { id: 'done', label: 'Complete', description: 'Report the lexicographically largest sequence.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with integer n (JSON)',
  url: 'https://leetcode.com/problems/construct-the-lexicographically-largest-valid-sequence/',
  complexity: 'Backtracking with pruning. The visualization caps n at 10.',
  question: "Build the lexicographically largest sequence where 1 appears once, each value from 2 to n appears twice, and the two copies of i are i apart.",
  approaches: [
    { name: "Backtracking with pruning", intuition: "Place the largest values first, backtracking when a position cannot be filled.", time: "exponential, pruned", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":3}' },
    { label: 'Example 2', input: '{"n":4}' },
  { label: 'Smallest n', input: '{"n":1}' },
  { label: 'Two items', input: '{"n":2}' },
  { label: 'Long run: n = 10', input: '{"n":10}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Sequence slots" length={2 * run.input.n - 1} active={step.index < 2 * run.input.n - 1 ? step.index : -1}
      valueAt={index => (step.seq[index] === 0 ? '·' : step.seq[index])}
      roleAt={index => (step.seq[index] !== 0 ? 'filled' : '')} />
    <output aria-label="Placement">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LargestSequence() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Trying larger values first makes the sequence lexicographically largest, so the first complete arrangement found is the answer.</p>
    <p>A value k occupies two slots k apart (and 1 occupies one slot), so placements are checked for room before they are made.</p>
  </>} />
}
