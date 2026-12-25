import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/lonely-pixel-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import LonelyPixelIIScene from './LonelyPixelIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '533',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input (JSON object with picture and N)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ picture: example.picture, N: example.N }) })),
  complexity: 'Time is O(m x n x m) in this direct form: each black pixel scans its column and compares rows. Space is O(m + n) for the counts plus the row texts.',
  question: 'Count black pixels that have exactly N black pixels in their row and column, where every row sharing the pixel\'s column is identical to the pixel\'s row.',
  approaches: [
    { name: 'Counts, then identical-row check', intuition: 'Count rows and columns first. For each black pixel whose counts equal N, compare every black row in its column with its own row as text.', time: 'O(m x n x m)', space: 'O(m + n)' },
  ],
};

const renderVisual = ({ run, step }) => <LonelyPixelIIScene run={run} step={step} />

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

export default function LonelyPixelIIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Count the black cells in each row and column, then inspect only the pixels in rows and columns whose counts equal N."}</p></>} />
}
