import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PrefixLookupView from './PrefixLookupView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1292',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Matrix and threshold (JSON)',
  url: 'https://leetcode.com/problems/maximum-side-length-of-a-square-with-sum-less-than-or-equal-to-threshold/',
  complexity: 'O(m * n) time after O(m * n) prefix sums: each cell only tries to grow the best side by one step at a time.',
  question: "Find the largest square of an all-value matrix whose sum stays within a threshold.",
  approaches: [
    { name: "Prefix sums and side search", intuition: "Use prefix sums to test square sums in constant time while growing the side.", time: "O(m x n)", space: "O(m x n)" },
  ],
  examples: [
    { label: 'Block of twos', input: '{"mat":[[2,2,1],[2,2,1],[1,1,1]],"threshold":8}' },
    { label: 'Nothing fits', input: '{"mat":[[2,2],[2,2]],"threshold":1}' },
    { label: 'Zeros', input: '{"mat":[[0,0,0],[0,0,0]],"threshold":0}' },
    { label: 'Single cell', input: '{"mat":[[5]],"threshold":5}' },
    { label: 'Exact threshold', input: '{"mat":[[1,1],[1,1]],"threshold":4}' },
    { label: 'Largest matrix', input: '{"mat":[[3,7,12,0,5,9,18,2],[6,11,4,15,1,8,13,10],[2,19,7,3,16,5,0,9],[14,1,8,6,11,20,4,7],[9,5,17,2,10,3,12,16],[4,18,6,13,0,15,8,1],[11,3,10,19,7,2,14,5],[8,12,9,4,17,6,3,13]],"threshold":120}' },
    { label: 'Long run: 8 by 8, threshold 60', input: '{"mat":[[1,4,2,6,3,5,0,7],[8,2,9,1,4,0,6,3],[5,7,3,8,2,9,1,4],[0,6,4,2,7,3,8,5],[9,1,5,6,0,4,2,7],[3,8,0,7,5,1,9,2],[6,2,7,4,8,0,3,9],[4,9,1,5,2,6,7,0]],"threshold":60}' },
  ],
}

export default function SquareThreshold() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const { cell, side, sum, fits, best, threshold, prefix } = step.snapshot
    return <>
      <PrefixLookupView prefix={prefix} cell={cell} side={side} />
      <table aria-label="Matrix values" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
        <tbody>{run.input.mat.map((row, i) => <tr key={i}>{row.map((v, j) => {
          const inSquare = cell && side && i <= cell[0] && i > cell[0] - side && j <= cell[1] && j > cell[1] - side
          const isCell = cell && cell[0] === i && cell[1] === j
          return <td key={j} style={{
            width: 36, height: 36, textAlign: 'center', border: `${isCell ? 2 : 1}px solid ${isCell ? 'var(--text)' : 'var(--border)'}`,
            background: inSquare ? (fits ? 'color-mix(in srgb, var(--success) 30%, var(--surface))' : 'color-mix(in srgb, var(--error) 30%, var(--surface))') : 'transparent', color: 'var(--text)',
          }}>{v}</td>
        })}</tr>)}</tbody>
      </table>
      <p>{cell === null ? `Best side so far: ${best}. Threshold ${threshold}.` : `Cell (${cell[0]}, ${cell[1]}): ${side === null ? 'choosing the next cell' : `side ${side} sums to ${sum} ${fits ? '(fits)' : '(too large)'}`}. Best: ${best}.`}</p>
    </>
  }} renderReasoning={() => <>
    <p><strong>Prefix sums:</strong> any square is four table lookups, so testing a size costs constant time.</p>
    <p><strong>Monotone growth:</strong> with non-negative values, if a square fits at one size, smaller squares at the same corner fit too; so the best side only needs to grow by one step at a time.</p>
  </>} />
}
