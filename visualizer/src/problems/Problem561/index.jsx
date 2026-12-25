import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/array-partition.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ArrayPartitionScene from './ArrayPartitionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '561',
  parse: parseInput,
  build: nums => assertWorkspaceRun(algorithm, buildTrace(nums)),
  inputLabel: 'JSON array of 2n integers',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n log n) for n numbers, dominated by the sort. Space is O(n) for the sorted copy (O(log n) extra if sorting in place).',
  question: 'Group 2n integers into n pairs so that the sum of the smaller value in each pair is as large as possible.',
  intuition: 'We sort the numbers and repeat over each neighbour pair, adding the smaller value, until no pairs remain.',
  approaches: [
    { name: 'Sort, then take even positions', intuition: 'Adjacent values after sorting make the smallest possible losses, so add the value at every even index.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ArrayPartitionScene run={run} step={step} />

// The reasoning line is the trace's own explanation of the frame (why, then what happened).
const renderReasoning = ({ step }) => <p>{[step.why, step.message].filter(Boolean).join(' ')}</p>

// Edge cases whose example input parses with this folder's parse step; the rest are left out.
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

function ArrayPartitionVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderReasoning={renderReasoning} renderVisual={renderVisual} />
}

export default ArrayPartitionVisualizer;
