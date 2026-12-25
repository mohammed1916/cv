import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/game-play-analysis-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GamePlayAnalysisIIScene from './GamePlayAnalysisIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '512',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'activity (JSON array of rows)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.activity) })),
  complexity: 'SQL: one window pass over the rows, O(n log n) with a sort per partition. This emulation groups in O(n) and sorts each group.',
  intuition: 'We repeat one step for each player: sort that player rows by date and keep the device of the first. The loop stops when every player has a kept row.',
  question: 'For each player, report the device used in that player’s earliest activity row. The device must come from the same row as the earliest date.',
  approaches: [
    { name: 'Window function (row number 1 per player)', intuition: 'Number each player’s rows by date and keep the device of the row numbered 1.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function GamePlayAnalysisIIVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"The device must come from the same record as the player’s earliest login date, not an independently chosen minimum device ID."}</p>} renderVisual={({ run, step }) => <GamePlayAnalysisIIScene run={run} step={step} />} />
}

export default GamePlayAnalysisIIVisualizer;
