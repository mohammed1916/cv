import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '2421',
  phases: [
    { id: 'setup', label: 'Start', description: 'Each node alone is a good path.' },
    { id: 'join', label: 'Join', description: 'Join two groups at the edge level; equal top values pair up across the join.' },
    { id: 'done', label: 'Result', description: 'Return the total.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"vals": [2, 2, 1], "edges": [[0,1],[1,2]]}',
  url: 'https://leetcode.com/problems/number-of-good-paths/',
  complexity: 'O(n log n) time for the sort and union-find with small-to-large maps. The visualization caps the tree at 10 nodes.',
  question: "Count the good paths in a tree, where a path is good when its endpoints have equal values and nothing in between is larger.",
  approaches: [
    { name: "Union-find merging by value", intuition: "Process nodes by value and union neighbours with smaller values, counting pairs with the same value in each group.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"vals":[2,2,1],"edges":[[0,1],[1,2]]}' },
    { label: 'Chain', input: '{"vals":[3,1,3,2],"edges":[[0,1],[1,2],[2,3]]}' },
    { label: 'Single node', input: '{"vals":[4],"edges":[]}' },
    { label: 'Equal values', input: '{"vals":[2,2,2,2],"edges":[[0,1],[0,2],[0,3]]}' },
    { label: 'Largest values', input: '{"vals":[5,0,5,0,5,0,5,0,5,0],"edges":[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]}' },
    { label: 'Long run: 10 nodes', input: '{"vals":[0,0,4,0,2,4,2,3,0,5],"edges":[[0,1],[0,2],[2,3],[0,4],[2,5],[4,6],[2,7],[4,8],[0,9]]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Node values" length={run.input.vals.length} valueAt={i => run.input.vals[i]}
      active={step.edge ? step.edge[1] : -1}
      roleAt={i => (step.edge && i === step.edge[0] ? 'l' : step.edge && i === step.edge[1] ? 'r' : '')} />
    <ul aria-label="Groups joined so far">
      {step.groups.map((g, i) => (g.length > 1 || g[0][1] > 0) && <li key={i}>{`node ${i}: ${g.map(([v, c]) => `${c} x value ${v}`).join(', ')}`}</li>)}
    </ul>
    <output aria-label="Good paths">{`good paths ${step.count}`}</output>
    <p role="status">{step.message}</p>
  </>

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

export default function GoodPaths() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A good path's ends share a value, and nothing on the path is larger than that value. Join nodes in order of their larger endpoint, so every path between two nodes is available once all values along it are at or below the level being joined.</p>
    <p>When two groups join at level v, each node of value v in one group pairs with each node of value v in the other, and each pair is a good path.</p>
  </>} />
}
