import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const inputLabel = 'Object with a Tweets table (tweet_id, content)'
const complexity = 'O(n * L) for n tweets of length L, one count per mark. The visualizer caps the table at 12 rows.'
const examples = [
  { label: 'Sample', input: '{"Tweets":[{"tweet_id":1,"content":"Let us meet at noon"},{"tweet_id":2,"content":"#a #b #c #d are too many tags"},{"tweet_id":3,"content":"@ana hi @ben and @cy and @dee"},{"tweet_id":4,"content":"Short note #one"}]}' },
  { label: 'Long text', input: '{"Tweets":[{"tweet_id":5,"content":"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"},{"tweet_id":6,"content":"Fine"}]}' },
    { label: "Single short tweet", input: "{\"Tweets\": [{\"tweet_id\": 1, \"content\": \"Hi\"}]}" },
    { label: "Three hashtags", input: "{\"Tweets\": [{\"tweet_id\": 1, \"content\": \"#a #b #c\"}]}" },
    { label: "Long run: 12 tweets", input: "{\"Tweets\": [{\"tweet_id\": 1, \"content\": \"Hello team\"}, {\"tweet_id\": 2, \"content\": \"#one #two\"}, {\"tweet_id\": 3, \"content\": \"@amy @bo\"}, {\"tweet_id\": 4, \"content\": \"Meeting at 5 pm\"}, {\"tweet_id\": 5, \"content\": \"#a #b #c #d\"}, {\"tweet_id\": 6, \"content\": \"@x @y @z @w\"}, {\"tweet_id\": 7, \"content\": \"Plain text with no marks\"}, {\"tweet_id\": 8, \"content\": \"#launch day\"}, {\"tweet_id\": 9, \"content\": \"@dev thanks #done\"}, {\"tweet_id\": 10, \"content\": \"Lunch?\"}, {\"tweet_id\": 11, \"content\": \"#x\"}, {\"tweet_id\": 12, \"content\": \"@ops status #ok #fine\"}]}" },
  ]

const definition = {
  question: "From a tweets table, flag tweets that break a length limit or have too many hashtags or mentions.",
  approaches: [
    { name: "Count marks by length difference", intuition: "Count each mark by comparing the text length with the length after removing that mark, then test the three rules.", time: "O(n * L)", space: "O(n)" },
  ],
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
}

function Rows({ columns = [], rows = [] }) {
  return <div style={{ overflowX: 'auto' }}>
    <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>{columns.map(column => <td key={column}>{String(row[column] ?? '')}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

const renderVisualStep = ({ run, step }) => <>
    <Rows columns={step.columns} rows={step.rows} />
    <output aria-label="Query output">{step.phase === 'done' ? `Output rows: ${run.result.length}` : step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function InvalidTweetsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each tweet is checked against three rules in turn: its character count, its hashtag marks and its mention marks. One rule failing is enough to flag the tweet.</p>
    <p>The SQL counts marks by comparing the text length with the length after removing each mark, which is the same count the Python version takes with str.count.</p>
  </>} />
}
