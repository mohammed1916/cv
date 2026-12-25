import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import TableView from './TableView'
import { buildTrace, parseInput, code, sql, python, phases, inputLabel, complexity, examples } from './algorithm'
import { meta } from './meta'

const definition = {
  number: meta.number,
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  sql,
  python,
  inputLabel,
  complexity,
  question: "Report the percentage of customers whose first order is an immediate-delivery order.",
  intuition: "We find each customer's first order, flag the ones delivered on the order date, and we stop once the single percentage row is written.",
  approaches: [
    { name: "First order per customer", intuition: "Take each customer's earliest order and count how many of those are immediate.", time: "O(n)", space: "O(customers)" },
  ],
  examples,
}

export default function KnowledgeDerivedTableProblem() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={({ run, step }) => <TableView run={run} step={step} />}
    renderReasoning={() => <>
      <p>{meta.description}</p>
      <p>This is a knowledge-derived teaching model. The sample tables were invented for this visualization.</p>
    </>} />
}
