import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import CoordinatePlane from '../../components/shared/CoordinatePlane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The first segment needs one line.' },
    { id: 'turn', label: 'Check point', description: 'Compare the slopes on either side of a point.' },
    { id: 'done', label: 'Complete', description: 'Report the number of lines.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Points as JSON [[day, price], ...] (1 to 20, distinct days)',
  url: 'https://leetcode.com/problems/minimum-lines-to-represent-a-line-chart/',
  complexity: 'O(n log n) time from the sort, O(1) extra space. The visualization caps input at 10 points.',
  question: "Given points sorted by x, count the fewest straight segments needed to connect them into a line chart.",
  approaches: [
    { name: "Compare slopes by cross product", intuition: "Walk the sorted points and start a new segment only when the slope changes, checked with cross multiplication to avoid division.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Four days', input: '[[3,5],[1,9],[6,2],[4,7]]' },
    { label: 'Collinear', input: '[[3,4],[1,2],[7,8],[2,3]]' },
    { label: 'Single point', input: '[[3,9]]' },
    { label: 'Equal prices', input: '[[1,5],[2,5],[3,5]]' },
    { label: 'Ten alternating extremes', input: '[[1,20],[2,1],[3,20],[4,1],[5,20],[6,1],[7,20],[8,1],[9,20],[10,1]]' },
    { label: 'Long run: 10 points', input: '[[17,15],[6,5],[1,17],[16,11],[13,6],[12,5],[3,1],[20,6],[15,19],[9,17]]' },
  ],
}

const renderVisualStep = ({ step }) => {
    const sorted = step.sorted
    const triple = step.index === null ? [] : [step.index - 1, step.index, step.index + 1]
    const points = sorted.map(([x, y], i) => ({ x, y, label: `${i}`, role: triple.includes(i) ? 'active' : undefined }))
    return <>
      <CoordinatePlane title="Points sorted by day" points={points} />
      <output aria-label="Lines">{`Lines so far: ${step.lines}`}</output>
      <p>{step.message}</p>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumLinesLineChart() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A straight segment is a run of points with equal slopes. Two neighbouring segments with different slopes need two lines.</p>
    <p>Slopes are compared by cross multiplication, so no division or rounding is involved.</p>
  </>} />
}
