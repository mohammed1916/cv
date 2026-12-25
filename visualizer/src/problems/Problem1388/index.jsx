import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecurrenceGrid from '../../components/shared/RecurrenceGrid'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Slices (JSON object with slices)',
  url: 'https://leetcode.com/problems/pizza-with-3n-slices/',
  complexity: 'O(n²) time and O(n) space for n = length / 3 chosen slices, using two line passes. The visualization accepts up to 30 slices.',
  question: "Pick n non-adjacent slices from a circular pizza of 3n slices to maximize the total.",
  approaches: [
    { name: "Two linear DP runs", intuition: "Run the same DP on the array without its first and without its last slice.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six slices', input: '{"slices":[5,1,9,2,7,4]}' },
    { label: 'Three', input: '{"slices":[1,2,3]}' },
    { label: 'Nine', input: '{"slices":[9,8,7,6,5,4,3,2,1]}' },
    { label: "Three slices", input: "{\"slices\":[1,2,3]}" },
    { label: "Equal slices", input: "{\"slices\":[4,4,4,4,4,4]}" },
    { label: "Largest pizza, all 1000", input: "{\"slices\":[1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000,1000]}" },
    { label: "Long run: 30 slices", input: "{\"slices\":[774,176,195,47,440,445,624,261,605,321,568,257,498,8,925,455,286,410,819,497,754,749,684,780,961,500,850,313,530,963]}" },
  ],
}

export default function PizzaWith3nSlices() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const pass = step.snapshot.pass
    const dropped = pass === 'Without the last slice' ? run.input.slices.length - 1 : pass === 'Without the first slice' ? 0 : -1
    return <>
      <IndexedSequence label={`Slices (choose ${run.input.slices.length / 3})`} length={run.input.slices.length}
        valueAt={i => run.input.slices[i]} active={step.snapshot.index === null ? -1 : step.snapshot.index + (pass === 'Without the first slice' ? 1 : 0)}
        roleAt={i => (i === dropped ? 'left out' : '')} />
      {step.snapshot.table && <RecurrenceGrid label={`${pass} line DP: best total for j slices chosen`}
        rowLabels={['start', ...(pass === 'Without the last slice' ? run.input.slices.slice(0, -1) : run.input.slices.slice(1)).map((v, i) => `value ${v}`)]}
        columnLabels={Array.from({ length: run.input.slices.length / 3 + 1 }, (_, j) => `j=${j}`)}
        row={step.snapshot.index + 1} column={0}
        valueAt={(r, c) => (step.snapshot.table[r] && step.snapshot.table[r][c] !== undefined && step.snapshot.table[r][c] !== -Infinity ? step.snapshot.table[r][c] : '—')}
        roleAt={(r, c) => (r === step.snapshot.index + 1 ? 'current' : r === step.snapshot.index && c > 0 ? 'source' : '')} />}
      {step.snapshot.row && <p>{pass}: best totals by number chosen: {step.snapshot.row.map(v => (v === -Infinity ? '—' : v)).join(', ')}</p>}
      {step.snapshot.best !== null && <p>Answer: {step.snapshot.best}</p>}
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Because the slices form a circle, one of the first or last slice is skipped in some optimum. Each remaining line is solved with the no-neighbours table.</p>
  </>} />
}
