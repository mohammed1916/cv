import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import MatrixGrid from '../../components/shared/MatrixGrid'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'rook', label: 'Rook', description: 'Check whether the rook captures in one move.' },
    { id: 'bishop', label: 'Bishop', description: 'Check whether the bishop captures in one move.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum number of moves.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a, b (rook), c, d (bishop), e, f (queen), 1-indexed (JSON)',
  url: 'https://leetcode.com/problems/minimum-moves-to-capture-the-queen/',
  complexity: 'O(1) time on an 8 by 8 board.',
  question: "Count the minimum moves for a rook-or-bishop to capture a queen when a blocker may stand in the way.",
  approaches: [
    { name: "Line and block checks", intuition: "Check whether the rook or bishop reaches the queen in one move along an open line, otherwise the answer is two.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Rook captures', input: '{"a":5,"b":3,"c":3,"d":4,"e":5,"f":2}' },
    { label: 'Two moves', input: '{"a":1,"b":1,"c":8,"d":8,"e":2,"f":3}' },
    { label: "Pieces in one corner", input: '{"a":1,"b":1,"c":2,"d":3,"e":1,"f":2}' },
    { label: "Opposite corners", input: '{"a":8,"b":8,"c":1,"d":1,"e":8,"f":1}' },
    { label: "Board edge", input: '{"a":1,"b":8,"c":8,"d":1,"e":4,"f":4}' },
    { label: "Rook and queen on one file", input: '{"a":4,"b":4,"c":4,"d":7,"e":4,"f":1}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => {
    const board = Array.from({ length: 8 }, () => new Array(8).fill('·'))
    board[run.rook[0] - 1][run.rook[1] - 1] = 'R'
    board[run.bishop[0] - 1][run.bishop[1] - 1] = 'B'
    board[run.queen[0] - 1][run.queen[1] - 1] = 'Q'
    return <>
      <MatrixGrid label="Board (row = a, column = b; R rook, B bishop, Q queen)" matrix={board} showFlatIndices={false} />
      <output aria-label="Check">{step.message}</output>
    </>
  }

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function CaptureTheQueen() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A rook captures along its row or column and a bishop along its diagonal, provided no other piece stands between them.</p>
    <p>If neither piece lines up with the queen unblocked, one quiet move repositions a piece so that it does, which gives two.</p>
  </>} />
}
