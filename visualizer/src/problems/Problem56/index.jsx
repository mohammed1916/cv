import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/merge-intervals.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MergeIntervalsScene from './MergeIntervalsScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '56',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'intervals (JSON array of [start, end] pairs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.intervals) })),
  complexity: 'Time is O(n log n) for the sort, then O(n) for the merge pass. Space is O(n) for the output (plus the sort\'s own working space).',
  question: 'Given a list of [start, end] intervals, combine every group that overlaps or touches into one interval, and return the non-overlapping result.',
  approaches: [
    { name: 'Sort by start, then sweep', intuition: 'After sorting by start, an interval can only overlap the most recent merged block, so one pass with a single running end is enough.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <MergeIntervalsScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MergeIntervalsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Sort intervals by start and extend the current merged end while the next interval overlaps it.</p>
    </>}
    />
  )
}
