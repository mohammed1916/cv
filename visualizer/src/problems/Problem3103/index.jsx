import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const inputLabel = 'Object with a Tweets table (tweet_id, tweet_date as YYYY-MM-DD, tweet text)'
const complexity = 'O(t log t) for t distinct hashtag rows in the date range. The visualization caps Tweets at 12 rows.'
const examples = [
  {
    label: 'Sample',
    input: '{"Tweets":[{"tweet_id":1,"tweet_date":"2024-02-10","tweet":"#ai #ml #ai"},{"tweet_id":2,"tweet_date":"2024-02-11","tweet":"#ml"},{"tweet_id":3,"tweet_date":"2024-02-12","tweet":"#data #ai"},{"tweet_id":4,"tweet_date":"2024-02-09","tweet":"#ai"},{"tweet_id":5,"tweet_date":"2024-03-02","tweet":"#data #data"},{"tweet_id":6,"tweet_date":"2024-03-03","tweet":"#ml"},{"tweet_id":7,"tweet_date":"2024-02-15","tweet":"hello"},{"tweet_id":8,"tweet_date":"2024-02-20","tweet":"#go #ml #data"}]}',
  },
  { label: "Single tweet", input: "{\"Tweets\":[{\"tweet_id\":1,\"tweet_date\":\"2024-02-03\",\"tweet\":\"#python post 1\"}]}" },
  { label: "Same date ties", input: "{\"Tweets\":[{\"tweet_id\":1,\"tweet_date\":\"2024-02-10\",\"tweet\":\"#python post 1\"},{\"tweet_id\":2,\"tweet_date\":\"2024-02-10\",\"tweet\":\"#java post 2\"},{\"tweet_id\":3,\"tweet_date\":\"2024-02-10\",\"tweet\":\"#go post 3\"}]}" },
  { label: "Longest allowed: 12 tweets", input: "{\"Tweets\":[{\"tweet_id\":1,\"tweet_date\":\"2024-02-01\",\"tweet\":\"#python post 1\"},{\"tweet_id\":2,\"tweet_date\":\"2024-02-02\",\"tweet\":\"#java post 2\"},{\"tweet_id\":3,\"tweet_date\":\"2024-02-03\",\"tweet\":\"#go post 3\"},{\"tweet_id\":4,\"tweet_date\":\"2024-02-04\",\"tweet\":\"#ai post 4\"},{\"tweet_id\":5,\"tweet_date\":\"2024-02-05\",\"tweet\":\"#sql post 5\"},{\"tweet_id\":6,\"tweet_date\":\"2024-02-06\",\"tweet\":\"#python post 6\"},{\"tweet_id\":7,\"tweet_date\":\"2024-02-07\",\"tweet\":\"#java post 7\"},{\"tweet_id\":8,\"tweet_date\":\"2024-02-08\",\"tweet\":\"#go post 8\"},{\"tweet_id\":9,\"tweet_date\":\"2024-02-09\",\"tweet\":\"#ai post 9\"},{\"tweet_id\":10,\"tweet_date\":\"2024-02-10\",\"tweet\":\"#sql post 10\"},{\"tweet_id\":11,\"tweet_date\":\"2024-02-11\",\"tweet\":\"#python post 11\"},{\"tweet_id\":12,\"tweet_date\":\"2024-02-12\",\"tweet\":\"#java post 12\"}]}" },
  { label: "Long run: 12 tweets", input: "{\"Tweets\":[{\"tweet_id\":1,\"tweet_date\":\"2024-02-07\",\"tweet\":\"#python post 1\"},{\"tweet_id\":2,\"tweet_date\":\"2024-02-26\",\"tweet\":\"#java post 2\"},{\"tweet_id\":3,\"tweet_date\":\"2024-02-01\",\"tweet\":\"#go post 3\"},{\"tweet_id\":4,\"tweet_date\":\"2024-02-16\",\"tweet\":\"#ai post 4\"},{\"tweet_id\":5,\"tweet_date\":\"2024-02-03\",\"tweet\":\"#sql post 5\"},{\"tweet_id\":6,\"tweet_date\":\"2024-02-10\",\"tweet\":\"#python post 6\"},{\"tweet_id\":7,\"tweet_date\":\"2024-02-09\",\"tweet\":\"#java post 7\"},{\"tweet_id\":8,\"tweet_date\":\"2024-02-12\",\"tweet\":\"#go post 8\"},{\"tweet_id\":9,\"tweet_date\":\"2024-02-23\",\"tweet\":\"#ai post 9\"},{\"tweet_id\":10,\"tweet_date\":\"2024-02-10\",\"tweet\":\"#sql post 10\"},{\"tweet_id\":11,\"tweet_date\":\"2024-02-09\",\"tweet\":\"#python post 11\"},{\"tweet_id\":12,\"tweet_date\":\"2024-02-08\",\"tweet\":\"#java post 12\"}]}" },
]

const definition = {
  question: "From a tweets table, find the top three hashtags used within a date range, counting each tweet at most once per tag.",
  approaches: [
    { name: "Distinct tags then rank", intuition: "Reduce each tweet to its distinct tags, filter by date, count, and rank by use and name.", time: "O(n log n)", space: "O(n)" },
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

export default function TrendingHashtagsIiSqlVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A tweet that repeats a hashtag still counts that tag only once, so each tweet is first reduced to its distinct tags.</p>
    <p>The date filter then runs on the tag rows, and the counts are ranked by use and name before the top three are kept.</p>
  </>} />
}
