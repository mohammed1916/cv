import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const cell = { border: '1px solid currentColor', padding: '4px 8px', textAlign: 'left' }

function RowTable({ label, columns = [], rows = [] }) {
  return <div>
    <p><strong>{label}</strong></p>
    <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 14 }}>
      <thead><tr>{columns.map(column => <th key={column} style={cell}>{column}</th>)}</tr></thead>
      <tbody>{rows.length ? rows.map((row, index) => <tr key={index}>
        {columns.map(column => <td key={column} style={cell}>{String(row[column] ?? '')}</td>)}
      </tr>) : <tr><td style={cell} colSpan={Math.max(1, columns.length)}>No rows yet</td></tr>}</tbody>
    </table>
  </div>
}

const definition = {
  phases, parse: parseInput, build: buildTrace, code, sql, python,
  inputLabel: 'Object with teams (team_id, team_name) and matches (host_team, guest_team, host_goals, guest_goals)',
  url: 'https://leetcode.com/problems/team-scores-in-football-tournament/',
  complexity: 'O(T + M log T) for T teams and M matches. The visualization caps the tables at small sizes.',
  question: "Rank teams by points from match results, including teams that have not played.",
  approaches: [
    { name: "Points per match then join", intuition: "Give each side points for each match, sum them per team, and join totals onto every team.", time: "O(T + M log T)", space: "O(T)" },
  ],
  examples: [
    { label: 'Four teams', input: '{"teams":[{"team_id":3,"team_name":"Ash"},{"team_id":5,"team_name":"Birch"},{"team_id":6,"team_name":"Cedar"},{"team_id":8,"team_name":"Dune"}],"matches":[{"match_id":1,"host_team":3,"guest_team":5,"host_goals":2,"guest_goals":2},{"match_id":2,"host_team":6,"guest_team":3,"host_goals":0,"guest_goals":3},{"match_id":3,"host_team":5,"guest_team":6,"host_goals":1,"guest_goals":0}]}' },
    { label: 'No matches', input: '{"teams":[{"team_id":1,"team_name":"Oak"},{"team_id":2,"team_name":"Pine"}],"matches":[]}' },
    { label: 'Single team, no matches', input: '{\"teams\":[{\"team_id\":1,\"team_name\":\"Solo\"}],\"matches\":[]}' },
    { label: 'Draw gives each team one point', input: '{\"teams\":[{\"team_id\":4,\"team_name\":\"Kite\"},{\"team_id\":9,\"team_name\":\"Lark\"}],\"matches\":[{\"match_id\":1,\"host_team\":4,\"guest_team\":9,\"host_goals\":1,\"guest_goals\":1}]}' },
    { label: 'Long run: eight teams, twelve matches', input: '{\"teams\":[{\"team_id\":100,\"team_name\":\"Ash\"},{\"team_id\":107,\"team_name\":\"Birch\"},{\"team_id\":114,\"team_name\":\"Cedar\"},{\"team_id\":121,\"team_name\":\"Dune\"},{\"team_id\":128,\"team_name\":\"Elm\"},{\"team_id\":135,\"team_name\":\"Fir\"},{\"team_id\":142,\"team_name\":\"Gum\"},{\"team_id\":149,\"team_name\":\"Haze\"}],\"matches\":[{\"match_id\":1,\"host_team\":135,\"guest_team\":107,\"host_goals\":14,\"guest_goals\":11},{\"match_id\":2,\"host_team\":107,\"guest_team\":142,\"host_goals\":15,\"guest_goals\":0},{\"match_id\":3,\"host_team\":100,\"guest_team\":107,\"host_goals\":14,\"guest_goals\":15},{\"match_id\":4,\"host_team\":128,\"guest_team\":121,\"host_goals\":15,\"guest_goals\":8},{\"match_id\":5,\"host_team\":114,\"guest_team\":135,\"host_goals\":5,\"guest_goals\":8},{\"match_id\":6,\"host_team\":100,\"guest_team\":135,\"host_goals\":15,\"guest_goals\":3},{\"match_id\":7,\"host_team\":114,\"guest_team\":135,\"host_goals\":7,\"guest_goals\":6},{\"match_id\":8,\"host_team\":149,\"guest_team\":114,\"host_goals\":10,\"guest_goals\":0},{\"match_id\":9,\"host_team\":149,\"guest_team\":114,\"host_goals\":12,\"guest_goals\":20},{\"match_id\":10,\"host_team\":142,\"guest_team\":121,\"host_goals\":18,\"guest_goals\":3},{\"match_id\":11,\"host_team\":100,\"guest_team\":114,\"host_goals\":17,\"guest_goals\":7},{\"match_id\":12,\"host_team\":100,\"guest_team\":107,\"host_goals\":5,\"guest_goals\":14}]}' },
  ],
}

function StageStrip({ phases, current }) {
  return <ol aria-label="SQL stages" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, listStyle: 'none', padding: 0, margin: '0 0 12px' }}>
    {phases.map(stage => <li key={stage.id} data-stage={stage.id} aria-current={stage.id === current ? 'step' : undefined} style={{
      padding: '4px 10px', border: stage.id === current ? '2px solid var(--text)' : '1px solid var(--border)',
      background: stage.id === current ? 'color-mix(in srgb, var(--primary) 25%, transparent)' : 'var(--surface2)', color: 'var(--text)',
    }}>{stage.label}</li>)}
  </ol>
}

export default function TeamScoresInFootballTournament() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <StageStrip phases={phases} current={step.phase} />
    <RowTable label={`Working standings (${step.phase})`} columns={step.columns} rows={step.rows} />
    {step.phase === 'done' && <RowTable label="Result" columns={run.columns} rows={run.result} />}
  </>} renderReasoning={() => <>
    <p>Every match is worth points to each side: a win gives 3, a draw gives 1 to both teams, and a loss gives 0.</p>
    <p>Because the points are gathered from both the host and guest columns, each team is checked once per appearance. Joining the totals back onto the teams table keeps teams with no matches at zero.</p>
  </>} />
}
