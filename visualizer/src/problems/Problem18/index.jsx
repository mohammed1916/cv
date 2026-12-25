import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/four-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FourSumScene from './FourSumScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '18',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON object with nums and target',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: JSON.stringify({ nums: example.nums, target: example.target }),
  })),
  complexity: 'Time is O(n³) after an O(n log n) sort: two fixed positions and a pair search. Space is O(n) for the sorted copy, plus the output.',
  question: 'Find every distinct set of four values from the array whose sum equals the target. Quadruplets are compared by their values, so repeated values must not produce repeated quadruplets.',
  approaches: [
    { name: 'Sort, two fixed values, and two pointers', intuition: 'Sort the values, fix the first two, and close the remaining pair with pointers that move toward each other. Skip repeated values at each fixed position.', time: 'O(n³)', space: 'O(n)' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <FourSumScene run={run} step={step} />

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

export default function FourSumVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
