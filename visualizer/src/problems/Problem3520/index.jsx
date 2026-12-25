import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import GapThresholdView from './GapThresholdView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '3520',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums and k',
  url: 'https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/',
  complexity: 'O(n^2 log V) time for n values with value range V: the threshold is binary searched and each probe scans all pairs. O(1) extra space. The visualization caps nums at 8 values.',
  question: "Find the smallest threshold for which the number of value pairs within a gap limit reaches a target.",
  approaches: [
    { name: "Binary search over the threshold", intuition: "Binary search the threshold and count qualifying pairs at each step.", time: "O(n^2 log V)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two thresholds', input: '{"nums":[5,1,4,2],"k":3}' },
    { label: 'Not enough pairs', input: '{"nums":[1,2,3],"k":1}' },
    { label: 'Wide gaps', input: '{"nums":[9,-6,3,0],"k":4}' },
    { label: 'Two values', input: '{"nums":[4,-4],"k":1}' },
    { label: 'Equal values', input: '{"nums":[3,3,3,3],"k":2}' },
    { label: 'Extreme values, largest k', input: '{"nums":[9,-9,9,-9,9,-9,9,-9],"k":28}' },
    { label: 'Long run: 8 items', input: '{"nums":[8,7,5,1,-8,5,5,4],"k":7}' },
  ],
}

const renderVisualStep = ({ run, step }) => <GapThresholdView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumThresholdInversionPairsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
