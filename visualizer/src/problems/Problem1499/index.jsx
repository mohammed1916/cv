import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No points processed yet.' },
    { id: 'point', label: 'Point j', description: 'Drop stale candidates, pair with the front, then keep this point as a candidate.' },
    { id: 'done', label: 'Complete', description: 'Report the best equation value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"points": [[x, y], ...] (x increasing), "k": 1-10}',
  url: 'https://leetcode.com/problems/max-value-of-equation/',
  complexity: 'O(n) time with a deque of candidate indices, O(n) space. The visualization caps input at 12 points.',
  question: "Maximise y_i + y_j + |x_i - x_j| over pairs with i less than j.",
  approaches: [
    { name: "Monotonic deque", intuition: "Keep candidate points in a deque ordered by y - x and pair each new point with the front.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: four points, k 2', input: '{"points":[[0,4],[3,-2],[4,7],[9,1]],"k":2}' },
    { label: 'Five points, reach five', input: '{"points":[[0,5],[2,-3],[7,4],[8,0],[9,9]],"k":5}' },
    { label: 'Two points', input: '{"points":[[0,0],[1,5]],"k":1}' },
    { label: 'Even spacing', input: '{"points":[[0,0],[2,1],[4,2],[6,3]],"k":2}' },
    { label: 'Coordinate limits', input: '{"points":[[-10,10],[-9,-10],[0,10],[10,-10]],"k":10}' },
    { label: 'Long run: 11 points', input: '{"points":[[-10,-10],[-8,-1],[-6,-2],[-4,1],[-2,10],[0,-3],[2,9],[4,2],[6,-8],[8,1],[10,-6]],"k":2}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const pts = run.input.points
    return <>
      <IndexedSequence label="Points (x, y) with deque marked" length={pts.length} active={step.j ?? -1}
        valueAt={i => `(${pts[i][0]}, ${pts[i][1]})`} roleAt={i => (i === step.j ? 'r' : step.queue[0] === i ? 'l' : step.queue.includes(i) ? 'window' : '')} />
      <output aria-label="Deque">{`Candidates (front first): [${step.queue.join(', ')}]`}</output>
      <p>{step.message}</p>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaxValueOfEquation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>For a fixed j, the value y_i minus x_i is the part of the equation that depends on the earlier point i.</p>
    <p>Candidates with a smaller or equal value and a later index are never better, so the deque keeps them in decreasing order.</p>
  </>} />
}
