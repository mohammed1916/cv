import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import RecurrenceGrid from '../../components/shared/RecurrenceGrid'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { code, python, parseInput, buildTrace } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Base case', description: 'With every pawn captured, no moves remain.' },
    { id: 'fill', label: 'Fill masks', description: 'Solve captured sets from full down to empty.' },
    { id: 'done', label: 'Result', description: 'Read the value for the start state.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'kx, ky, and positions (JSON object)',
  url: 'https://leetcode.com/problems/maximum-number-of-moves-to-kill-all-pawns/',
  complexity: 'O(2^n * n^2) time and O(2^n * n) space for n pawns, plus n+1 breadth-first searches on the 50 x 50 board. The visualization caps positions at 6 pawns.',
  question: "Pawns sit on a board; a knight captures pawns in turn, one pawn each time, and the goal is the fewest moves to capture them all.",
  approaches: [
    { name: "Bitmask minimax over captured pawns", intuition: "Precompute knight distances, then choose the next pawn for each set of captured pawns with a memoised search over bitmasks.", time: "O(2^n * n^2)", space: "O(2^n * n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"kx": 2, "ky": 1, "positions": [[0, 0]]}' },
    { label: 'Example 2', input: '{"kx": 0, "ky": 0, "positions": [[2, 1], [1, 2], [3, 3]]}' },
    { label: 'Example 3', input: '{"kx": 3, "ky": 3, "positions": [[1, 4], [5, 2]]}' },
    { label: 'One pawn, corner knight', input: '{"kx":0,"ky":0,"positions":[[1,2]]}' },
    { label: 'Equal distances tie', input: '{"kx":0,"ky":0,"positions":[[2,1],[1,2]]}' },
    { label: 'Board edge positions', input: '{"kx":49,"ky":49,"positions":[[0,0],[48,47],[47,48],[0,49],[49,0],[24,24]]}' },
    { label: 'Long run: six generated pawns', input: '{"kx":4,"ky":35,"positions":[[46,33],[26,7],[24,43],[32,15],[14,23],[10,19]]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => {
  const rowLabels = Array.from({ length: 1 << step.n }, (_, m) => m.toString(2).padStart(step.n, '0'));
  const columnLabels = Array.from({ length: step.n + 1 }, (_, i) => (i === 0 ? 'knight' : `pawn ${i - 1}`));
  return (
    <>
      <RecurrenceGrid label="Best remaining total by captured mask (rows) and last point (columns)"
        rowLabels={rowLabels} columnLabels={columnLabels}
        row={step.mask} column={step.last < 0 ? 0 : step.last}
        valueAt={(r, c) => step.best[r]?.[c] ?? ''}
        roleAt={(r, c) => (r === step.mask && c === step.last ? 'current' : '')} />
      <output aria-label="Maximum moves">{step.phase === 'done' ? `Answer: ${step.answer}` : `Mask ${step.mask}`}</output>
    </>
  );
};

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true; } catch { return false; }
});
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === "requirements"),
  strategy: usableCases.filter(item => item.origin === "strategy"),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined;

export default function KillPawnsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      template={template}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  )
}
