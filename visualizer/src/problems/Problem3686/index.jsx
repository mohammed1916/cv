import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No subsequences are counted yet.' },
    { id: 'add', label: 'Add value', description: 'Count the subsequences that gain this value.' },
    { id: 'done', label: 'Complete', description: 'Sum all counts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers from 1 to 100000 (JSON, up to 12 values)',
  url: 'https://leetcode.com/problems/number-of-stable-subsequences/',
  complexity: 'O(n) time and O(1) space. The visualization caps the array at 12 values.',
  question: "Count the stable subsequences of an array.",
  approaches: [
    { name: "Single pass count", intuition: "Scan the array once and add each value's contribution to the count of stable subsequences.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Extremes at both ends', input: '[100000,1,50,7]' },
    { label: 'Twelve nines', input: '[9,9,9,9,9,9,9,9,9,9,9,9]' },
    { label: 'Single element', input: '[4]' },
    { label: 'Equal values', input: '[2,2,2]' },
    { label: 'Largest values allowed', input: '[100000,1,100000]' },
    { label: 'Long run: 12 values', input: '[76078,91529,77576,69499,99538,30653,39788,48591,87990,66769,45936,52899]' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.length} valueAt={index => run.input[index]} active={step.index}
      roleAt={index => (run.input[index] % 2 === 0 ? 'even' : 'odd')} />
    <output aria-label="Counts">{`Run 1 (odd, even): ${step.run1.join(', ')}. Run 2 (odd, even): ${step.run2.join(', ')}. Total: ${step.total}`}</output>
  </>

const renderReasoning = () => <>
    <p>A subsequence is stable unless its last three elements share a parity, so only the length of the trailing same-parity run matters: one or two.</p>
    <p>Each new value either starts a subsequence, extends a subsequence ending in the other parity, or extends a run of one of the same parity into a run of two.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function StableSubsequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
