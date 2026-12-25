import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Bottom up', description: 'Begin the walk so reports are decided before their boss.' },
    { id: 'combine', label: 'Decide employee', description: 'Compare skipping, buying at full price, and buying at the discount.' },
    { id: 'done', label: 'Complete', description: 'Report the best profit for the top boss.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Hierarchy as JSON: n, present, future, hierarchy, budget',
  url: 'https://leetcode.com/problems/maximum-profit-from-trading-stocks-with-discounts/',
  complexity: 'O(n * budget^2) time for the tree knapsack merges. The visualization caps the company at 10 employees.',
  question: "Choose employees to trade stocks with discounts under a budget to maximize profit.",
  approaches: [
    { name: "Tree knapsack", intuition: "Merge the best tables from each child, splitting the budget between groups.", time: "O(n budget^2)", space: "O(n budget)" },
  ],
  examples: [
    { label: 'Chain of three bosses', input: '{"n":3,"present":[4,6,2],"future":[9,3,5],"hierarchy":[[1,2],[2,3]],"budget":7}' },
    { label: 'Branching hierarchy', input: '{"n":4,"present":[5,1,3,8],"future":[6,12,4,2],"hierarchy":[[1,4],[1,2],[4,3]],"budget":9}' },
    { label: 'One employee', input: '{"n":1,"present":[5],"future":[9],"hierarchy":[],"budget":0}' },
    { label: 'Equal prices', input: '{"n":3,"present":[4,4,4],"future":[6,6,6],"hierarchy":[[1,2],[1,3]],"budget":5}' },
    { label: 'Largest values', input: '{"n":2,"present":[20,20],"future":[40,40],"hierarchy":[[1,2]],"budget":40}' },
    { label: 'Long run: 10 employees', input: '{"n":10,"present":[7,17,3,4,18,11,5,5,1,5],"future":[10,19,32,13,20,38,9,39,9,21],"hierarchy":[[1,2],[1,3],[1,4],[2,5],[4,6],[6,7],[1,8],[4,9],[9,10]],"budget":25}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => {
  const tags = {}
  run.input.present.forEach((price, id) => { tags[id] = `${price}/${run.input.future[id]}` })
  return <>
    <GraphTraversalView title="Hierarchy (tag: present/future price)" n={run.input.n} edges={run.edges} directed
      current={step.node} done={step.done} tags={tags} />
    <table aria-label="Best profit per employee at the full budget">
      <thead><tr><th>Employee</th><th>Boss did not buy</th><th>Boss bought</th></tr></thead>
      <tbody>{Object.entries(step.table).map(([id, row]) => (
        <tr key={id}><td>{Number(id) + 1}</td><td>{row.noBoss}</td><td>{row.bossBought}</td></tr>
      ))}</tbody>
    </table>
  </>
}

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumProfitWithDiscounts() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>An employee's stock is cheaper when the direct boss buys, so every employee needs two answers: one for each choice the boss can make.</p>
    <p>Children are merged into each choice with a budget knapsack, and the two tables for each employee are then built from the merged results.</p>
  </>} />
}
