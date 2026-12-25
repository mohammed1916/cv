import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty heap', description: 'Start with an empty heap.' },
    { id: 'add', label: 'Add', description: 'Add the new obstacle distance.' },
    { id: 'trim', label: 'Trim', description: 'Drop the largest distance when more than k are kept.' },
    { id: 'answer', label: 'Answer', description: 'Read the kth nearest distance, or -1.' },
    { id: 'done', label: 'Complete', description: 'Report all answers.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with queries ([x, y] points) and k (JSON)',
  url: 'https://leetcode.com/problems/k-th-nearest-obstacle-queries/',
  complexity: 'O(q log k) time for q queries. The visualization caps the input at 8 queries.',
  question: "Answer queries about the k-th nearest obstacle to the origin after each insertion.",
  approaches: [
    { name: "Sorted distances and selection", intuition: "Keep the distances in order and read the k-th entry for each query.", time: "O(q log k)", space: "O(q)" },
  ],
  examples: [
    { label: 'Points spread both ways', input: '{"queries":[[-6,9],[0,0],[10,-3]],"k":4}' },
    { label: 'Two points, k one', input: '{"queries":[[7,-7],[-2,8]],"k":1}' },
    { label: 'Single point', input: '{"queries":[[0,0]],"k":1}' },
    { label: 'Equal distances tie', input: '{"queries":[[1,1],[-1,-1],[1,-1]],"k":2}' },
    { label: 'Corners of the range', input: '{"queries":[[10,10],[-10,-10],[10,-10],[-10,10]],"k":4}' },
    { label: 'Long run: eight generated points', input: '{"queries":[[4,0],[-7,2],[7,-4],[-2,0],[1,2],[7,10],[3,1],[-1,-7]],"k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Answers so far" length={step.answers.length} valueAt={i => step.answers[i]}
      active={step.current} roleAt={i => `query ${i + 1}`} />
    <output aria-label="Heap">{`Max-heap (largest on top): [${step.heap.join(', ')}]${step.distance === null ? '' : `, new distance ${step.distance}`}`}</output>
    <p>{`Queries: ${run.input.queries.map(([x, y]) => `(${x}, ${y})`).join(' ')}`}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KthNearestObstacles() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The kth nearest obstacle is the kth smallest Manhattan distance. A max-heap holding the k smallest distances keeps its largest on top, so the answer is read in constant time.</p>
    <p>When a new distance arrives, it joins the heap, and if the heap grows past k the largest is dropped.</p>
  </>} />
}
