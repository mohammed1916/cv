import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import edgeCaseData from './edgeCaseData.json'
import authoredExamples from '../../config/examples/largest-rectangle-in-histogram.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap, VISUAL_LIMIT } from './algorithm';
import LargestRectangleScene from './LargestRectangleScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '84',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Bar heights (JSON array of non-negative integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.heights) })),
  complexity: `Time is O(n): each bar is pushed and popped at most once. Space is O(n) for the stack. The visual shows at most ${VISUAL_LIMIT} bars.`,
  question: 'Given the heights of adjacent bars, each of width 1, find the area of the largest rectangle that fits entirely inside the histogram.',
  approaches: [
    { name: 'Monotonic stack', intuition: 'Keep bars in increasing height on a stack. When a shorter bar arrives, every taller bar on the stack ends there, so measure it with its recorded start. Bars left at the end extend to the right edge.', time: 'O(n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <LargestRectangleScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function LargestRectangleVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default LargestRectangleVisualizer;
