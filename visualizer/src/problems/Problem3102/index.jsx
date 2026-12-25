import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Rotate', description: 'Rotate each point to x + y and x - y.' },
    { id: 'remove', label: 'Remove', description: 'Remove one point and read the spread of the rest.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest spread found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with points, a list of [x, y] pairs (JSON)',
  url: 'https://leetcode.com/problems/minimize-manhattan-distances/',
  complexity: 'O(n log n) time for the sorts and O(1) per removal. The visualization caps input at 8 points.',
  question: "Remove one point, then find the smallest possible largest Manhattan distance among the remaining points, over all choices.",
  approaches: [
    { name: "Rotate coordinates and track extremes", intuition: "Manhattan distance equals the larger of the spreads of x plus y and x minus y, so only the two extremes of each list matter.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"points":[[3,10],[5,15],[10,2],[4,4]]}' },
    { label: 'Three points', input: '{"points":[[0,0],[1,0],[5,0]]}' },
    { label: "Three points on one line", input: "{\"points\":[[0,0],[0,1],[0,2]]}" },
    { label: "Equal coordinates on one axis", input: "{\"points\":[[1,1],[1,2],[2,1]]}" },
    { label: "Extreme corners, 8 points", input: "{\"points\":[[-20,-20],[20,20],[-20,20],[20,-20],[0,0],[20,0],[-20,0],[0,20]]}" },
    { label: "Long run: 8 points", input: "{\"points\":[[-20,11],[-11,-11],[18,-2],[-14,7],[-11,-3],[-11,9],[-4,12],[13,20]]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Points (removed point is marked)" length={run.input.points.length}
      valueAt={i => `(${run.input.points[i][0]}, ${run.input.points[i][1]})`}
      active={Math.max(0, step.removed)} roleAt={i => (i === step.removed ? 'removed' : '')} />
    <output aria-label="Best spread">{`Spread after removal: ${step.distance ?? '-'}; best so far: ${step.best ?? '-'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimizeManhattan() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Manhattan distance |dx| + |dy| equals the larger of |ds| and |dt| when s = x + y and t = x - y, so the maximum distance is the larger spread of s and t.</p>
    <p>Removing one point changes the spread only if it was an extreme, so the two extremes of each list are enough.</p>
  </>} />
}
