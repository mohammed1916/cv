import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The starting list of values.' },
    { id: 'pass', label: 'Pass', description: 'Combine adjacent pairs, alternating min and max.' },
    { id: 'done', label: 'Complete', description: 'Report the single value left.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (power-of-two length)',
  url: 'https://leetcode.com/problems/min-max-game/',
  complexity: 'O(n) time, since each pass halves the list. The visualization caps the list at 32 values.',
  question: "Repeatedly build a new list by taking pairs of values and alternating min and max until a single value remains.",
  approaches: [
    { name: "Iterative halving", intuition: "Each pass halves the list, applying min to even positions and max to odd positions, until one value is left.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: eight values', input: '{"nums":[6,1,9,3,3,2,7,4]}' },
    { label: 'Own: two values', input: '{"nums":[42,7]}' },
    { label: 'Two equal values', input: '{"nums":[4,4]}' },
    { label: 'Equal values, length four', input: '{"nums":[5,5,5,5]}' },
    { label: 'Thirty-two values, extremes', input: '{"nums":[100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1]}' },
    { label: 'Long run: 16 values', input: '{"nums":[15,19,56,84,60,41,46,67,79,86,38,62,91,21,3,39]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label={`List after pass ${step.round}`} length={step.values.length} valueAt={i => step.values[i]}
      active={-1} roleAt={i => (step.values.length > 1 && i % 2 === 1 ? 'max' : step.values.length > 1 ? 'min' : '')} />
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MinMaxGame() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each pass pairs neighbors. Even positions in the new list take the smaller of the pair, odd positions take the larger.</p>
    <p>The list halves every pass, so the last value is the result after log2(n) passes.</p>
  </>} />
}
