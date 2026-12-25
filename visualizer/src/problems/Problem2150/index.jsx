import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import RecordStateTable from '../../components/shared/RecordStateTable'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2150',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer array as JSON',
  url: 'https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/',
  complexity: 'O(n log n) time with the sorted distinct values; O(n) space for the counts.',
  question: "Find every lonely number, meaning a value that appears once and whose neighbours one less and one more do not appear at all.",
  approaches: [
    { name: "Count occurrences", intuition: "Count each value in a map, then check the value and its two neighbours.", time: "O(n)", space: "O(n)" },
  ],
  // Authored teaching inputs only; none is copied from a problem statement.
  examples: [
    { label: 'Single value', input: '[5]' },
    { label: 'Repeats are never lonely', input: '[4,4]' },
    { label: 'Adjacent pair', input: '[6,7]' },
    { label: 'Gap of two', input: '[2,4]' },
    { label: 'Zero and the top of the range', input: '[0,2,40]' },
    { label: 'Mixed input', input: '[1,1,1,3,39,40]' },
  ],
}

const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="nums (input array)" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => step.lonely.includes(run.input.nums[i]) ? 'lonely' : ''} />
          <RecordStateTable label="Distinct values in order: count and neighbours" columns={['value', 'occurs', 'neighbourBelow', 'neighbourAbove', 'lonely']} rows={step.rows} activeRow={step.rows.length - 1} />
          <p>Lonely so far: {step.lonely.join(', ') || 'none'}</p>
        </>
      )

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

export default function Problem2150Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} A value is lonely when it appears exactly once and neither of its neighbouring values is present in the array.</p>}
    />
  )
}
