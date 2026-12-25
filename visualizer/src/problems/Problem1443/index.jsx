import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Begin at vertex 0 with no time spent.' },
    { id: 'enter', label: 'Enter vertex', description: 'Record whether this vertex holds an apple.' },
    { id: 'trip', label: 'Add trip', description: 'A child subtree needs a visit, so this edge costs two seconds.' },
    { id: 'return', label: 'Return', description: 'Report whether this subtree needs a visit.' },
    { id: 'done', label: 'Complete', description: 'Report the total time.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Tree as JSON: n, edges, has_apple',
  url: 'https://leetcode.com/problems/minimum-time-to-collect-all-apples-in-a-tree/',
  complexity: 'O(n) time and O(n) space for the adjacency list and recursion. The visualization caps input at 12 vertices.',
  question: "Find the fewest edges to walk on a tree that collects every apple and returns to the root.",
  approaches: [
    { name: "Depth-first cost", intuition: "Count the edges that lead to a subtree with an apple, counting each edge twice.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":7,"edges":[[0,1],[0,2],[1,4],[1,5],[2,3],[2,6]],"has_apple":[false,false,true,false,true,true,false]}' },
    { label: 'Example 2', input: '{"n":5,"edges":[[0,1],[1,2],[0,3],[3,4]],"has_apple":[false,false,false,false,false]}' },
    { label: 'Single vertex with apple', input: '{"n":1,"edges":[],"has_apple":[true]}' },
    { label: 'Star with equal leaves', input: '{"n":3,"edges":[[0,1],[0,2]],"has_apple":[false,true,true]}' },
    { label: 'Path of 12 vertices', input: '{"n":12,"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11]],"has_apple":[true,false,false,true,false,false,true,false,false,true,false,false]}' },
    { label: 'Long run: 12 vertices, random tree', input: '{"n":12,"edges":[[0,1],[1,2],[2,3],[3,4],[1,5],[4,6],[2,7],[5,8],[7,9],[6,10],[9,11]],"has_apple":[false,true,true,false,false,true,true,true,false,false,true,true]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const tags = {}
    run.input.has_apple.forEach((has, id) => { if (has) tags[id] = 'apple' })
    return <>
      <GraphTraversalView title="Tree rooted at 0" n={run.input.n} edges={run.input.edges} current={step.node}
        done={step.finished} tags={tags} />
      <output aria-label="Total time">{`Total time so far: ${step.total} seconds`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumTimeToCollectApples() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every edge that leads to a subtree containing an apple must be walked down and back, so it costs two seconds.</p>
    <p>A depth-first walk from vertex 0 answers this in one pass: each child reports whether its subtree needs a visit.</p>
  </>} />
}
