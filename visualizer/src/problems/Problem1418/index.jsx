import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm'

import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON array of [customer, table, food] orders',
  url: 'https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/',
  complexity: 'O(n log n) time for n orders, from sorting the distinct foods and tables; the table itself has one cell per table and food.',
  question: "Build a table with a row per table number and a column per food, showing counts.",
  approaches: [
    { name: "Sort and count", intuition: "Sort the foods and table numbers, then count orders in each cell.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed tables', input: JSON.stringify([['Mia', '5', 'Soup'], ['Noah', '2', 'Salad'], ['Ola', '5', 'Salad'], ['Pim', '10', 'Soup'], ['Quin', '2', 'Soup'], ['Rae', '5', 'Soup']]) },
    { label: 'One food, many tables', input: JSON.stringify([['Ada', '12', 'Pie'], ['Bo', '3', 'Pie'], ['Cal', '12', 'Pie']]) },
    { label: 'Single order', input: JSON.stringify([['Dan', '4', 'Rice']]) },
    { label: 'Numeric table order', input: JSON.stringify([['Eve', '21', 'Tea'], ['Fay', '8', 'Cake'], ['Gus', '100', 'Cake'], ['Hal', '8', 'Tea']]) },
    { label: 'Missing pairs print zero', input: JSON.stringify([['Ivy', '1', 'Ham'], ['Jo', '2', 'Egg'], ['Kai', '3', 'Ham']]) },
  ],
}

function DisplayScene({ step }) {
  const { foods, tables, counts, current } = step.snapshot
  return <div className="algorithm-sequence">
    <table aria-label="Order counts by table and food">
      <thead><tr><th>Table</th>{foods.map(food => <th key={food}>{food}</th>)}</tr></thead>
      <tbody>{tables.map(table => <tr key={table}>
        <th>{table}</th>
        {foods.map(food => <td key={food}>{counts[table]?.[food] || 0}</td>)}
      </tr>)}</tbody>
    </table>
    <p>{current >= 0 ? `Order ${current + 1} is counted.` : 'Counts are shown as the algorithm reaches each table and food.'}</p>
  </div>
}

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => <DisplayScene step={run.frames.at(-1)} />,
}

export default function DisplayTable() {
  return (
    <GuidedProblemWorkspace
      edgeCases={edgeCases}
      definition={definition}
      renderOverview={() => <OverviewVisual />}
      renderVisual={({ step }) => <DisplayScene step={step} />}
      renderReasoning={({ step }) => <>
        <p>{phases.find(p => p.id === step.phase)?.description}</p>
        <p>Each order lands in its table's row and food's column in one pass. Foods and tables are then sorted so the header and row labels come out in order, and a pair that never occurs prints as zero.</p>
      </>}
    />
  )
}
