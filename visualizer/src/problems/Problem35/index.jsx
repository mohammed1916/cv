import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/search-insert-position.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SearchInsertPositionScene from './SearchInsertPositionScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '35',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with strictly increasing "nums" and a "target" integer',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, target: example.target }) })),
  complexity: 'Time is O(log n) because the window halves each step. Space is O(1).',
  question: 'Given a sorted list of distinct integers and a target, return the index of the target, or the index where it would be inserted to keep the order.',
  approaches: [
    { name: 'Binary search with a shrinking window', intuition: 'Compare the midpoint with the target and discard the half that cannot hold the answer. When the window closes, lo is the insertion index.', time: 'O(log n)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SearchInsertPositionScene run={run} step={step} />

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

export default function SearchInsertPositionVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each comparison uses the sorted order, so the half that cannot hold the answer is discarded.</p>
  </>}
    />
  )
}
