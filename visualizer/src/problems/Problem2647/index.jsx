import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import TriangleView from './TriangleView'
import { buildTrace, code, parseInput, phases, python } from './algorithm'

const definition = {
  number: '2647',
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, the side length (1 to 12 here)',
  url: 'https://leetcode.com/problems/color-the-triangle-red/',
  complexity: 'Listing the seeds takes O(n²) time. The sweeps are shown only to prove the seeds work and cost at most O(n⁴). The official limit on n is 1000; the drawing caps n at 12.',
  question: "Given a triangle of integers, color cells red so the rule holds, then return the number of ways to do so, and show the seeds that work.",
  approaches: [
    { name: "Enumerate seeds then sweep", intuition: "Find starting cells that can color the triangle, then sweep outward to fill the rest.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Side 6', input: '{"n":6}' },
    { label: 'Single cell', input: '{"n":1}' },
    { label: 'Side 9', input: '{"n":9}' },
    { label: 'Side 2', input: '{"n":2}' },
    { label: 'Side 11', input: '{"n":11}' },
    { label: 'Largest side: 12', input: '{"n":12}' },
  ],
}

const renderVisual = ({ run, step }) => <TriangleView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ColorTheTriangleRed() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The spreading rule never lets a cell with fewer than two neighbours fill in, so the apex and both bottom corners must be seeded. Upward cells on the bottom row have only two neighbours, which makes them expensive to reach and cheap to seed.</p>
    <p>Reading upward from the bottom row, the seeding repeats every four rows. A row of upward seeds fills its own row. A lone seed in the next row then spreads sideways, because every upward cell there already touches a red cell below. The next two rows work the same way, with the left-corner seed releasing the last gap.</p>
    <p>The sweeps then run the rule for real, so you can watch white cells reach a count of 2 and flip. The rule is a pattern, not a formula derived step by step: the test suite checks minimality by trying every smaller starting set for small sizes.</p>
  </>} />
}
