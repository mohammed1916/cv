import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2121',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer array as JSON (e.g. [2,5,2,4,5])',
  url: 'https://leetcode.com/problems/intervals-between-identical-elements/',
  complexity: 'O(n) time after grouping (hash map), O(n) space.',
  question: "For each position in an array, sum the distances to every other position that holds the same value.",
  approaches: [
    { name: "Prefix sums per value", intuition: "Group the positions of each value and use running prefix sums so each position's distance total is computed from its neighbours in the group.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two repeated values', input: '[2,5,2,4,5]' },
    { label: 'All different', input: '[1,2,3]' },
    { label: 'One value repeated', input: '[7,7,7,7]' }, { label: "Single value", input: "[1]" }, { label: "All equal", input: "[4,4,4]" }, { label: "Largest values", input: "[20,1,20,1,20,1,20,1,20,1,20,1,20,1,20,1,20,1,20,1,20,1,20,1,20,1,20,1,20,1]" }, { label: "Long run: 30 values", input: "[11,1,8,20,18,2,19,3,20,16,12,5,14,2,14,12,19,18,6,18,12,5,7,9,17,20,10,16,4,6]" },
  ],
}


// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label="Array (same-value positions marked)" length={run.input.arr.length} valueAt={i => run.input.arr[i]} active={step.current ?? -1} roleAt={i => step.marks[i] ?? ''} />
          <IndexedSequence label="Interval sums so far" length={run.input.arr.length} valueAt={i => step.result[i] ?? '·'} active={step.current ?? -1} roleAt={() => ''} />
          <RecordStateTable label="Groups by value" columns={['value', 'positions']} rows={step.groups.map(g => ({ value: g.value, positions: g.positions.join(', ') }))} />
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

export default function Problem2121Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} {"Group the positions of each value and use running prefix sums so each position's distance total is computed from its neighbours in the group."}</p>}
    />
  );
}
