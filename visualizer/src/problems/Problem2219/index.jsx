import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import SumScoreView from './SumScoreView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2219',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer array as JSON (e.g. [4,3,-2,5])',
  url: 'https://leetcode.com/problems/maximum-sum-score-of-array/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the array at 12 values with magnitude up to 100.',
  question: "Find the largest sum score over all positions, where the score at a position is the larger of its prefix sum and its suffix sum.",
  approaches: [
    { name: "Prefix and suffix sums", intuition: "Build prefix and suffix sums and take the larger of the two at each index.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed signs', input: '[2,-5,4,1]' },
    { label: 'Two values', input: '[6,-6]' },
    { label: 'All negative', input: '[-3,-1,-2]' },
    { label: 'Single zero', input: '[0]' },
    { label: 'Extreme values', input: '[100,-100,100,-100,100,-100,100,-100,100,-100,100,-100]' },
    { label: 'Long run: 12 values', input: '[17,-42,8,-3,25,-61,4,-19,33,-7,50,-28]' },
  ],
}

const renderVisualStep = ({ run, step }) => <SumScoreView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2219Visualizer() {
  return (
    <GuidedProblemWorkspace edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
