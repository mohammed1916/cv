import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/game-play-analysis-i.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GamePlayAnalysisIScene from './GamePlayAnalysisIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '511',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'activity (JSON array of rows)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.activity) })),
  complexity: 'SQL: one window pass over the rows, O(n log n) with a sort per partition. This emulation groups in O(n) and sorts each group.',
  intuition: 'We repeat one step for each player: sort that player rows by date and keep the first. The loop stops when every player has a kept row.',
  question: 'For each player, report the date of the earliest activity row. Return one row per player.',
  approaches: [
    { name: 'Window function (row number 1 per player)', intuition: 'Number each player’s rows by date and keep the row numbered 1.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function GamePlayAnalysisIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"Choose the earliest event date independently for each player, regardless of device or number of later sessions."}</p>} renderVisual={({ run, step }) => <GamePlayAnalysisIScene run={run} step={step} />} />
}

export default GamePlayAnalysisIVisualizer;
