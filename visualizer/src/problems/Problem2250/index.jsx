import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Buckets', description: 'Create one bucket per height from 0 to 100.' },
    { id: 'bucket', label: 'Bucket rectangles', description: 'Place each rectangle in its height bucket, then sort the buckets.' },
    { id: 'point', label: 'Count point', description: 'Count the lengths that reach the point in every bucket at or above y.' },
    { id: 'done', label: 'Complete', description: 'Return the counts in point order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Rectangles [length, height] and points [x, y] (JSON)',
  url: 'https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/',
  complexity: 'O(R log R + P * H log R) time with H = 101 height buckets. The visualization caps input at 12 rectangles and 12 points.',
  question: "For each point, count how many rectangles contain it.",
  approaches: [
    { name: "Height buckets with binary search", intuition: "Group the rectangles by height, sort each group by length, and use binary search to count the rectangles that reach each point.", time: "O(n log n + q log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three rectangles, two points', input: '{"rectangles":[[5,2],[7,9],[4,4]],"points":[[6,3],[1,10]]}' },
    { label: 'Tiny rectangles, three points', input: '{"rectangles":[[3,8],[1,1]],"points":[[2,2],[9,5],[1,1]]}' },
    { label: 'Single rectangle', input: '{"rectangles":[[1,1]],"points":[[1,0]]}' },
    { label: 'Equal rectangles', input: '{"rectangles":[[5,5],[5,5]],"points":[[5,5],[5,4]]}' },
    { label: 'Long run: twelve rectangles', input: '{"rectangles":[[10,3],[7,9],[2,12],[15,4],[9,9],[3,20],[12,1],[8,6],[1,50],[6,6],[20,2],[4,30]],"points":[[5,2],[9,40],[2,9],[13,1],[11,100],[1,50],[7,7],[20,20],[3,3],[16,8],[8,25],[4,0]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Rectangles placed (length, height)" length={run.input.rectangles.length} active={step.rect}
      valueAt={i => `(${run.input.rectangles[i][0]}, ${run.input.rectangles[i][1]})`} />
    <IndexedSequence label="Points (x, y) and rectangles containing them" length={run.input.points.length} active={step.point}
      valueAt={i => (step.counts[i] === undefined ? `(${run.input.points[i][0]}, ${run.input.points[i][1]})` : step.counts[i])} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountRectanglesContainingPoints() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A rectangle contains a point when the point’s x is at most the length and its y is at most the height. Grouping by height lets each point skip every rectangle that is too short.</p>
  </>} />
}
