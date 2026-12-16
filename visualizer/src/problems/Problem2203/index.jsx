import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import PathMeetView from './PathMeetView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { edgeExamples } from './learningSteps'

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

export default function Problem2203Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => <PathMeetView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
