import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2158',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Days as a JSON array of [start, end) pairs',
  url: 'https://leetcode.com/problems/amount-of-new-area-painted-each-day/',
  complexity: 'Near O(n alpha) time with union-find skip pointers over the painted cells; O(n) space.',
  question: "Each day paints a range of positions; report how many new positions get painted on each day.",
  approaches: [
    { name: "Next unpainted pointer", intuition: "Keep a pointer from each cell to the next unpainted cell, so each day skips over areas already painted.", time: "O(n log n)", space: "O(max position)" },
  ],
  examples: [
    { label: 'Overlap on day two', input: '[[1,4],[2,6],[0,3]]' },
    { label: 'Disjoint days', input: '[[5,7],[0,2],[9,10]]' },
    { label: 'One day', input: '[[0,1]]' },
    { label: 'Repeat paints nothing new', input: '[[1,4],[1,4]]' },
    { label: 'Whole range in one day', input: '[[0,60]]' },
    { label: 'Nothing new after overlap', input: '[[2,5],[3,4]]' },
    { label: 'Long run: 15 days', input: '[[4,20],[8,10],[26,58],[1,52],[48,51],[17,51],[9,17],[14,28],[19,30],[19,43],[44,57],[32,34],[49,54],[22,58],[47,51]]' },
  ],
}

const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label={`Cells 0 to 60 (painted = P; highlighted = today's range ${step.range ? `[${step.range[0]}, ${step.range[1]})` : ''})`} length={61} valueAt={i => (step.cells[i] ? 'P' : '·')} active={step.current ?? -1} roleAt={i => (step.range && i >= step.range[0] && i < step.range[1] ? 'today' : '')} />
          <RecordStateTable label="New area per day" columns={['day', 'new cells']} rows={step.result.map((count, day) => ({ day, 'new cells': count }))} />
          <p>{run.input.plans.length} days in total.</p>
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

export default function Problem2158Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} Each day paints only the segments that are still unpainted, using a skip pointer, so every segment is counted once.</p>}
    />
  )
}
