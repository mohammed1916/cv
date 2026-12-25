import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import XorPrefixView from './XorPrefixView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '3632',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with nums and k (e.g. {"nums":[1,2,3],"k":2})',
  url: 'https://leetcode.com/problems/subarrays-with-xor-at-least-k/',
  complexity: 'O(n²) time and O(n) space for n numbers, comparing every pair of prefixes. The visualization caps nums at 12 values from 0 to 15 and k at 31; the official bounds are not verified here.',
  question: "Count subarrays whose XOR is at least k.",
  approaches: [
    { name: "Compare all prefix pairs", intuition: "Compare every pair of prefix XOR values and count pairs whose XOR reaches k.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Small array', input: '{"nums":[1,2,3],"k":2}' },
    { label: 'Pair of large values', input: '{"nums":[8,4],"k":12}' },
    { label: 'Nothing reaches k', input: '{"nums":[1,2],"k":4}' },
    { label: 'One value, k of zero', input: '{"nums":[0],"k":0}' },
    { label: 'Equal values', input: '{"nums":[3,3,3,3],"k":3}' },
    { label: 'Largest values and k', input: '{"nums":[15,15,15,15,15,15,15,15,15,15,15,15],"k":31}' },
    { label: 'Long run: 12 items', input: '{"nums":[11,6,8,12,12,7,5,3,5,2,3,8],"k":7}' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <XorPrefixView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem3632Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderStateVisual}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
