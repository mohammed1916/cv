import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1535',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Distinct values and win target (JSON object)',
  url: 'https://leetcode.com/problems/find-the-winner-of-an-array-game/',
  complexity: 'O(n + k) time and O(n) space: the line is simulated duel by duel until one champion reaches k wins.',
  question: "Find the winner of a line game where the champion must win k consecutive duels.",
  approaches: [
    { name: "Simulate duels", intuition: "Play the duels in order, keep the current champion and count its wins until it reaches k.", time: "O(n + k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Sample A', input: '{"arr":[1,4,2,3],"k":2}' },
    ...Object.entries(edgeExamples).map(([id, input]) => ({ label: id, input: JSON.stringify(input) })),
  ],
}

const renderVisual = ({ step }) => {
    const { champion, wins, k, queue, challenger } = step.snapshot
    return <>
      <div role="img" aria-label="Champion and challenger" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
        <div style={{ padding: 10, border: '2px solid var(--text)', fontFamily: 'monospace', textAlign: 'center' }}>
          <div>Champion</div><strong style={{ fontSize: 22 }}>{champion}</strong><div>{wins} of {k} wins</div>
        </div>
        <div style={{ padding: 10, border: '1px dashed var(--border)', fontFamily: 'monospace', textAlign: 'center' }}>
          <div>Challenger</div><strong style={{ fontSize: 22 }}>{challenger ?? '-'}</strong>
        </div>
      </div>
      <p>Waiting line (front first):</p>
      <div role="img" aria-label="Waiting line" style={{ display: 'flex', gap: 6 }}>
        {queue.map((v, i) => <div key={i} style={{ minWidth: 36, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', padding: 4 }}>{v}</div>)}
      </div>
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

export default function ArrayGameWinner() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Streak rule:</strong> the champion only needs wins in a row, so the simulation keeps a single streak counter instead of recording every duel.</p>
    <p><strong>Why it ends:</strong> the largest value never loses, so some champion always reaches k wins within a bounded number of duels.</p>
  </>} />
}
