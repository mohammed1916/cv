import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/search-in-rotated-sorted-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SearchInRotatedSortedArrayScene from './SearchInRotatedSortedArrayScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '33',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input as JSON: {"nums": [...], "target": n}',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: example.target }),
  })),
  complexity: 'Time is O(log n): every step discards half of the window. Space is O(1).',
  question: 'A distinct ascending array has been rotated at an unknown pivot. Return the index of the target, or -1 when it is absent, in logarithmic time.',
  approaches: [
    { name: 'Linear scan', intuition: 'Compare every value with the target. Simple, but it ignores the sorted structure.', time: 'O(n)', space: 'O(1)' },
    { name: 'Binary search with the sorted half', intuition: 'At each middle index one half is sorted. If the target lies in that sorted range, keep that half; otherwise keep the other.', time: 'O(log n)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <SearchInRotatedSortedArrayScene run={run} step={step} />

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

export default function SearchInRotatedSortedArrayVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Binary search with extra checks: determine which half is sorted, then decide which side the target is in.</p>
    </>}
    />
  )
}
