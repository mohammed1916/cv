import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/three-sum-closest.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ThreeSumClosestScene from './ThreeSumClosestScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '16',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums and target',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: example.target }),
  })),
  complexity: 'Time is O(n²) after an O(n log n) sort: each of the n first values scans the rest with two pointers. Space is O(n) for the sorted copy.',
  question: 'Choose three values from the array so that their sum is as close as possible to the target, and return that sum.',
  approaches: [
    { name: 'Sort and two pointers', intuition: 'Sort the values, fix one value, and move two pointers inward. A sum below the target needs a larger left value; a sum at or above it needs a smaller right value.', time: 'O(n²)', space: 'O(n)' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ThreeSumClosestScene run={run} step={step} />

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

export default function ThreeSumClosestVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
