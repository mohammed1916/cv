import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import CoordinatePlane from '../../components/shared/CoordinatePlane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the best area to -1 (none found).' },
    { id: 'pair', label: 'Pair', description: 'Check whether the other two corners exist.' },
    { id: 'blocked', label: 'Blocked', description: 'Another point lies on or inside the rectangle.' },
    { id: 'accept', label: 'Accept', description: 'The rectangle is empty; compare its area.' },
    { id: 'done', label: 'Complete', description: 'Report the largest empty rectangle.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Points as JSON [[x, y], ...] (0 to 10)',
  url: 'https://leetcode.com/problems/maximum-area-rectangle-with-point-constraints-i/',
  complexity: 'O(n^3) time for n points, O(n) extra space. The visualization caps input at 10 points.',
  question: "Find the largest axis-aligned rectangle that can be formed by four points, with no other point on its border or inside.",
  approaches: [
    { name: "Check every pair of diagonal points", intuition: "Use each pair of points as a diagonal, check whether the other two corners exist, and test the rectangle.", time: "O(n^3)", space: "O(n)" },
  ],
  examples: [
    { label: 'Square', input: '[[1,1],[1,3],[3,1],[3,3]]' },
    { label: 'Interior point', input: '[[1,1],[1,3],[3,1],[3,3],[2,2]]' },
    { label: 'Single point', input: '[[4,6]]' },
    { label: 'Collinear diagonal', input: '[[1,1],[2,2],[3,3]]' },
    { label: 'Opposite corners', input: '[[0,0],[10,10]]' },
    { label: 'Long run: 10 points', input: '[[7,8],[7,9],[7,0],[0,6],[2,9],[2,7],[9,7],[0,10],[2,3],[6,5]]' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const points = run.input.map(([x, y]) => {
      const isCorner = step.pair && step.pair.some(([a, b]) => a === x && b === y)
      const isBlocker = step.blocked && step.blocked[0] === x && step.blocked[1] === y
      return { x, y, role: isBlocker ? 'excluded' : isCorner ? 'active' : undefined }
    })
    const rects = step.pair ? [{
      x1: Math.min(step.pair[0][0], step.pair[1][0]), y1: Math.min(step.pair[0][1], step.pair[1][1]),
      x2: Math.max(step.pair[0][0], step.pair[1][0]), y2: Math.max(step.pair[0][1], step.pair[1][1]),
      role: step.phase === 'accept' ? 'active' : undefined,
    }] : []
    return <>
      <CoordinatePlane title="Points and candidate rectangle" points={points} rects={rects} />
      <output aria-label="Best area">{`Best area so far: ${step.best}`}</output>
    </>
  }


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxRectangleIPointConstraints() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>An empty rectangle is fixed by two opposite corners. Its other two corners must be points, and no other point may sit on or inside its border.</p>
    <p>Checking every pair of points as opposite corners covers every candidate rectangle exactly once.</p>
  </>} />
}
