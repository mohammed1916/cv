import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import View from './View'
import { buildTrace, parseInput, code, python, pythonLineMap, phases, examples, complexity } from './algorithm.js'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1697',
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  phases,
  examples,
  complexity,
  inputLabel: 'Object with n, edgeList ([u, v, distance] triples) and queries ([p, q, limit] triples)',
  url: 'https://leetcode.com/problems/checking-existence-of-edge-length-limited-paths/',
  question: "Answer queries about whether two nodes are connected using only edges shorter than a given limit.",
  approaches: [
    { name: "Offline union-find", intuition: "Sort edges and queries by limit, add edges below each limit, then check whether the two nodes share a component.", time: "O((E + Q) log(E + Q))", space: "O(n)" },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <View run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem1697Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>A query with a limit can use exactly the edges shorter than its limit. Sorting queries by limit lets the edge set only grow.</p>
      <p>Union-find keeps track of which nodes are connected as edges are added, so each query is one comparison of two roots.</p>
    </>}
  />
}
