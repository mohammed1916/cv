import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/find-min-rotated-sorted-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import FindMinRotatedScene from './FindMinRotatedScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '153',
  parse: parseInput,
  build: nums => assertWorkspaceRun(algorithm, buildTrace(nums)),
  inputLabel: 'Distinct integers as a JSON array, sorted then rotated',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(log n) because each comparison discards half of the window. Space is O(1).',
  question: 'A strictly increasing array of distinct integers has been rotated between 1 and n times. Return its smallest value in O(log n) time.',
  approaches: [
    { name: 'Binary search on the rotation point', intuition: 'Compare the middle with the right end. A larger middle means the drop is to its right; otherwise the middle may be the minimum.', time: 'O(log n)', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <FindMinRotatedScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FindMinRotatedVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Compare the middle value with the right end. If the middle is larger, the dip must lie to its right, so the search moves right; otherwise it stays on the left."}</p></>} />
}
