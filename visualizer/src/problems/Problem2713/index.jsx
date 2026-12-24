import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import * as model from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Every cell begins a path of length 1.' },
    { id: 'cell', label: 'Cell', description: 'Set one cell from the best smaller value in its row or column.' },
    { id: 'group', label: 'Group', description: 'Equal values are finished, then their row and column bests are updated.' },
    { id: 'done', label: 'Result', description: 'The longest strictly increasing path.' },
  ],
  parse: model.parseInput, build: model.buildTrace, code: model.code, python: model.python,
  inputLabel: 'JSON matrix of integers (rectangular, at most 6 by 6)',
  url: 'https://leetcode.com/problems/maximum-strictly-increasing-cells-in-a-matrix/',
  complexity: 'O(mn log(mn)) to sort the cells. The visualization caps the matrix at 6 by 6.',
  question: "Given a matrix, find the longest path of strictly increasing values where you can move along a row or column.",
  approaches: [
    { name: "Sort cells and DP", intuition: "Process cells from smallest to largest and extend the best run from the same row or column.", time: "O(mn log(mn))", space: "O(mn)" },
  ],
  examples: [
    { label: 'Mixed', input: '[[3,1,6],[-9,5,7]]' },
    { label: 'Equal neighbours', input: '[[1,1],[1,2]]' },
    { label: 'Single cell', input: '[[-20]]' },
    { label: 'Single row', input: '[[0,1,-1,2,-2]]' },
    { label: 'Equal values', input: '[[5,5],[5,5]]' },
    { label: 'Long run: 5 by 5 matrix', input: '[[18,-6,-2,-11,19],[17,-6,4,-11,0],[18,-4,10,-11,-19],[17,-4,16,-11,1],[18,-2,-19,-11,-18]]' },
  ],
}

const cellStyle = (active, filled) => ({
  minWidth: 52, padding: '6px 4px', textAlign: 'center', borderRadius: 4,
  border: active ? '2px solid var(--primary)' : '1px solid var(--border)',
  background: filled ? 'var(--primary-glow)' : 'var(--surface)', color: 'var(--text)',
})

const renderVisualStep = ({ run, step }) => {
    const mat = run.input
    const m = mat.length, n = mat[0].length
    const table = step.table ?? []
    return <section aria-label="Matrix and path lengths" style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
        <div>
          <h3 style={{ margin: '0 0 6px', color: 'var(--text)' }}>Values</h3>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, auto)`, gap: 4 }}>
            {mat.flatMap((row, r) => row.map((v, c) => <div key={`${r}-${c}`} style={cellStyle(step.r === r && step.c === c, false)}>{v}</div>))}
          </div>
        </div>
        <div>
          <h3 style={{ margin: '0 0 6px', color: 'var(--text)' }}>Longest path ending here</h3>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${n}, auto)`, gap: 4 }}>
            {Array.from({ length: m }, (_, r) => Array.from({ length: n }, (_, c) => {
              const value = table[r]?.[c] ?? 0
              return <div key={`${r}-${c}`} data-role={value ? 'set' : 'unset'} style={cellStyle(step.r === r && step.c === c, value > 0)}>{value || '·'}</div>
            }))}
          </div>
        </div>
      </div>
      <p style={{ margin: 0, color: 'var(--text)' }}>{step.message}</p>
    </section>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => model.buildTrace(model.parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxIncreasingCells() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A path may jump to any cell in the same row or column, so the best smaller value in each row and each column is all a cell needs.</p>
    <p>Cells with the same value cannot follow each other, so a whole group of equal values is finished before the row and column bests are raised.</p>
  </>} />
}
