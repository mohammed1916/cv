import { buildTrace } from './algorithm'
import { getLearningSteps, edgeExamples } from './learningSteps'

export { getLearningSteps }

const cell = { width: 12, height: 22, borderRadius: 3, background: 'var(--primary)', display: 'inline-block' }
const emptyCell = { ...cell, background: 'transparent', border: '1px dashed var(--text)' }
const bye = { padding: '4px 8px', borderRadius: 8, border: '1px dashed var(--text)', fontFamily: 'monospace', fontSize: 13 }

// One frame of the bracket: each pair of team cells is one match, an odd team waits with a bye.
// The matches column shows the pairs that the code adds to the total on this line.
function RoundBracket({ teams, pairs, hasBye, label }) {
  const groups = Array.from({ length: pairs }, (_, k) => k)
  return <div role="img" aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center', margin: '6px 0' }}>
    {groups.map(k => <span key={k} title="one match" style={{ display: 'inline-flex', gap: 3, padding: '4px 6px', borderRadius: 8, border: '1px solid var(--primary)' }}>
      <span style={cell} /><span style={cell} />
    </span>)}
    {hasBye && <span style={bye}>bye</span>}
    {teams === 1 && <span style={cell} />}
  </div>
}

// Shows the same round the frame records: teams in, matches played, and the teams that move on.
function RoundStory({ frame }) {
  const { teams, matches, round, pairs, bye: hasBye } = frame.snapshot
  const next = pairs + (hasBye ? 1 : 0)
  return <>
    <RoundBracket teams={teams} pairs={pairs} hasBye={hasBye} label={`Round ${round}: ${teams} teams, ${pairs} matches`} />
    <p>Round {round}: {teams} in, {pairs} {pairs === 1 ? 'match' : 'matches'}, total <strong>{matches}</strong>, {next} {next === 1 ? 'team' : 'teams'} move on.</p>
  </>
}

// Table of every round in a run, drawn from the same frames the walkthrough uses.
function RoundTable({ run }) {
  const rounds = run.frames.filter(frame => frame.phase === 'round')
  if (!rounds.length) return <p>No round is played for this input.</p>
  return <table className="guided-table">
    <thead><tr><th>Round</th><th>Teams in</th><th>Matches</th><th>Bye</th><th>Total so far</th></tr></thead>
    <tbody>{rounds.map(({ snapshot }) => <tr key={snapshot.round}>
      <td>{snapshot.round}</td><td>{snapshot.teams}</td><td>{snapshot.pairs}</td><td>{snapshot.bye ? 'yes' : 'no'}</td><td>{snapshot.matches}</td>
    </tr>)}</tbody>
  </table>
}

// Every round of a run as a bracket, so the learner sees the field halve.
function Rounds({ run }) {
  const rounds = run.frames.filter(frame => frame.phase === 'round')
  if (!rounds.length) return <p>No round is played for this input.</p>
  return <div>{rounds.map(frame => <RoundStory key={frame.snapshot.round} frame={frame} />)}</div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (edgeExamples[id] !== undefined) {
    const edge = buildTrace(edgeExamples[id])
    return <>
      <p>Input: {edge.input} teams. This scene uses its own fixed input.</p>
      <Rounds run={edge} />
      <p role="status">Answer: {edge.result}</p>
    </>
  }

  if (id === 'input-output') return <>
    <p>Input: the number of teams, <strong>{run?.input}</strong>. Output: the number of matches.</p>
    {run && <RoundBracket teams={run.input} pairs={0} hasBye={false} label={`${run.input} teams enter`} />}
  </>

  if (id === 'expected-answer') return <>
    <p>Expected answer for {run?.input} teams: <strong>{run ? run.result : 0}</strong> matches.</p>
    {run && <Rounds run={run} />}
  </>

  if (id === 'input-range') return <>
    <p>The input is a single whole number n with 1 ≤ n ≤ 200.</p>
    <p>Current input: <strong>{run?.input}</strong> teams.</p>
  </>

  if (id === 'one-loss-per-match') return <>
    <p>Each match removes one team. Starting from {run?.input} teams, the rule leaves {run ? run.input - 1 : 0} matches.</p>
    {run && <p>Teams that lose: {run.input - 1}. The champion is the only team that never loses.</p>}
  </>

  if (id === 'exact-count') return <>
    <p>Each round adds its pairs to the total, so the result is a whole number with no estimate.</p>
    {run && <RoundTable run={run} />}
  </>

  if (['losses-count', 'rounds-halve', 'bye-carries', 'round-simulation', 'one-team-at-a-time', 'closed-form', 'chosen-strategy'].includes(id)) return <>
    <p>{getLearningSteps({ scene, run })[0].narration}</p>
    {run && id !== 'closed-form' && <Rounds run={run} />}
  </>

  if (['start', 'round', 'advance', 'done'].includes(id)) {
    const frames = run ? run.frames.filter(frame => frame.phase === id) : []
    if (!frames.length) return <p role="status">This input has no {id} step, because one team needs no round.</p>
    return <div>{frames.map((frame, k) => {
      const { teams, matches, round, pairs, bye: hasBye } = frame.snapshot
      if (id === 'start') return <div key={k}>
        <RoundBracket teams={teams} pairs={0} hasBye={false} label={`${teams} teams enter`} />
        <p>Teams left {teams}, matches {matches}.</p>
      </div>
      if (id === 'round') return <div key={k}><RoundStory frame={frame} /></div>
      if (id === 'advance') return <div key={k}>
        <div role="img" aria-label={`${teams} teams go on to round ${round + 1}`} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '6px 0' }}>{Array.from({ length: teams }, (_, t) => <span key={t} style={cell} />)}</div>
        <p>Teams left {teams}, matches {matches}{hasBye ? ', including the team with the bye' : ''}.</p>
      </div>
      return <div key={k}>
        <RoundBracket teams={1} pairs={0} hasBye={false} label="One team left" />
        <p>Teams left {teams}, matches {matches}. The tournament is over.</p>
      </div>
    })}</div>
  }

  return <p>{scene.title}</p>
}
