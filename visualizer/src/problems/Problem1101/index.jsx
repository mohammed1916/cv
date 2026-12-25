import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases, examples, complexity, inputLabel } from './algorithm'
import DisjointSetView from '../../components/shared/DisjointSetView'

const definition = {
  question: "Find the earliest time at which everyone is connected through friendship logs.",
  approaches: [
    { name: "Sort logs and union-find", intuition: "Process logs in time order and merge groups; the time of the last merge is the answer.", time: "O(m log m)", space: "O(n)" },
  ],
  number: meta.number, phases, parse: parseInput, build: buildTrace, code, python, inputLabel,
  url: `https://leetcode.com/problems/${meta.slug}/`, complexity, examples,
}

function Forest({ snapshot }) {
  const { parent } = snapshot
  const root = i => { let x = i; while (parent[x] !== x) x = parent[x]; return x }
  const size = parent.map((_, i) => parent.filter((__, j) => root(j) === i).length)
  return <DisjointSetView parent={parent} size={size} labels={parent.map(i => `person ${i}`)} />
}

export default function UnionFindVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition}
    renderVisual={({ run, step }) => <>
      <Forest snapshot={step.snapshot} />
      <p>Groups remaining: {step.snapshot.groups}{step.snapshot.time !== undefined ? ` · Time ${step.snapshot.time}` : ''}</p>
      <output aria-label="Result">{step.phase === 'done' ? `Result: ${run.result}` : step.message}</output>
    </>}
    renderReasoning={() => <p>Logs are processed in time order. Each log asks whether two people already share a group; only a merge of two different groups reduces the count, so the first moment the count reaches one is the answer.</p>} />
}
