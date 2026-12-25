import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/array-nesting.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ArrayNestingScene from './ArrayNestingScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '565',
  intuition: "We walk each unvisited cycle, and we repeat until every index has been visited and the longest cycle is known.",
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Permutation of 0 to n-1 (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.array) })),
  complexity: 'Time is O(n): every index is marked once and every pointer is followed once. Space is O(n) for the visited flags.',
  question: 'Given a permutation nums of 0 to n-1, treat each index as a pointer to nums[index]. Find the longest cycle of pointers.',
  approaches: [
    { name: 'Walk each cycle with visited flags', intuition: 'Start a walk at every unvisited index, mark each index as it is reached, and stop when the walk reaches a visited index: that walk was one whole cycle.', time: 'O(n)', space: 'O(n)' },
    { name: 'Walk and count without flags', intuition: 'Follow each cycle from its start and count steps until returning to the start; this costs O(n^2) in the worst case.', time: 'O(n^2)', space: 'O(1)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ArrayNestingScene run={run} step={step} />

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

function ArrayNestingVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderReasoning={renderReasoning} renderVisual={renderVisual} />
}

export default ArrayNestingVisualizer;
