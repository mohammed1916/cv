import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/lonely-pixel-i.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import LonelyPixelIScene from './LonelyPixelIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '531',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Picture (JSON array of rows, each cell "B" or "W")',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.picture) })),
  complexity: 'Time is O(m x n) for an m by n picture: one pass for the counts and one pass to judge each pixel. Space is O(m + n) for the row and column counts.',
  question: 'Count the black pixels that are the only black pixel in their row and also the only black pixel in their column.',
  approaches: [
    { name: 'Two passes with counts', intuition: 'Count black pixels per row and per column first, then a black pixel is lonely exactly when both of its counts are one.', time: 'O(m x n)', space: 'O(m + n)' },
  ],
};

const renderVisual = ({ run, step }) => <LonelyPixelIScene run={run} step={step} />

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

export default function LonelyPixelIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Each row and column counts its black cells. A pixel is the lonely one only when its row count and its column count both equal one."}</p></>} />
}
