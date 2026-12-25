import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Candidates', description: 'List every strength and doubled strength as a possible answer.' },
    { id: 'try', label: 'Test threshold', description: 'Check whether a spanning tree can keep every edge at or above this stability within k upgrades.' },
    { id: 'done', label: 'Complete', description: 'Report the largest feasible stability, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, edges as [u, v, s, must] and k (JSON)',
  url: 'https://leetcode.com/problems/maximize-spanning-tree-stability-with-upgrades/',
  complexity: 'O(c * m * alpha) for c candidate thresholds. The visualization caps n at 6 and edges at 8.',
  question: "Choose up to k edge upgrades so that the spanning tree of the graph has the largest possible minimum stability.",
  approaches: [
    { name: "Binary search the threshold", intuition: "Test whether a stability threshold is reachable by checking spanning connectivity with union-find.", time: "O(c * m * alpha)", space: "O(n)" },
  ],
  examples: [
    { label: 'Path with two required links', input: '{"n":4,"edges":[[0,1,5,1],[1,2,7,0],[2,3,2,1]],"k":2}' },
    { label: 'Zero picks', input: '{"n":3,"edges":[[0,2,9,0],[2,1,4,1]],"k":0}' },
    { label: 'Two nodes, one edge', input: '{"n":2,"edges":[[0,1,5,1]],"k":0}' },
    { label: 'Equal strengths', input: '{"n":3,"edges":[[0,1,4,0],[1,2,4,0]],"k":1}' },
    { label: 'Largest strengths and k', input: '{"n":6,"edges":[[0,1,20,1],[1,2,20,1],[2,3,1,0],[3,4,20,0],[4,5,20,0]],"k":6}' },
    { label: 'Long run: 6 nodes, 8 edges', input: '{"n":6,"edges":[[2,4,18,1],[1,4,11,0],[1,2,3,1],[1,5,11,0],[3,5,19,0],[0,3,20,1],[2,5,14,0],[0,5,3,1]],"k":3}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="Edge strengths" length={run.input.edges.length} valueAt={i => run.input.edges[i][2]} active={-1} />
  <output aria-label="Threshold">{step.T === null ? `Best so far: ${step.best}` : `Testing ${step.T}: ${step.ok ? 'feasible' : 'not feasible'}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function SpanningTreeStability() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A threshold works when every tree edge can reach it, so the test is a Kruskal pass that uses the fewest upgrades.</p>
  </>} />
}
