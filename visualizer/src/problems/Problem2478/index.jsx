import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Empty prefix', description: 'Zero digits split into zero parts in one way.' },
    { id: 'skip', label: 'Prime end', description: 'A part cannot end on a prime digit.' },
    { id: 'cell', label: 'Fill cell', description: 'Sum the ways that end just before a valid part starting on a prime digit.' },
    { id: 'done', label: 'Complete', description: 'Report the ways for k parts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (digits 1 to 9), k and min_length (JSON)',
  url: 'https://leetcode.com/problems/number-of-beautiful-partitions/',
  complexity: 'O(n^2 * k) time and O(n * k) space. The visualization caps n at 12, k at 6 and min_length at 6.',
  question: "Split a digit string into k pieces, each long enough, starting with a prime digit and ending with a non-prime digit.",
  approaches: [
    { name: "Prefix dynamic programming", intuition: "Let each cell count the ways to finish k pieces with the last cut at a valid end position.", time: "O(n^2 * k)", space: "O(n * k)" },
  ],
  examples: [
    { label: 'Own: six digits', input: '{"s":"784963","k":2,"min_length":3}' },
    { label: 'Example 2', input: '{"s":"2468","k":1,"min_length":4}' },
    { label: 'One digit', input: '{"s":"2","k":1,"min_length":1}' },
    { label: 'Equal digits, no prime start', input: '{"s":"1111","k":2,"min_length":1}' },
    { label: 'Largest k and length', input: '{"s":"123456789123","k":6,"min_length":1}' },
    { label: 'Long run: 12 digits', input: '{"s":"379623622498","k":3,"min_length":2}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
  <DPTable title={`Ways by end position (rows) and parts (columns), s = ${run.input.s}`} values={step.table}
    activeCell={step.parts > 0 ? { row: step.end, column: step.parts } : null} />
  <output aria-label="Result">{step.total === null ? `Ending at digit ${step.end} of ${run.input.s.length}` : `Answer: ${step.total}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberOfBeautifulPartitions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A valid part opens with a prime digit and closes with a non-prime digit, so a cut is legal only after a non-prime digit.</p>
    <p>Each cell adds up the ways to finish the earlier prefix with one fewer part, using only starts that leave the part long enough.</p>
  </>} />
}
