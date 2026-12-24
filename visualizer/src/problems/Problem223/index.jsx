import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/rectangle-area.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RectangleAreaScene from './RectangleAreaScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const ORDER = ['ax1', 'ay1', 'ax2', 'ay2', 'bx1', 'by1', 'bx2', 'by2'];

const definition = {
  ...algorithm,
  number: '223',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'ax1 ay1 ax2 ay2 bx1 by1 bx2 by2',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: ORDER.map(field => example.vals[field]).join(' '),
  })),
  complexity: 'Time is O(1): a fixed set of arithmetic steps. Space is O(1).',
  intuition: 'Add the two areas, then subtract the overlap once so the shared part is not counted twice.',
  question: 'Given two axis-aligned rectangles by their corners, return the total area that they cover together.',
  approaches: [
    { name: 'Inclusion-exclusion', intuition: 'Add the two areas, then subtract the overlap once. The overlap width and height are clamped at 0.', time: 'O(1)', space: 'O(1)' },
  ],
};

const renderVisual = ({ run, step }) => <RectangleAreaScene run={run} step={step} />

// Edge cases whose example input builds a valid trace with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { assertWorkspaceRun(algorithm, buildTrace(parseInput(item.inputExample))); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function RectangleAreaVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default RectangleAreaVisualizer;

