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
  question: "Report, for each user, how many orders they placed in the year 2019 in a relational table of users and orders.",
  intuition: "We do this step and repeat it until every user has one output row. Count each user's 2019 orders, and keep users who placed none, with a zero.",
  approaches: [
    { name: "Left join and count", intuition: "Join every user to their 2019 orders and count the matches, keeping users with zero orders.", time: "O(U + O) with hashing", space: "O(U + O)" },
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
