import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Teams', description: 'Start with every team at zero in every place.' },
    { id: 'tally', label: 'Tally ballot', description: 'Add each ballot to the count for the team in each place.' },
    { id: 'rank', label: 'Rank', description: 'Sort by first-place count, then second place, and so on, then alphabetically.' },
    { id: 'done', label: 'Complete', description: 'Report the ranking as one string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with votes (ballots of equal length)',
  url: 'https://leetcode.com/problems/rank-teams-by-votes/',
  complexity: 'O(v * t + t log t * t) time for v ballots of t teams, with the place counts stored per team.',
  question: "Rank teams from ballots that list each team by preference.",
  approaches: [
    { name: "Place counts then sort", intuition: "Count the votes each team gets in each position, then sort by those counts.", time: "O(v t + t log t)", space: "O(t^2)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"votes":["ABC","ACB","ABC","ACB","ACB"]}' },
    { label: 'Example 2', input: '{"votes":["WXYZ","XYZW"]}' },
    { label: "Single team", input: "{\"votes\":[\"A\"]}" },
    { label: "Full tie is alphabetical", input: "{\"votes\":[\"ABC\",\"BCA\",\"CAB\"]}" },
    { label: "Alphabet ballot", input: "{\"votes\":[\"ABCDEFGHIJKLMNOPQRSTUVWXYZ\"]}" },
    { label: "Long run: 10 ballots of 26 teams", input: "{\"votes\":[\"YVIWSXGLMPOKNQZJAHBCURFDET\",\"TCGOPFHWLRJVDZXBNMESAIYKQU\",\"NBXLVCZYOJEKIHAPSGMQFUDTRW\",\"RJEWDPGBCOTNYXAVHKZISUQMLF\",\"GRAHCJTXLKFVYBMNUDOSEWQPIZ\",\"HTLOKNJVQPFMACXZYWSBUDGREI\",\"GESPMIQULDXZBRWACJYVKOFHNT\",\"JLNEAXDZOFBYWGHIMKQTSURCVP\",\"ZDHPUEXQSYCLGTFAONMKJVIBWR\",\"MWFSTGBUQPKZIYLJCRDVEHAXNO\"]}" },
  ],
}

export default function RankTeamsByVotes() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ step }) => {
    const teams = Object.keys(step.counts)
    const places = teams.length ? step.counts[teams[0]].length : 0
    return <>
      <table aria-label="Place counts">
        <thead><tr><th>Team</th>{Array.from({ length: places }, (_, p) => <th key={p}>Place {p + 1}</th>)}</tr></thead>
        <tbody>{teams.map(t => <tr key={t}><td>{t}</td>{step.counts[t].map((c, p) => <td key={p}>{c}</td>)}</tr>)}</tbody>
      </table>
      <output aria-label="Ranking so far">{step.order.length ? `Ranking: ${step.order.join(' ')}` : 'Ranking: not yet'}</output>
    </>
  }} renderReasoning={() => <>
    <p>Each team carries a vector of place counts. Comparing vectors from the first place onward decides the order.</p>
    <p>Alphabetical order is only the final tie-break.</p>
  </>} />
}
