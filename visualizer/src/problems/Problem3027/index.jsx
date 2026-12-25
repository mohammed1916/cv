import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import CoordinatePlane from '../../components/shared/CoordinatePlane'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Order the points by column, then by height descending.' },
    { id: 'row', label: 'Sweep', description: 'Alice stays put while later points are checked.' },
    { id: 'above', label: 'Above', description: 'This point is higher than Alice.' },
    { id: 'count', label: 'Count', description: 'No earlier point blocks this fence.' },
    { id: 'block', label: 'Blocked', description: 'An earlier point blocks this fence.' },
    { id: 'done', label: 'Result', description: 'Total valid pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of 2 to 12 distinct points [x, y] with coordinates 0 to 50 in this trace',
  url: 'https://leetcode.com/problems/find-the-number-of-ways-to-place-people-ii/',
  complexity: 'O(n^2) after sorting: each Alice point sweeps the points after it once, keeping the highest blocker seen so far.',
  question: "Count the pairs of points that form a valid placement when a rectangle must not contain other points.",
  approaches: [
    { name: "Sort then scan with a blocker", intuition: "Sort points and count pairs while tracking the highest point seen so far that blocks the rectangle.", time: "O(n^2)", space: "O(1)" },
    { name: "Brute force check", intuition: "Test each pair against every other point.", time: "O(n^3)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '[[3,1],[1,4],[5,2],[2,2]]' },
    { label: 'Example 2', input: '[[0,5],[4,4],[2,0]]' },
    { label: 'Two points', input: '[[1,2],[3,0]]' },
    { label: 'Shared column', input: '[[2,5],[2,1],[2,3]]' },
    { label: 'Shared row', input: '[[0,4],[3,4],[6,4]]' },
    { label: 'Corners and centre', input: '[[0,50],[50,0],[0,0],[50,50],[25,25]]' },
    { label: 'Long run: 12 points', input: '[[7,14],[37,17],[21,38],[48,42],[0,13],[44,1],[20,18],[22,26],[11,49],[13,28],[0,10],[38,27]]' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <CoordinatePlane title="Points and the fence" points={run.input.map(([x, y]) => {
      const isA = step.a && step.a[0] === x && step.a[1] === y
      const isB = step.b && step.b[0] === x && step.b[1] === y
      const blocks = step.a && step.b && !isA && !isB && x >= step.a[0] && x <= step.b[0] && y >= step.b[1] && y <= step.a[1]
      return { x, y, label: `${x},${y}`, role: isA || isB ? 'active' : blocks ? 'excluded' : 'kept' }
    })} rects={step.a && step.b ? [{ x1: step.a[0], y1: step.b[1], x2: step.b[0], y2: step.a[1], label: 'fence', role: step.phase === 'block' ? 'excluded' : 'active' }] : []} />
    <output aria-label="Pair being checked">{step.a ? `Alice = (${step.a[0]}, ${step.a[1]})${step.b ? `, Bob = (${step.b[0]}, ${step.b[1]})` : ''}, highest blocker = ${step.topBlock === -Infinity ? 'none' : step.topBlock}` : 'no pair yet'}</output>
    <output aria-label="Valid pairs">{`valid pairs: ${step.count} of ${run.input.length} points`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function PlacePeopleII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Sorting by column means that when Bob is checked, every blocker that could sit inside Alice's fence has already been seen.</p>
    <p>Only the highest such blocker matters: Bob's height must be strictly above it to leave the fence empty.</p>
  </>} />
}
