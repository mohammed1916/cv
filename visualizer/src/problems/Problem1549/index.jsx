import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import SqlStageStrip from './SqlStageStrip'
import { buildTrace, parseInput, code, python, sql, phases } from './algorithm'

const INPUT_LABEL = "Object with orders and products lists (customers is optional and unused)"
const EXAMPLE = "{\"customers\":[{\"customer_id\":1,\"name\":\"Ana\"},{\"customer_id\":2,\"name\":\"Ben\"}],\"products\":[{\"product_id\":10,\"product_name\":\"Keyboard\",\"price\":30},{\"product_id\":20,\"product_name\":\"Mouse\",\"price\":12},{\"product_id\":30,\"product_name\":\"Dock\",\"price\":80}],\"orders\":[{\"order_id\":101,\"order_date\":\"2021-01-05\",\"customer_id\":1,\"product_id\":10},{\"order_id\":102,\"order_date\":\"2021-02-10\",\"customer_id\":2,\"product_id\":10},{\"order_id\":103,\"order_date\":\"2021-02-10\",\"customer_id\":1,\"product_id\":10},{\"order_id\":104,\"order_date\":\"2021-01-20\",\"customer_id\":2,\"product_id\":20},{\"order_id\":105,\"order_date\":\"2021-03-01\",\"customer_id\":1,\"product_id\":20}]}"
const COMPLEXITY = 'The lesson runs a few passes over the sample tables; the parser caps each table at a small size.'
const REASONING = ["Each product gets its own newest date, so a product with an old order and a new order keeps only the new one.","A plain equality test against that newest date keeps ties without any extra ranking step."]

const definition = {
  number: '1549',
  title: "The Most Recent Orders for Each Product",
  phases, parse: parseInput, build: buildTrace, code, python, sql,
  inputLabel: INPUT_LABEL,
  complexity: COMPLEXITY,
  question: "Find the most recent order for each product, breaking date ties by the larger order id.",
  approaches: [
    { name: "SQL window ranking", intuition: "Rank the orders of each product by date and id and keep the first.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [{ label: 'Sample', input: EXAMPLE }, { label: 'Single order', input: '{"orders":[{"order_id":1,"order_date":"2022-02-14","product_id":7}],"products":[{"product_id":7,"product_name":"Mug"}]}' }, { label: 'Same date ties', input: '{"orders":[{"order_id":1,"order_date":"2022-02-14","product_id":7},{"order_id":2,"order_date":"2022-02-14","product_id":7}],"products":[{"product_id":7,"product_name":"Mug"}]}' }, { label: 'No orders', input: '{"orders":[],"products":[{"product_id":7,"product_name":"Mug"}]}' }, { label: 'Long run: 12 orders', input: '{"orders":[{"order_id":1,"order_date":"2021-02-10","product_id":2},{"order_id":2,"order_date":"2021-01-09","product_id":5},{"order_id":3,"order_date":"2021-01-06","product_id":7},{"order_id":4,"order_date":"2021-01-14","product_id":8},{"order_id":5,"order_date":"2021-03-24","product_id":2},{"order_id":6,"order_date":"2021-01-07","product_id":8},{"order_id":7,"order_date":"2021-01-13","product_id":1},{"order_id":8,"order_date":"2021-01-22","product_id":7},{"order_id":9,"order_date":"2021-03-02","product_id":2},{"order_id":10,"order_date":"2021-01-08","product_id":7},{"order_id":11,"order_date":"2021-03-11","product_id":5},{"order_id":12,"order_date":"2021-02-13","product_id":3}],"products":[{"product_id":1,"product_name":"Item 1"},{"product_id":2,"product_name":"Item 2"},{"product_id":3,"product_name":"Item 3"},{"product_id":4,"product_name":"Item 4"},{"product_id":5,"product_name":"Item 5"},{"product_id":6,"product_name":"Item 6"},{"product_id":7,"product_name":"Item 7"},{"product_id":8,"product_name":"Item 8"}]}' }],
}

const formatValue = value => value === undefined || value === null ? '' : typeof value === 'boolean' ? (value ? 'yes' : 'no') : String(value)

function RowTable({ label, rows }) {
  const columns = [...new Set(rows.flatMap(row => Object.keys(row)))]
  return <section aria-label={label}>
    <h4>{label}</h4>
    {rows.length === 0 ? <p>No rows yet.</p> : <table>
      <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>{columns.map(column => <td key={column}>{formatValue(row[column])}</td>)}</tr>)}</tbody>
    </table>}
  </section>
}

const renderVisualStep = ({ step }) => <>
      <SqlStageStrip phases={definition.phases} current={step.phase} />
      <RowTable label="Working rows" rows={step.rows} />
      <RowTable label="Output" rows={step.output} />
    </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem1549() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisualStep}
    renderReasoning={() => <>{REASONING.map(text => <p key={text}>{text}</p>)}</>} />
}
