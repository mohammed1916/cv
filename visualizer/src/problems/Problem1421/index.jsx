import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, sql, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const phases = [
  { id: 'load', label: 'Queries', description: 'Read the query table; it fixes the rows and their order.' },
  { id: 'match', label: 'Match', description: 'Look for the NPV row with the same id and year.' },
  { id: 'output', label: 'Output', description: 'Add the row, using 0 when no NPV row exists.' },
  { id: 'done', label: 'Result', description: 'Return every query with its npv.' },
]

const CELL = { border: '1px solid currentColor', padding: '2px 8px' }


const definition = {
  number: '1421', phases, parse: parseInput, build: buildTrace, code, sql, python,
  inputLabel: 'Object with NPV and Queries lists of { id, year } and { id, year, npv } rows',
  url: 'https://leetcode.com/problems/npv-queries/',
  complexity: 'O(q) lookups after an O(n) map build, where n is the NPV row count and q the query count.',
  question: "Look up the net present value for each query by id and year, using zero when none exists.",
  approaches: [
    { name: "Left join with default", intuition: "Join queries to the NPV table and replace missing values with zero.", time: "O(n + q)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"NPV":[{"id":1,"year":2018,"npv":100},{"id":2,"year":2019,"npv":40}],"Queries":[{"id":1,"year":2018},{"id":1,"year":2019},{"id":2,"year":2019}]}' },
    { label: 'All missing', input: '{"NPV":[],"Queries":[{"id":7,"year":2021}]}' },
    { label: 'One row each', input: '{"NPV":[{"id":1,"year":2018,"npv":0}],"Queries":[{"id":1,"year":2018}]}' },
    { label: 'Repeated query', input: '{"NPV":[{"id":1,"year":2018,"npv":5}],"Queries":[{"id":1,"year":2018},{"id":1,"year":2018}]}' },
    { label: 'Unknown id gives zero', input: '{"NPV":[{"id":1,"year":2018,"npv":5}],"Queries":[{"id":9,"year":2018}]}' },
    { label: 'Long run: 12 rows', input: '{"NPV":[{"id":1,"year":2011,"npv":85},{"id":2,"year":2012,"npv":239},{"id":3,"year":2013,"npv":394},{"id":4,"year":2014,"npv":146},{"id":5,"year":2015,"npv":230},{"id":6,"year":2016,"npv":344},{"id":7,"year":2017,"npv":149},{"id":8,"year":2018,"npv":39},{"id":9,"year":2019,"npv":177},{"id":10,"year":2020,"npv":79},{"id":11,"year":2021,"npv":245},{"id":12,"year":2022,"npv":476}],"Queries":[{"id":1,"year":2011},{"id":2,"year":2012},{"id":3,"year":2013},{"id":4,"year":2014},{"id":5,"year":2015},{"id":6,"year":2016},{"id":7,"year":2017},{"id":8,"year":2018},{"id":9,"year":2019},{"id":10,"year":2020},{"id":11,"year":2021},{"id":12,"year":2022}]}' },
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

export default function NpvQueries() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Sample tables are invented for this walkthrough.</p>
    <p>Every query row is kept. A left join finds its NPV row by both id and year; when none exists, COALESCE reports 0.</p>
  </>} />
}
