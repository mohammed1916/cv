import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1688',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Number of teams',
  url: 'https://leetcode.com/problems/count-of-matches-in-tournament/',
  complexity: 'O(log n) rounds, each O(1), so O(log n) time overall. The simulation could also be replaced by n - 1 directly.',
  question: "Count the matches needed to decide a winner in a knockout tournament.",
  approaches: [
    { name: "Round simulation", intuition: "Each round pairs teams and carries an odd team forward; each match removes one team.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Nine teams', input: '9' },
    { label: 'Twenty teams', input: '20' },
    { label: 'Thirteen teams', input: '13' },
    { label: 'Eight teams', input: '8' },
    { label: 'Sixty-four teams', input: '64' },
    { label: 'Three teams', input: '3' },
  ],
}

// Teams drawn in pairs: each bracket is one match, and an odd team out waits with a bye.
function Bracket({ teams, bye, pairs }) {
  const groups = Array.from({ length: pairs }, (_, k) => k)
  return <div role="img" aria-label={`${teams} teams this round`} style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
    {groups.map(k => <span key={k} style={{ display: 'inline-flex', gap: 3, padding: '4px 6px', borderRadius: 8, border: '1px solid var(--primary)' }}>
      <span style={{ width: 12, height: 22, borderRadius: 3, background: 'var(--primary)' }} />
      <span style={{ width: 12, height: 22, borderRadius: 3, background: 'var(--primary)' }} />
    </span>)}
    {bye && <span style={{ padding: '4px 8px', borderRadius: 8, border: '1px dashed var(--text)', fontFamily: 'monospace', fontSize: 13 }}>bye</span>}
  </div>
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
    const { teams, matches, round, pairs, bye } = step.snapshot
    return <>
      {round > 0 && pairs > 0 && <Bracket teams={teams} bye={bye} pairs={pairs} />}
      {(round === 0 || pairs === 0) && <p>{teams > 1 ? 'Teams enter the first round.' : 'One team is left: the tournament is over.'}</p>}
      <p style={{ marginTop: 12 }}>Teams left: <strong>{teams}</strong> · Round: {round} · Matches so far: <strong>{matches}</strong>{pairs ? ` · Matches this round: ${pairs}` : ''}</p>
      <p style={{ color: 'var(--text-muted, var(--text))' }}>Every match removes exactly one team, so the matches played are the starting teams minus one.</p>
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

export default function CountOfMatches() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={({ run }) => <>
    <p><strong>Key idea:</strong> each match removes exactly one team, so every tournament needs one fewer match than it has teams.</p>
    <p><strong>Simulation check:</strong> the round-by-round count with byes reaches the same total for {run.input} teams.</p>
  </>} />
}
