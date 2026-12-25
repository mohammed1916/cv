import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'A single number starts a run of length 1 in both directions.' },
    { id: 'step', label: 'Compare', description: 'Compare this number with the one before it.' },
    { id: 'done', label: 'Complete', description: 'Report the longest run.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers 1 to 6 (JSON array, up to 12 entries)',
  url: 'https://leetcode.com/problems/longest-strictly-increasing-or-strictly-decreasing-subarray/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 12 entries.',
  question: "Find the length of the longest subarray that is strictly increasing or strictly decreasing.",
  approaches: [
    { name: "Track two running runs", intuition: "A rise extends the increasing run and resets the decreasing one, and a fall does the reverse.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Five values, repeats', input: '[4,2,6,2,5]' },
    { label: 'Decreasing', input: '[3,2,1]' },
    { label: "Single value", input: "[1]" },
    { label: "Equal values", input: "[3,3,3,3]" },
    { label: "Longest allowed: 12 values", input: "[6,1,6,1,6,1,6,1,6,1,6,1]" },
    { label: "Long run: 12 values", input: "[1,4,3,2,3,4,3,4,1,4,1,2]" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.length} valueAt={i => run.input[i]} active={step.index}
      roleAt={i => (i === step.index && step.index > 0 ? (run.input[i] > run.input[i - 1] ? 'rise' : run.input[i] < run.input[i - 1] ? 'fall' : 'flat') : '')} />
    <p aria-label="Runs">{`Increasing run: ${step.up}; decreasing run: ${step.down}; best: ${step.best}`}</p>
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MonotoneSubarray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the latest pair matters: a rise extends the increasing run and resets the decreasing one, a fall does the reverse, and an equal pair resets both.</p>
  </>} />
}
