import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/find-minimum-in-rotated-sorted-array-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import FindMinimumInRotatedSortedArrayIIScene from './FindMinimumInRotatedSortedArrayIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '154',
  parse: parseInput,
  build: nums => assertWorkspaceRun(algorithm, buildTrace(nums)),
  inputLabel: 'Integers as a JSON array, sorted then rotated (duplicates allowed)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(log n) when values are distinct, but O(n) in the worst case because equal ends can force one-at-a-time shrinking. Space is O(1).',
  question: 'A non-decreasing array has been rotated between 1 and n times and may contain duplicates. Return its smallest value.',
  approaches: [
    { name: 'Binary search with a duplicate fallback', intuition: 'When the middle equals the right end, the break could be on either side, so drop one right value and continue.', time: 'O(n) worst case', space: 'O(1)' },
  ],
}

const renderVisual = ({ run, step }) => <FindMinimumInRotatedSortedArrayIIScene run={run} step={step} />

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

export default function FindMinimumInRotatedSortedArrayIIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Equal ends cannot tell the halves apart, so the right pointer shrinks by one before the comparison decides which side to keep."}</p></>} />
}
