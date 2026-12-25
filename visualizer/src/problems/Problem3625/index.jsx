import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import ParallelSegmentsView from './ParallelSegmentsView'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with points, a list of [x, y] pairs',
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity: 'O(n²) time and space over all pairs of points, with a logarithmic gcd for each pair. The official limit is 500 points; this page draws up to 10.',
  question: "Count trapezoids that can be formed among a set of points using pairs of parallel segments.",
  approaches: [
    { name: "Direction and line tables", intuition: "Group pairs of points by reduced direction and by line offset, then count pairs of segments that share a direction.", time: "O(n^2 log V)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Two rails', input: '{"points":[[0,0],[2,0],[5,0],[1,3],[3,3]]}' },
    { label: 'Parallelogram', input: '{"points":[[0,0],[3,0],[4,2],[1,2]]}' },
    { label: 'Mixed', input: '{"points":[[0,0],[4,0],[1,2],[3,2],[6,1],[2,-2]]}' },
    { label: 'All on one line', input: '{"points":[[0,0],[1,1],[2,2],[3,3]]}' },
    { label: 'Four points, one parallelogram', input: '{"points":[[0,0],[2,0],[0,2],[2,2]]}' },
    { label: 'Equal spacing on a line', input: '{"points":[[-3,0],[0,0],[3,0],[6,0]]}' },
    { label: 'Corners at the limit', input: '{"points":[[-1000,-1000],[1000,-1000],[-1000,1000],[1000,1000]]}' },
    { label: 'Long run: 10 points', input: '{"points":[[908,-262],[-695,-714],[491,875],[276,-677],[592,506],[762,-423],[-227,-814],[-371,543],[646,-750],[-363,918]]}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <ParallelSegmentsView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function CountNumberOfTrapezoidsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Checking every four points is far too slow, so count from the parallel sides instead. Two segments with the same direction on different lines always bound a convex trapezoid, so each such pair of segments is one shape.</p>
    <p>Segments on the same line cannot be paired: their four points would be collinear. That is why segments are grouped by line within each direction, and only pairs across different lines count.</p>
    <p>A parallelogram has two pairs of parallel sides, so it was counted twice and must lose one. Its diagonals are the only pairing that shares a midpoint with different directions, which gives exactly one subtraction per parallelogram.</p>
    <p>Directions are stored as reduced integer pairs and midpoints as coordinate sums, so no floating point rounding can split or merge a group.</p>
  </>} />
}
