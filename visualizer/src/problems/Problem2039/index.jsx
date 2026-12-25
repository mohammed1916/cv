import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2039',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Edges and patience values (JSON)',
  url: 'https://leetcode.com/problems/the-time-when-the-network-becomes-idle/',
  complexity: 'O(n + m) for the breadth-first search, then O(n) for the per-server formula.',
  question: "Find the first second at which the network becomes idle once every server has received its replies.",
  approaches: [
    { name: "BFS distances then reply times", intuition: "Compute shortest distances with BFS, then the last reply time for each server determines when it goes quiet.", time: "O(V + E)", space: "O(V + E)" },
  ],
  examples: [
    { label: 'Star', input: '{"edges":[[0,1],[0,2],[0,3]],"patience":[0,1,2,3]}' },
    { label: 'Path of four', input: '{"edges":[[0,1],[1,2],[2,3]],"patience":[0,4,4,4]}' }, { label: "Two servers", input: "{\"edges\":[[0,1]],\"patience\":[0,1]}" }, { label: "Equal patience", input: "{\"edges\":[[0,1],[0,2],[0,3]],\"patience\":[0,2,2,2]}" }, { label: "Longest patience", input: "{\"edges\":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11]],\"patience\":[0,10,10,10,10,10,10,10,10,10,10,10]}" }, { label: "Long run: 12 servers", input: "{\"edges\":[[0,1],[0,2],[0,3],[3,4],[1,5],[2,6],[0,7],[6,8],[6,9],[8,10],[8,11]],\"patience\":[0,8,8,4,1,2,5,8,9,4,10,3]}" },
  ],
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const renderVisual = ({ step }) => {
    const { n, dist, patience, info, current, answer } = step.snapshot
    return <>
      <table aria-label="Servers and their timing" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)' }}>
        <thead><tr>{['server', 'hops', 'patience', 'round trip', 'last send', 'last arrival'].map(h => <th key={h} style={{ padding: '2px 8px' }}>{h}</th>)}</tr></thead>
        <tbody>{Array.from({ length: n }, (_, i) => i).filter(i => i > 0).map(i => {
          const row = info.find(r => r.i === i)
          const shown = row !== undefined
          return <tr key={i} style={{ background: i === current ? 'var(--primary-glow)' : 'transparent' }}>
            <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{i}</td>
            <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{dist[i]}</td>
            <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{patience[i]}</td>
            <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{shown ? row.round : ''}</td>
            <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{shown ? row.lastSend : ''}</td>
            <td style={{ border: '1px solid var(--border)', padding: '2px 8px' }}>{shown ? row.arrival : ''}</td>
          </tr>
        })}</tbody>
      </table>
      <p>Latest arrival so far: <strong>{answer}</strong>. The network is idle one second after the latest arrival.</p>
    </>
  }
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ step: run.frames.at(-1) }),
}

export default function NetworkBecomesIdle() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={() => <p>Each server's last request leaves at the largest multiple of its patience that is still before its reply returns. The network's last busy second is the latest such arrival, so the first idle second follows it.</p>}
    />
  )
}
