import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No piece has chosen a destination yet.' },
    { id: 'choose', label: 'Choose', description: 'Give this piece a destination that clashes with no earlier piece.' },
    { id: 'reject', label: 'Reject', description: 'This destination would share a square with another piece at some second.' },
    { id: 'count', label: 'Count', description: 'Every piece has a destination, so one combination is valid.' },
    { id: 'done', label: 'Complete', description: 'Report the number of valid combinations.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: {"pieces": ["rook" | "queen" | "bishop", ...], "positions": [[row, column], ...]}',
  url: 'https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/',
  complexity: 'Backtracking over each piece\'s reachable squares with pairwise clash checks. The visualization caps input at 3 pieces.',
  question: "Count the valid combinations of moves of chess pieces on a board, where pieces move one square per second and may not collide.",
  approaches: [
    { name: "Enumerate paths with collision checks", intuition: "For each piece, enumerate its reachable paths, then combine them and reject any combination where two pieces share a square at the same second.", time: "O(8^k * steps)", space: "O(k)" },
  ],
  examples: [
    { label: 'Rook', input: '{"pieces":["rook"],"positions":[[1,1]]}' },
    { label: 'Two pieces', input: '{"pieces":["rook","bishop"],"positions":[[1,1],[8,8]]}' }, { label: "Single queen", input: "{\"pieces\":[\"queen\"],\"positions\":[[8,8]]}" }, { label: "Rooks share a row", input: "{\"pieces\":[\"rook\",\"rook\"],\"positions\":[[4,1],[4,8]]}" }, { label: "Long run: three pieces", input: "{\"pieces\":[\"queen\",\"bishop\",\"rook\"],\"positions\":[[1,1],[8,1],[1,8]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Chosen destinations by piece" length={run.input.pieces.length} valueAt={i => `${run.input.pieces[i]}: ${step.picks[i]}`} active={step.piece ?? -1} />
    <output aria-label="Count">{`Valid combinations so far: ${step.count}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ValidMoveCombinations() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each piece either stays put or moves along its lines, and a combination is valid only if no two pieces share a square at the same second.</p>
    <p>Choices are made piece by piece, and a clash with any earlier choice removes that branch.</p>
  </>} />
}
