import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import IndexedSequence from '../../components/shared/IndexedSequence'
import GraphTraversalView from '../../components/shared/GraphTraversalView'
import { edgesFromAdjacency, colourTags } from '../../components/shared/graphTraversalModel'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '785',
  phases: [
    { id: 'start', label: 'Start', description: 'All nodes uncoloured.' },
    { id: 'seed', label: 'Seed component', description: 'Colour a new component root with 0.' },
    { id: 'color', label: 'Colour neighbour', description: 'Give an unseen neighbour the opposite colour.' },
    { id: 'ok', label: 'Edge ok', description: 'Neighbour already has the opposite colour.' },
    { id: 'conflict', label: 'Conflict', description: 'Both endpoints share a colour: odd cycle.' },
    { id: 'done', label: 'Complete', description: 'Return the verdict.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Adjacency list graph (JSON)',
  url: 'https://leetcode.com/problems/is-graph-bipartite/',
  complexity: 'O(V + E) time, O(V) space. Visualization limited to 20 nodes.',
  question: "Decide whether the nodes of an undirected graph can be split into two groups so that every edge joins different groups.",
  approaches: [
    { name: "BFS two-colouring", intuition: "Give each component a start colour and colour neighbours the opposite colour; a clash means an odd cycle.", time: "O(V + E)", space: "O(V)" },
    { name: "DFS two-colouring", intuition: "The same colouring rule run with a depth-first walk.", time: "O(V + E)", space: "O(V) recursion" },
  ],
  examples: [
    { label: 'Odd cycle (false)', input: '[[1,2,3],[0,2],[0,1,3],[0,2]]' },
    { label: 'Bipartite (true)', input: '[[1,3],[0,2],[1,3],[0,2]]' },
    { label: 'Two components', input: '[[1],[0],[3],[2],[]]' }, { label: 'Single node', input: '[[]]' }, { label: 'Single edge', input: '[[1],[0]]' }, { label: 'Even cycle of 20 nodes', input: '[[1,19],[0,2],[1,3],[2,4],[3,5],[4,6],[5,7],[6,8],[7,9],[8,10],[9,11],[10,12],[11,13],[12,14],[13,15],[14,16],[15,17],[16,18],[17,19],[0,18]]' }, { label: 'Long run: complete bipartite K10,10', input: '[[10,11,12,13,14,15,16,17,18,19],[10,11,12,13,14,15,16,17,18,19],[10,11,12,13,14,15,16,17,18,19],[10,11,12,13,14,15,16,17,18,19],[10,11,12,13,14,15,16,17,18,19],[10,11,12,13,14,15,16,17,18,19],[10,11,12,13,14,15,16,17,18,19],[10,11,12,13,14,15,16,17,18,19],[10,11,12,13,14,15,16,17,18,19],[10,11,12,13,14,15,16,17,18,19],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9],[0,1,2,3,4,5,6,7,8,9]]' },
  ],
}
const label = c => c === -1 ? '?' : c === 0 ? 'A' : 'B'
// Queue entries still waiting: everything after the node being processed (a freshly seeded root waits too).
const waiting = f => (f.phase === 'seed' ? f.queue : f.u >= 0 ? f.queue.slice(f.queue.indexOf(f.u) + 1) : f.queue)
const finished = f => (f.u >= 0 ? f.queue.slice(0, f.queue.indexOf(f.u)) : [])
export default function IsGraphBipartite() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => {
    const prev = run.frames[run.frames.indexOf(step) - 1]
    const u = step.u >= 0 ? step.u : null, v = step.v >= 0 ? step.v : null
    return <>
    <GraphTraversalView title="Graph being two-coloured" n={run.input.length} edges={edgesFromAdjacency(run.input)} current={u} neighbour={v}
      visited={step.color.map((c, i) => (c === -1 ? -1 : i)).filter(i => i >= 0)} frontier={waiting(step)} prevFrontier={prev ? waiting(prev) : []} done={finished(step)}
      tags={colourTags(step.color)} groups={Object.fromEntries(step.color.map((c, i) => [i, c]).filter(([, c]) => c !== -1))}
      notes={u !== null && v !== null ? [`Examining edge ${u}-${v}: node ${u} has colour ${label(step.color[u])}, node ${v} has colour ${label(step.color[v])}.`] : []}
      legend={{ current: 'node being expanded', neighbour: 'neighbour being checked', frontier: 'in the BFS queue' }} />
    <IndexedSequence label="Node colours (A=0, B=1)" length={run.input.length} active={step.u} valueAt={i => label(step.color[i])} roleAt={i => i === step.v ? 'neighbour' : ''} />
    <IndexedSequence label="Adjacency lists" length={run.input.length} active={step.u} valueAt={i => run.input[i].join(',') || '-'} roleAt={i => i === step.v ? 'neighbour' : ''} />
    <IndexedSequence label="BFS queue" length={Math.max(step.queue.length, 1)} valueAt={i => step.queue[i] ?? ' '} />
    <output aria-label="Verdict">{step.phase === 'done' ? `Bipartite: ${run.result}` : 'Colouring...'}</output>
  </>}} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A graph is bipartite exactly when it has no odd cycle. BFS layers alternate colours, so the first same-colour edge closes an odd cycle.</p>
    <p>Disconnected graphs need a fresh BFS from every uncoloured node.</p>
  </>} />
}
