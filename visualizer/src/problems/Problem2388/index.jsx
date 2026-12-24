import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const inputLabel = 'Coffee shop orders (JSON)'
const complexity = 'Time grows with the number of rows, after one sort by id.'
const examples = [{
  label: 'Sample',
  input: '{"CoffeeShop":[{"id":1,"drink":"cocoa"},{"id":2,"drink":null},{"id":3,"drink":"chai"},{"id":4,"drink":null},{"id":5,"drink":null},{"id":6,"drink":"tea"}]}',
}, {
  label: 'Leading row',
  input: '{"CoffeeShop":[{"id":9,"drink":"mint"},{"id":10,"drink":null},{"id":11,"drink":null}]}',
}, {
  label: 'Single row',
  input: '{"CoffeeShop":[{"id":1,"drink":"latte"}]}',
}, {
  label: 'Null drink after a drink',
  input: '{"CoffeeShop":[{"id":5,"drink":"tea"},{"id":2,"drink":"espresso"},{"id":9,"drink":null}]}',
}, {
  label: 'Twelve rows, some null',
  input: '{"CoffeeShop":[{"id":1,"drink":"tea"},{"id":2,"drink":"tea"},{"id":3,"drink":"tea"},{"id":4,"drink":null},{"id":5,"drink":"tea"},{"id":6,"drink":"tea"},{"id":7,"drink":"tea"},{"id":8,"drink":"tea"},{"id":9,"drink":null},{"id":10,"drink":"tea"},{"id":11,"drink":"tea"},{"id":12,"drink":"tea"}]}',
}, {
  label: 'Long run: 12 rows',
  input: '{"CoffeeShop":[{"id":27,"drink":"tea"},{"id":69,"drink":"cocoa"},{"id":98,"drink":null},{"id":137,"drink":"chai"},{"id":151,"drink":"latte"},{"id":155,"drink":null},{"id":181,"drink":"tea"},{"id":206,"drink":"cocoa"},{"id":239,"drink":null},{"id":267,"drink":"chai"},{"id":310,"drink":"latte"},{"id":348,"drink":null}]}',
}]

const definition = {
  question: "Using a coffee shop orders table, fill each missing value with the previous non-missing value by id.",
  approaches: [
    { name: "Sort then carry forward", intuition: "Sort the rows by id and carry the last seen value forward.", time: "O(n log n)", space: "O(n)" },
  ],
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, sql, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity, examples,
}

const CLAUSES = [['FROM', 'FROM CoffeeShop'], ['ORDER', 'ORDER BY id'], ['COALESCE', 'COALESCE with earlier drink'], ['RESULT', 'Result rows']]
const CLAUSE_OF_PHASE = { load: 'FROM', order: 'ORDER', carry: 'COALESCE', done: 'RESULT' }

// Stage strip: the SQL step that the current frame corresponds to.
function StageStrip({ phase }) {
  const active = CLAUSE_OF_PHASE[phase]
  return <ol aria-label="SQL stages" style={{ display: 'flex', gap: 6, listStyle: 'none', padding: 0, margin: '8px 0', flexWrap: 'wrap' }}>
    {CLAUSES.map(([key, label]) => <li key={key} aria-current={active === key ? 'step' : undefined}
      style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid var(--border)', background: active === key ? 'var(--primary-glow)' : 'var(--surface2)', color: 'var(--text)', fontWeight: active === key ? 700 : 400 }}>{label}</li>)}
  </ol>
}

function Rows({ columns = [], rows = [], activeId = null }) {
  return <div style={{ overflowX: 'auto' }}>
    <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index} style={row.id === activeId ? { background: 'var(--primary-glow)', fontWeight: 700 } : undefined}>{columns.map(column => <td key={column}>{String(row[column] ?? 'NULL')}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

const renderVisualStep = ({ run, step }) => <>
    <StageStrip phase={step.phase} />
    <Rows columns={step.columns} rows={step.rows} activeId={step.activeId ?? null} />
    {step.phase === 'carry' && <p>Carried drink: <strong>{step.carry}</strong></p>}
    <output aria-label="Query output">{step.phase === 'done' ? `Output rows: ${run.result.length}` : step.message}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function PreviousValueFill() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <p>The query reads rows in id order. A null drink takes the closest earlier non-null drink, so the view keeps the latest drink seen and fills each gap with it.</p>} />
}
