import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RunStateView from './RunStateView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3970,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at node 0 with a run of one.' },
    { id: 'pick', label: 'Pick', description: 'Finalise the closest unfinished state.' },
    { id: 'relax', label: 'Relax', description: 'Try each outgoing edge and check the run limit.' },
    { id: 'done', label: 'Result', description: 'Report the cheapest valid arrival.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with labels, k and edges ([from, to, weight])',
  url: 'https://leetcode.com/problems/shortest-path-with-at-most-k-consecutive-identical-characters/',
  complexity: 'Dijkstra over (node, run) states: O(S log S + E k) with a heap. This trace scans for the closest state, so it is O(S^2) on the small visual graphs.',
  question: "Find the cheapest directed route whose vertex labels never repeat one letter more than k times in a row.",
  approaches: [
    { name: "Dijkstra over node and run-length states", intuition: "Track the current run length with each vertex and run a cheapest-first search over those states.", time: "O(S log S + E k) with a heap", space: "O(S)" },
  ],
  examples: [
    { label: 'Run limit two', input: '{"labels":"abbab","k":2,"edges":[[0,1,2],[1,2,3],[2,4,1],[0,3,5],[3,4,1]]}' },
    { label: 'Run too long', input: '{"labels":"aaab","k":3,"edges":[[0,1,1],[1,2,1],[2,3,1]]}' },
    { label: "Single vertex", input: '{"labels":"a","k":1,"edges":[]}' },
    { label: "Equal weights tie", input: '{"labels":"ab","k":1,"edges":[[0,1,2],[1,0,2]]}' },
    { label: "Heaviest weights and longest run limit", input: '{"labels":"aaaaaaaa","k":4,"edges":[[0,1,20],[1,2,20],[2,3,20],[3,4,20],[4,5,20],[5,6,20],[6,7,20]]}' },
    { label: "Long run: 8 vertices", input: '{"labels":"baabaabb","k":2,"edges":[[6,2,3],[4,1,1],[4,6,3],[5,0,9],[6,4,10],[7,5,14],[6,1,3],[7,1,19],[0,2,7],[7,3,18],[1,7,15],[6,3,19]]}' },
  ],
}

const renderTrace = ({ run, step }) => <RunStateView run={run} step={step} />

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

export default function ShortestPathWithAtMostKConsecutiveIdenticalCharacters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ run, step }) => (
    <p>A state is a node plus the length of the identical run that ends there, so the run limit becomes an ordinary state constraint. {step.message} {run ? `Answer: ${run.result}.` : ''}</p>
  )} />
}
