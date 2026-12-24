import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, sql, python, phases } from './algorithm'

const inputLabel = 'Sales and Product tables'
const complexity = 'O(n) to join and total the sales, then one pass over the totals. The visualizer accepts up to 30 rows per table.'
const examples = [{
  label: 'Sample',
  input: '{"Product":[{"product_id":1,"price":12},{"product_id":2,"price":7},{"product_id":3,"price":3}],"Sales":[{"sale_id":1,"product_id":1,"user_id":1,"quantity":2},{"sale_id":2,"product_id":2,"user_id":1,"quantity":4},{"sale_id":3,"product_id":3,"user_id":1,"quantity":1},{"sale_id":4,"product_id":2,"user_id":2,"quantity":1},{"sale_id":5,"product_id":1,"user_id":2,"quantity":1},{"sale_id":6,"product_id":1,"user_id":2,"quantity":1}]}',
}, {
  label: 'One sale',
  input: '{"Product":[{"product_id":1,"price":6}],"Sales":[{"sale_id":1,"product_id":1,"user_id":1,"quantity":3}]}',
}, {
  label: 'Equal totals, same price',
  input: '{"Product":[{"product_id":1,"price":10},{"product_id":2,"price":10},{"product_id":3,"price":4}],"Sales":[{"sale_id":1,"product_id":1,"user_id":1,"quantity":2},{"sale_id":2,"product_id":2,"user_id":1,"quantity":2},{"sale_id":3,"product_id":3,"user_id":2,"quantity":5}]}',
}, {
  label: 'Thirty sales, largest quantity',
  input: '{"Product":[{"product_id":1,"price":10},{"product_id":2,"price":10},{"product_id":3,"price":4}],"Sales":[{"sale_id":1,"product_id":1,"user_id":1,"quantity":100},{"sale_id":2,"product_id":2,"user_id":2,"quantity":100},{"sale_id":3,"product_id":3,"user_id":3,"quantity":100},{"sale_id":4,"product_id":1,"user_id":4,"quantity":100},{"sale_id":5,"product_id":2,"user_id":1,"quantity":100},{"sale_id":6,"product_id":3,"user_id":2,"quantity":100},{"sale_id":7,"product_id":1,"user_id":3,"quantity":100},{"sale_id":8,"product_id":2,"user_id":4,"quantity":100},{"sale_id":9,"product_id":3,"user_id":1,"quantity":100},{"sale_id":10,"product_id":1,"user_id":2,"quantity":100},{"sale_id":11,"product_id":2,"user_id":3,"quantity":100},{"sale_id":12,"product_id":3,"user_id":4,"quantity":100},{"sale_id":13,"product_id":1,"user_id":1,"quantity":100},{"sale_id":14,"product_id":2,"user_id":2,"quantity":100},{"sale_id":15,"product_id":3,"user_id":3,"quantity":100},{"sale_id":16,"product_id":1,"user_id":4,"quantity":100},{"sale_id":17,"product_id":2,"user_id":1,"quantity":100},{"sale_id":18,"product_id":3,"user_id":2,"quantity":100},{"sale_id":19,"product_id":1,"user_id":3,"quantity":100},{"sale_id":20,"product_id":2,"user_id":4,"quantity":100},{"sale_id":21,"product_id":3,"user_id":1,"quantity":100},{"sale_id":22,"product_id":1,"user_id":2,"quantity":100},{"sale_id":23,"product_id":2,"user_id":3,"quantity":100},{"sale_id":24,"product_id":3,"user_id":4,"quantity":100},{"sale_id":25,"product_id":1,"user_id":1,"quantity":100},{"sale_id":26,"product_id":2,"user_id":2,"quantity":100},{"sale_id":27,"product_id":3,"user_id":3,"quantity":100},{"sale_id":28,"product_id":1,"user_id":4,"quantity":100},{"sale_id":29,"product_id":2,"user_id":1,"quantity":100},{"sale_id":30,"product_id":3,"user_id":2,"quantity":100}]}',
}, {
  label: 'Long run: 30 sales',
  input: '{"Product":[{"product_id":1,"price":12},{"product_id":2,"price":7},{"product_id":3,"price":3}],"Sales":[{"sale_id":1,"product_id":1,"user_id":1,"quantity":1},{"sale_id":2,"product_id":3,"user_id":2,"quantity":3},{"sale_id":3,"product_id":1,"user_id":5,"quantity":7},{"sale_id":4,"product_id":1,"user_id":2,"quantity":3},{"sale_id":5,"product_id":3,"user_id":6,"quantity":6},{"sale_id":6,"product_id":3,"user_id":4,"quantity":6},{"sale_id":7,"product_id":1,"user_id":4,"quantity":6},{"sale_id":8,"product_id":2,"user_id":1,"quantity":9},{"sale_id":9,"product_id":3,"user_id":1,"quantity":8},{"sale_id":10,"product_id":1,"user_id":4,"quantity":7},{"sale_id":11,"product_id":3,"user_id":4,"quantity":1},{"sale_id":12,"product_id":2,"user_id":3,"quantity":1},{"sale_id":13,"product_id":1,"user_id":4,"quantity":9},{"sale_id":14,"product_id":1,"user_id":4,"quantity":6},{"sale_id":15,"product_id":1,"user_id":2,"quantity":6},{"sale_id":16,"product_id":1,"user_id":5,"quantity":7},{"sale_id":17,"product_id":2,"user_id":3,"quantity":1},{"sale_id":18,"product_id":2,"user_id":1,"quantity":9},{"sale_id":19,"product_id":2,"user_id":1,"quantity":5},{"sale_id":20,"product_id":2,"user_id":1,"quantity":8},{"sale_id":21,"product_id":3,"user_id":2,"quantity":2},{"sale_id":22,"product_id":2,"user_id":6,"quantity":1},{"sale_id":23,"product_id":1,"user_id":5,"quantity":8},{"sale_id":24,"product_id":1,"user_id":5,"quantity":9},{"sale_id":25,"product_id":1,"user_id":4,"quantity":6},{"sale_id":26,"product_id":2,"user_id":2,"quantity":8},{"sale_id":27,"product_id":1,"user_id":1,"quantity":9},{"sale_id":28,"product_id":1,"user_id":5,"quantity":2},{"sale_id":29,"product_id":3,"user_id":1,"quantity":5},{"sale_id":30,"product_id":2,"user_id":1,"quantity":5}]}',
}]

const definition = {
  question: "Using sales and product tables, find the users with the highest total spending.",
  approaches: [
    { name: "Join and total per user", intuition: "Join sales with product prices, total each user's spending, and keep the users with the largest totals.", time: "O(n)", space: "O(n)" },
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

function StageStrip({ phases = [], active }) {
  const at = Math.max(0, phases.findIndex(phase => phase.id === active))
  return <ol aria-label="SQL stages" style={{ display: 'flex', flexWrap: 'wrap', gap: 8, listStyle: 'none', padding: 0, margin: '0 0 12px' }}>
    {phases.map((phase, index) => {
      const state = index < at ? 'done' : index === at ? 'active' : 'pending'
      return <li key={phase.id} data-stage={phase.id} data-state={state} title={phase.description} style={{
        padding: '6px 10px', borderRadius: 8, fontSize: 13,
        border: '1px solid var(--border, var(--surface2))',
        background: state === 'active' ? 'var(--primary)' : state === 'done' ? 'var(--surface2)' : 'transparent',
        color: state === 'active' ? 'var(--on-primary, var(--surface))' : 'var(--text)',
        fontWeight: state === 'active' ? 700 : 400,
      }}>{index + 1}. {phase.label}</li>
    })}
  </ol>
}

const renderVisualStep = ({ run, step }) => <>
    <StageStrip phases={phases} active={step.phase} />
    <Rows columns={step.columns} rows={step.rows} />
    <output aria-label="Query output">{step.phase === 'done' ? `Output rows: ${run.result.length}` : step.message}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function SqlStageVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <p>Each sale is priced, totals are added per user and product, and each user keeps every product that matches the top total for that user.</p>} />
}
