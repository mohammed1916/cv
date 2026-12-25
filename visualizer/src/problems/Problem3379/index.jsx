import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty result', description: 'Start with an empty result list.' },
    { id: 'move', label: 'Move', description: 'Move each index by its value and copy the value found there.' },
    { id: 'done', label: 'Return', description: 'Return the transformed array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Circular array (JSON array of 1 to 12 integers from -100 to 100)',
  url: 'https://leetcode.com/problems/transformed-array/',
  complexity: 'O(n) time and O(n) space. Each move uses one modulo operation.',
  question: "Build a transformed array by moving each value a set number of steps around the circle.",
  approaches: [
    { name: "Index arithmetic per element", intuition: "For each index, compute the target index with a modulo and copy the value found there.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed signs', input: '[-30,14,0,-8,55]' },
    { label: 'Extremes and one', input: '[100,-100,1]' },
    { label: 'Single zero', input: '[0]' },
    { label: 'Equal values', input: '[5,5,5,5]' },
    { label: 'Largest magnitudes', input: '[100,-100]' },
    { label: 'Long run: 12 values', input: '[-65,-51,20,29,56,62,15,15,20,18,94,-73]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Input values" length={run.input.length} valueAt={i => run.input[i]} active={step.index} />
    <IndexedSequence label="Result so far" length={run.input.length}
      valueAt={i => (i < step.result.length ? step.result[i] : '')} active={step.result.length - 1} />
    <output aria-label="Move state">{step.message}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TransformedArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A positive value moves right and a negative value moves left, and the array wraps around like a circle.</p>
    <p>Adding the value to the index and taking the remainder modulo the length, then adding the length back for negatives, gives the landing index.</p>
    <p>A zero value lands on its own index, so the result copies it unchanged.</p>
  </>} />
}
