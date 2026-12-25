import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import CoordinatePlane from '../../components/shared/CoordinatePlane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Corners', description: 'Try each point as the corner of a rectangle.' },
    { id: 'rectangle', label: 'Right angle', description: 'Two perpendicular arms whose fourth corner is a point.' },
    { id: 'done', label: 'Smallest', description: 'Report the smallest rectangle found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Points (JSON array of [x, y])',
  url: 'https://leetcode.com/problems/minimum-area-rectangle-ii/',
  complexity: 'O(n^3) time with a set lookup. The visualization caps input at 12 points.',
  question: "Find the minimum area of any rectangle, at any rotation, whose corners are among the given points.",
  intuition: "We try each point as a corner with two perpendicular arms, and repeat over every pair until the fourth corner is present; the smallest such rectangle is the answer.",
  approaches: [
    { name: "Shared midpoint and diagonal length", intuition: "Two diagonals of a rectangle share a midpoint and have equal length; group point pairs by these and check the perpendicular corners.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Tilted square', input: '[[1,2],[2,1],[1,0],[0,1]]' },
    { label: 'Axis aligned', input: '[[0,1],[2,1],[1,1],[1,0],[2,0]]' },
    { label: 'Single point', input: '[[0,0]]' },
    { label: 'Diamond around the origin', input: '[[1,0],[0,1],[-1,0],[0,-1]]' },
    { label: 'Corners of the range', input: '[[10,10],[-10,-10],[10,-10],[-10,10]]' },
    { label: 'Long run: 12 points', input: '[[-7,-8],[6,6],[4,2],[-4,0],[-1,6],[7,10],[5,-2],[3,-6],[-8,-9],[1,2],[-6,0],[-10,5]]' },
  ],
}

export default function MinimumAreaRectangleII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Points" length={run.input.length} valueAt={i => run.input[i].join(', ')} />
    <CoordinatePlane title="Corner (active), arms (kept) and closing corner (excluded)" points={[
      ...run.input.map(([x, y]) => ({ x, y, role: '' })),
      ...(step.corner ? [{ x: step.corner[0], y: step.corner[1], label: 'corner', role: 'active' }] : []),
      ...(step.arms ? step.arms.map(([x, y]) => ({ x, y, label: 'arm', role: 'kept' })) : []),
    ]} />
    <output aria-label="Best area">
      {step.best === null ? step.message : `Best so far: ${step.best === Infinity ? 'none' : step.best.toFixed(3)}`}
    </output>
  </>} renderReasoning={() => <>
    <p>Any rectangle has a corner with two perpendicular arms, and the fourth corner is the first arm’s end plus the second arm. Checking every corner and pair of arms finds all rectangles, tilted or not.</p>
    <p>Each rectangle is found several times, once per corner, which does not change the minimum.</p>
  </>} />
}
