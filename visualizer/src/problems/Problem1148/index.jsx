import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import TableView from './TableView'
import { buildTrace, parseInput, code, sql, python, phases, inputLabel, complexity, examples } from './algorithm'
import { meta } from './meta'

const definition = {
  question: "Find the authors who viewed their own articles.",
  intuition: "Keep only the view rows where the author also made the view, then list each author once in id order.",
  approaches: [
    { name: "Join and group in SQL", intuition: "Keep view rows whose viewer equals the author, and take the distinct authors.", time: "O(n log n)", space: "O(n)" },
  ],
  number: meta.number,
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  sql,
  python,
  inputLabel,
  complexity,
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
