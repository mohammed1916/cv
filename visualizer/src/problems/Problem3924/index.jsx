import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3924,
  phases: [
    { id: 'start', label: 'Candidates', description: 'List the thresholds: zero and every edge weight.' },
    { id: 'try', label: 'Try threshold', description: 'Count the fewest heavy edges to each node for this threshold.' },
    { id: 'found', label: 'Found', description: 'The target is reachable within k heavy edges.' },
    { id: 'none', label: 'Impossible', description: 'No threshold works.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"n", "edges": [[u, v, w], ...], "source", "target", "k"}',
  url: 'https://leetcode.com/problems/minimum-threshold-path-with-limited-heavy-edges/',
  complexity: 'O(E log E) for sorting the thresholds, plus one O(V + E) 0-1 search per threshold. The visualization caps n at 8.',
  question: "Find the smallest threshold weight for which the target is reachable from the source using at most k edges heavier than that threshold.",
  approaches: [
    { name: "Thresholds with a 0-1 search", intuition: "Try thresholds in increasing order and run a 0-1 search that counts heavy edges.", time: "O(E log E) sort, plus O(V + E) per threshold", space: "O(V + E)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":6,"edges":[[0,1,5],[1,2,3],[3,4,4],[4,5,1],[1,4,2]],"source":0,"target":3,"k":1}' },
    { label: 'Example 2', input: '{"n":6,"edges":[[0,1,3],[1,2,4],[3,4,5],[4,5,6]],"source":0,"target":4,"k":1}' },
    { label: 'Single node', input: '{"n":1,"edges":[],"source":0,"target":0,"k":0}' },
    { label: 'Equal weights', input: '{"n":3,"edges":[[0,1,2],[1,2,2],[0,2,2]],"source":0,"target":2,"k":0}' },
    { label: 'Zero heavy edges allowed', input: '{"n":4,"edges":[[0,1,1],[1,2,1],[2,3,6]],"source":0,"target":3,"k":0}' },
    { label: 'Long run: 8 nodes, 10 edges', input: '{"n":8,"edges":[[7,4,3],[6,5,1],[0,3,3],[7,5,4],[0,5,2],[1,2,6],[3,5,1],[5,2,2],[1,7,1],[0,4,3]],"source":0,"target":7,"k":4}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Fewest heavy edges to each node" length={run.input.n} valueAt={j => (step.dist[j] === null ? '-' : step.dist[j])} active={run.input.target} roleAt={j => (j === run.input.source ? 'source' : '')} />
    <output aria-label="Threshold">{`Candidates: ${step.candidates.join(', ')}. Current threshold: ${step.t ?? '-'}. Allowed heavy edges: ${run.input.k}.`}</output>
    <output aria-label="Step message">{step.message}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function MinimumThresholdPath() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>The answer is always one of the edge weights or zero, so only those thresholds need to be tried, smallest first.</p>
    <p>For a fixed threshold, the number of heavy edges on a path is a 0-1 cost, so a 0-1 search gives the fewest heavy edges to every node.</p>
  </>} />
}
