import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, sql, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1949',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  sql,
  inputLabel: 'JSON object with friendship: [user1_id, user2_id] pairs with user1_id < user2_id',
  url: 'https://leetcode.com/problems/strong-friendship/',
  complexity: 'O(f · d) for f friendships and average degree d in this trace; a database uses the same self-join with an index on the pair.',
  question: "List pairs of users who are friends and share at least three common friends, ordered by the pair.",
  approaches: [
    { name: "Two-way edges and common count", intuition: "Store each friendship in both directions, count common friends per stored pair, and keep pairs with at least three.", time: "O(f^2)", space: "O(f)" },
  ],
  examples: [
    { label: 'Dense group', input: '{"friendship":[[1,2],[1,3],[1,4],[2,3],[2,4],[2,5],[3,4],[3,5],[4,5]]}' },
    { label: 'Sparse', input: '{"friendship":[[1,2],[1,3],[2,3],[2,4],[3,4]]}' },
    { label: 'One pair', input: '{"friendship":[[1,2]]}' },
    { label: 'Triangle', input: '{"friendship":[[1,2],[1,3],[2,3]]}' },
    { label: 'Long run: 14 pairs', input: '{"friendship":[[4,5],[1,5],[4,7],[1,3],[3,6],[3,7],[2,5],[3,5],[1,6],[1,7],[2,3],[1,8],[5,8],[6,7]]}' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => <>
      <p>Stage: <strong>{step.stage}</strong></p>
      <table aria-label={`Rows after ${step.stage}`} style={{ borderCollapse: 'collapse' }}>
        <thead><tr>{step.cols.map(c => <th key={c} style={{ padding: '4px 8px', border: '1px solid var(--border)' }}>{c}</th>)}</tr></thead>
        <tbody>
          {step.rows.length === 0 && <tr><td colSpan={step.cols.length}><em>no rows</em></td></tr>}
          {step.rows.map((row, i) => <tr key={i}>
            {row.map((v, k) => <td key={k} style={{ padding: '4px 8px', border: '1px solid var(--border)', fontFamily: 'monospace', background: k === 2 && step.stage !== 'source' && v >= 3 ? 'color-mix(in srgb, var(--success) 16%, transparent)' : 'transparent' }}>{String(v)}</td>)}
          </tr>)}
        </tbody>
      </table>
    </>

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

export default function Problem1949Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
