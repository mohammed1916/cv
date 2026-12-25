import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1981',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Matrix and target (JSON)',
  url: 'https://leetcode.com/problems/minimize-the-difference-between-target-and-chosen-elements/',
  complexity: 'O(m * s * n) time, where s is the number of distinct reachable sums (at most 4900 here); O(s) space.',
  question: "Choose one element from each row of a matrix so that the sum is as close as possible to a target.",
  approaches: [
    { name: "Bitset of reachable sums", intuition: "Track every reachable sum in a bitset, updating it row by row.", time: "O(rows * T)", space: "O(T)" },
  ],
  examples: [
    { label: 'Two rows', input: '{"mat":[[2,4],[3,1]],"target":6}' },
    { label: 'Three rows', input: '{"mat":[[5,7],[1,2],[4,6]],"target":9}' },
    { label: 'Single row', input: '{"mat":[[3,8,11]],"target":10}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
    const { mat, target, row, sums } = step.snapshot
    const shown = sums.slice(0, 60)
    return <>
      <div role="list" aria-label="Rows of choices" style={{ display: 'grid', gap: 4 }}>
        {mat.map((values, r) => <div key={r} role="listitem" style={{
          fontFamily: 'monospace', padding: '4px 6px',
          border: `${r === row ? 2 : 1}px solid ${r === row ? 'var(--primary)' : 'var(--border)'}`,
          color: 'var(--text)',
        }}>Row {r}: {values.join(' · ')}</div>)}
      </div>
      <p>Reachable sums after row {row}: <strong>{sums.length}</strong> distinct totals.</p>
      <div aria-label="Reachable sums" style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
        {shown.map(total => <span key={total} style={{
          border: '1px solid var(--border)', borderRadius: 4, padding: '1px 5px',
          color: 'var(--text)', background: Math.abs(total - target) === 0 ? 'var(--primary-glow)' : 'var(--surface2)',
        }}>{total}</span>)}
      </div>
      {sums.length > shown.length && <p>{sums.length - shown.length} more sums are not drawn.</p>}
      <p>Target <strong>{target}</strong>: the highlighted sum is an exact hit.</p>
    </>
  }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimizeTheDifference() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <p>Each row contributes one value, so the set of reachable totals is built row by row. The answer is the closest reachable total to the target.</p>} />
}
