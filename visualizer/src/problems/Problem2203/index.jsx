import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import PathMeetView from './PathMeetView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import { edgeExamples } from './learningSteps'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2203',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON with n, edges, src1, src2 and dest, e.g. {"n":4,"edges":[[0,1,2],[1,2,1]],"src1":0,"src2":1,"dest":3}',
  url: 'https://leetcode.com/problems/minimum-weighted-subgraph-with-the-required-paths/',
  complexity: 'Three Dijkstra runs, O((n + m) log n) with a heap. The visualization uses a simple O(n^2) Dijkstra and caps the graph at 7 nodes.',
  question: "Find the minimum total weight of a subgraph that contains paths from two sources to a shared destination.",
  approaches: [
    { name: "Three Dijkstra runs and a meeting node", intuition: "Run shortest paths from both sources and from the destination on the reversed graph, then try each node as the point where the two paths merge.", time: "O(E log V)", space: "O(V + E)" },
  ],
  examples: [
    { label: 'Second source on the route', input: JSON.stringify(edgeExamples.sharedSource) },
    { label: 'Source cannot reach dest', input: JSON.stringify(edgeExamples.unreachable) },
    { label: 'Dest is a source', input: JSON.stringify(edgeExamples.destIsSource) },
    { label: 'Equal sources', input: JSON.stringify(edgeExamples.sameSources) },
    { label: 'Meet only at dest', input: JSON.stringify(edgeExamples.meetAtDest) },
    { label: 'Shared tail', input: JSON.stringify(edgeExamples.sharedTail) },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <PathMeetView run={run} step={step} />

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

export default function Problem2203Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>{definition.approaches?.[0]?.intuition}</p>
        </>
      )}
    />
  )
}
