import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'convert', label: 'Binary', description: 'Write each number in binary.' },
    { id: 'order', label: 'Order', description: 'Place each piece where its join reads largest.' },
    { id: 'join', label: 'Join', description: 'Concatenate the ordered pieces.' },
    { id: 'done', label: 'Complete', description: 'Read the joined string as a value.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of exactly 3 integers from 1 to 127 (JSON)',
  url: 'https://leetcode.com/problems/maximum-possible-number-by-binary-concatenation/',
  complexity: 'O(1) for three numbers. The sort compares strings of at most 21 bits.',
  question: "Concatenate three binary numbers in some order to get the largest possible value.",
  approaches: [
    { name: "Sort by concatenation order", intuition: "Sort the binary strings so that a comes before b when a plus b is larger than b plus a, then join them.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three distinct values', input: '[100,27,6]' },
    { label: 'Example 2', input: '[1,1,1]' },
    { label: 'Largest allowed values', input: '[127,127,127]' },
    { label: 'Mixed digit counts', input: '[9,90,12]' },
    { label: 'Equal values', input: '[6,6,6]' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Binary pieces in order" length={step.ordered.length} valueAt={i => step.ordered[i]} />
    <output aria-label="Joined string">{step.joined ? `Joined: ${step.joined}` : 'Not joined yet'}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BinaryConcatenation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>For two pieces a and b, the order matters only through the two joins a plus b and b plus a, so the better order is the one whose join is larger.</p>
    <p>That comparison is consistent across pieces, so sorting with it gives the largest concatenation.</p>
  </>} />
}
