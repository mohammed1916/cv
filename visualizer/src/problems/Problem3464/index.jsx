import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Candidates', description: 'List the distances that can be the answer.' },
    { id: 'check', label: 'Test distance', description: 'Look for k points that are all at least this far apart.' },
    { id: 'done', label: 'Complete', description: 'Report the largest distance that works.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Square (JSON object with side, points on its boundary as [x, y], and k)',
  url: 'https://leetcode.com/problems/maximize-the-distance-between-points-on-a-square/',
  complexity: 'O(log m) feasibility checks over m candidate distances, each a search over the points. The visualization caps input at 8 points.',
  question: "Place points on the boundary of a square and maximize the smallest distance between any two chosen points.",
  approaches: [
    { name: "Binary search on distance", intuition: "Check whether k points with at least distance d exist, and search over d.", time: "O(log m) checks", space: "O(n)" },
  ],
  examples: [
    { label: 'Two corners', input: '{"side":2,"points":[[0,0],[2,2]],"k":2}' },
    { label: 'Four corners', input: '{"side":2,"points":[[0,0],[0,2],[2,0],[2,2]],"k":4}' },
    { label: 'Single unit square pair', input: '{"side":1,"points":[[0,0],[1,0]],"k":2}' },
    { label: 'Collinear edge tie', input: '{"side":3,"points":[[0,0],[0,1],[0,2]],"k":2}' },
    { label: 'Largest square, eight points', input: '{"side":10,"points":[[0,0],[10,0],[0,10],[10,10],[5,0],[0,5],[10,5],[5,10]],"k":8}' },
    { label: 'Long run: 8 points', input: '{"side":10,"points":[[0,0],[10,0],[0,10],[10,10],[3,0],[0,7],[10,4],[6,10]],"k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Boundary points" length={run.input.points.length}
      valueAt={i => `(${run.input.points[i][0]}, ${run.input.points[i][1]})`}
      roleAt={i => (step.witness.includes(i) ? 'chosen' : '')} />
    <output aria-label="Status">{`Search range ${step.lo} to ${step.hi} over the candidates. ${step.message}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SquareSpread() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>If k points can be chosen with every pair at least d apart, then a smaller d also works. That monotone property allows binary search over the distances.</p>
    <p>The answer is always one of the pairwise Manhattan distances, so the search runs over that sorted list.</p>
  </>} />
}
