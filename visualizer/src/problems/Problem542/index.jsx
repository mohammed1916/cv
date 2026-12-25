import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/01-matrix.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ZeroOneMatrixScene from './ZeroOneMatrixScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '542',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON matrix of 0 and 1 rows',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.mat) })),
  complexity: 'Time is O(m × n): each cell is dequeued once and checks four neighbours. Space is O(m × n) for the distance grid and queue. The visual view is limited to 8 by 8.',
  question: 'Given a grid of 0s and 1s with at least one 0, return a grid of the same size where each cell holds the distance to its nearest 0. Moves are up, down, left or right.',
  approaches: [
    { name: 'Multi-source BFS from every zero', intuition: 'Start one queue with all zero cells at distance 0. Expand in waves, so each cell is first reached through its nearest zero.', time: 'O(m × n)', space: 'O(m × n)' },
    { name: 'Dynamic programming in two passes', intuition: 'Sweep top-left to bottom-right, then bottom-right to top-left, taking the best neighbour plus one.', time: 'O(m × n)', space: 'O(m × n)' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <ZeroOneMatrixScene run={run} step={step} />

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

function ZeroOneMatrix() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderReasoning={renderReasoning} renderVisual={renderVisual} />
}

export default ZeroOneMatrix;
