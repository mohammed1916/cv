import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/median-of-two-sorted-arrays.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MedianScene from './MedianScene';
import edgeCaseData from './edgeCaseData.json'

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '4',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Line 1: nums1. Line 2: nums2 (comma-separated, sorted; an empty line is an empty array)',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${example.nums1.join(',')}\n${example.nums2.join(',')}`,
  })),
  complexity: 'Time is O(log min(m, n)), one binary search over the shorter array. Space is O(1).',
  question: 'Given two sorted arrays, return the median of the combined values in O(log(m + n)) time.',
  approaches: [
    { name: 'Binary search on the partition', intuition: 'Search for a cut in the shorter array. The matching cut in the other array is fixed by the left-half size, and a cut is correct when each left value is at most each right value.', time: 'O(log min(m, n))', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <MedianScene run={run} step={step} />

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

export default function MedianOfTwoSortedArraysVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
    />
  )
}
