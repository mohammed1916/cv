import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Look for a good subset of the rows, smallest subsets first.' },
    { id: 'check', label: 'Check subset', description: 'Add up each column for this subset and compare with floor(k / 2).' },
    { id: 'good', label: 'Good', description: 'Every column sum is within the limit.' },
    { id: 'done', label: 'Complete', description: 'Report the rows found, or an empty list.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with grid (up to 6 rows of 0 and 1, up to 5 columns)',
  url: 'https://leetcode.com/problems/find-a-good-subset-of-the-matrix/',
  complexity: 'Exhaustive over subsets of rows: at most 2^6 subsets of up to 6 rows and 5 columns for the visualization cap.',
  question: "Given a binary matrix, pick a set of rows whose column sums are all zero modulo a target, returning the chosen rows or an empty result when none exists.",
  approaches: [
    { name: "Search over row subsets", intuition: "Try subsets of the few rows that could work, checking coverage for each.", time: "exponential in rows", space: "O(2^rows)" },
  ],
  examples: [
    { label: 'Pair of rows', input: '{"grid": [[1,0,1],[0,1,0],[1,1,0]]}' },
    { label: 'No good subset', input: '{"grid": [[1,1,1],[1,1,1],[1,1,0]]}' },
    { label: 'Single cell', input: '{"grid":[[1]]}' },
    { label: 'Single row', input: '{"grid":[[1,0,1]]}' },
    { label: 'All zeros', input: '{"grid":[[0,0],[0,0]]}' },
    { label: 'Long run: 6 by 5 grid', input: '{"grid":[[1,0,1,0,1],[0,1,0,1,0],[1,0,1,0,1],[0,1,0,1,0],[1,0,1,0,1],[0,1,0,1,0]]}' },
  ],
}

const cell = (on, chosen) => ({
  width: 34, height: 34, display: 'grid', placeItems: 'center', borderRadius: 4,
  border: '1px solid var(--border)', color: 'var(--text)',
  background: chosen && on ? 'var(--primary)' : on ? 'var(--primary-glow)' : 'var(--surface)',
})

const renderVisual = ({ run, step }) => {
    const chosen = new Set(step.rows)
    return <section aria-label="Matrix rows" style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'grid', gap: 4 }}>
        {run.grid.map((row, i) => <div key={i} data-chosen={chosen.has(i) ? 'yes' : 'no'} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 56, color: chosen.has(i) ? 'var(--primary)' : 'var(--text-muted)' }}>{`Row ${i}`}</span>
          {row.map((v, c) => <div key={c} style={cell(v === 1, chosen.has(i))}>{v}</div>)}
        </div>)}
      </div>
      {step.sums && <p style={{ margin: 0, color: 'var(--text)' }}>Column sums: <code>[{step.sums.join(', ')}]</code>, limit <code>{step.limit}</code> for {step.rows.length} rows.</p>}
      <p style={{ margin: 0, color: 'var(--text)' }}>{step.message}</p>
    </section>
  }

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function GoodSubset() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A subset of k rows is good when no column has more than floor(k / 2) ones among those rows.</p>
    <p>Subsets are tried smallest first, so the first good subset found is the one returned.</p>
  </>} />
}
