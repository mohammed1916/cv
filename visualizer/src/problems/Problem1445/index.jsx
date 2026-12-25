import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, sql, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const phases = [
  { id: 'load', label: 'Sales', description: 'Read every sales row, with its fruit and count.' },
  { id: 'group', label: 'Group', description: 'Total apples and oranges for one date, then subtract.' },
  { id: 'done', label: 'Result', description: 'Return the differences in date order.' },
]

const CELL = { border: '1px solid currentColor', padding: '2px 8px' }


const definition = {
  number: '1445', phases, parse: parseInput, build: buildTrace, code, sql, python,
  inputLabel: 'Object with a Sales list of { sale_date, fruit, sold_num } rows',
  url: 'https://leetcode.com/problems/apples-oranges/',
  complexity: 'O(n) to group the rows, plus a sort of the distinct dates.',
  question: "For each date, subtract the number of oranges sold from the number of apples sold.",
  approaches: [
    { name: "Conditional sum by date", intuition: "Use a conditional sum per fruit and subtract, grouped by date.", time: "O(n + d log d)", space: "O(d)" },
  ],
  examples: [
    { label: 'Example', input: '{"Sales":[{"sale_date":"2020-06-01","fruit":"apples","sold_num":15},{"sale_date":"2020-05-30","fruit":"oranges","sold_num":8},{"sale_date":"2020-06-02","fruit":"oranges","sold_num":5},{"sale_date":"2020-05-30","fruit":"apples","sold_num":10},{"sale_date":"2020-06-01","fruit":"oranges","sold_num":15},{"sale_date":"2020-06-02","fruit":"apples","sold_num":20}]}' },
    { label: 'One sale', input: '{"Sales":[{"sale_date":"2020-01-01","fruit":"apples","sold_num":0}]}' },
    { label: 'Same date, equal counts', input: '{"Sales":[{"sale_date":"2020-01-01","fruit":"apples","sold_num":5},{"sale_date":"2020-01-01","fruit":"oranges","sold_num":5}]}' },
    { label: 'Largest counts, 12 rows', input: '{"Sales":[{"sale_date":"2021-12-10","fruit":"oranges","sold_num":1000000},{"sale_date":"2021-12-11","fruit":"apples","sold_num":1000000},{"sale_date":"2021-12-12","fruit":"oranges","sold_num":1000000},{"sale_date":"2021-12-13","fruit":"apples","sold_num":1000000},{"sale_date":"2021-12-14","fruit":"oranges","sold_num":1000000},{"sale_date":"2021-12-15","fruit":"apples","sold_num":1000000},{"sale_date":"2021-12-16","fruit":"oranges","sold_num":1000000},{"sale_date":"2021-12-17","fruit":"apples","sold_num":1000000},{"sale_date":"2021-12-18","fruit":"oranges","sold_num":1000000},{"sale_date":"2021-12-19","fruit":"apples","sold_num":1000000},{"sale_date":"2021-12-20","fruit":"oranges","sold_num":1000000},{"sale_date":"2021-12-21","fruit":"apples","sold_num":1000000}]}' },
    { label: 'Long run: 12 rows', input: '{"Sales":[{"sale_date":"2020-06-01","fruit":"oranges","sold_num":36},{"sale_date":"2020-06-02","fruit":"oranges","sold_num":86},{"sale_date":"2020-06-03","fruit":"oranges","sold_num":48},{"sale_date":"2020-06-04","fruit":"oranges","sold_num":51},{"sale_date":"2020-06-05","fruit":"oranges","sold_num":92},{"sale_date":"2020-06-06","fruit":"oranges","sold_num":33},{"sale_date":"2020-06-07","fruit":"apples","sold_num":97},{"sale_date":"2020-06-08","fruit":"apples","sold_num":4},{"sale_date":"2020-06-09","fruit":"apples","sold_num":41},{"sale_date":"2020-06-10","fruit":"apples","sold_num":95},{"sale_date":"2020-06-11","fruit":"oranges","sold_num":15},{"sale_date":"2020-06-12","fruit":"apples","sold_num":40}]}' },
  ],
}

const cell = { border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'left', color: 'var(--text)' }

// The stage strip shows where the query is; the table shows the rows held at this stage.
// Rows that were not in the previous stage are marked "new".
function StageTable({ run, step, phases }) {
  const view = step.view || {}
  const caption = view.caption || step.caption || 'Current rows'
  const rows = view.rows || step.rows || []
  const columns = view.columns || step.columns || (rows[0] ? Object.keys(rows[0]) : [])
  const index = run.frames.indexOf(step)
  const prior = index > 0 ? run.frames[index - 1] : null
  const previous = prior ? (prior.view?.rows || prior.rows || []) : []
  const seen = new Set(previous.map(row => JSON.stringify(row)))
  return <section aria-label="Current table">
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>{phases.map(p => <span key={p.id} style={{ padding: '3px 8px', borderRadius: 999, fontSize: 12, border: '1px solid var(--border)', background: p.id === step.phase ? 'var(--primary)' : 'var(--surface2)', color: p.id === step.phase ? '#fff' : 'var(--text)' }}>{p.label}</span>)}</div>
    <h3 style={{ margin: '0 0 6px', fontSize: 16, color: 'var(--text)' }}>{caption}</h3>
    <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: 14, color: 'var(--text)' }}>
      <thead><tr>{columns.map(column => <th key={column} style={cell}>{column}</th>)}<th style={cell}>change</th></tr></thead>
      <tbody>{rows.length
        ? rows.map((row, i) => {
          const isNew = !seen.has(JSON.stringify(row))
          return <tr key={i} style={{ background: isNew ? 'var(--surface2)' : 'transparent' }}>
            {columns.map(column => <td key={column} style={cell}>{String(row[column] ?? 'NULL')}</td>)}
            <td style={cell}>{isNew ? 'new' : ''}</td>
          </tr>
        })
        : <tr><td style={cell} colSpan={columns.length + 1}>No rows</td></tr>}</tbody>
    </table>
  </section>
}

const renderVisualStep = ({ run, step }) => <>
    <p>{step.message}</p>
    <StageTable run={run} step={step} phases={definition.phases} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ApplesOranges() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Sample tables are invented for this walkthrough.</p>
    <p>Each date is grouped on its own. Apple counts are added and orange counts are subtracted, so the difference is positive when apples sell more.</p>
  </>} />
}
