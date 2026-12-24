import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Make even', description: 'Double every odd number so each value can be halved.' },
    { id: 'measure', label: 'Measure', description: 'Record the largest minus the smallest.' },
    { id: 'halve', label: 'Halve', description: 'Halve the largest value to shrink the spread.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest deviation found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [...]} with 2 to 8 values from 1 to 20',
  url: 'https://leetcode.com/problems/minimize-deviation-in-array/',
  complexity: 'O(n log n + n log M) time with a max heap, where M is the largest value. The visualization caps input at 8 values.',
  question: "Apply doubling to odd values and halving to even values so the spread between largest and smallest is as small as possible.",
  approaches: [
    { name: "Max heap of halving", intuition: "Double the odd values first, then repeatedly halve the largest value and track the spread.", time: "O(n log n + n log M)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[1,2,3,4]}' },
    { label: 'Example 2', input: '{"nums":[4,1,5,20,3]}' },
    { label: 'Two numbers', input: '{"nums":[1,1]}' },
    { label: 'Equal numbers', input: '{"nums":[3,3,3]}' },
    { label: 'Largest values', input: '{"nums":[20,20,20,20,20,20,20,20]}' },
    { label: 'Long run: 8 numbers', input: '{"nums":[8,5,14,5,20,6,7,13]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Values now" length={step.values.length} valueAt={i => step.values[i]} active={step.picked} />
    <output aria-label="Best deviation">{`Best deviation so far: ${Number.isFinite(step.best) ? step.best : 'none yet'}`}</output>
    <p>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimizeDeviation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A value that is odd cannot be halved, so the start doubles it. Every value then only moves down, and the largest one is the only one whose halving can reduce the spread.</p>
    <p>The loop stops at the first odd largest value, because nothing can lower it further.</p>
  </>} />
}
