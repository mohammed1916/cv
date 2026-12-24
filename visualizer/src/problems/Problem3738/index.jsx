import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Runs', description: 'Measure the longest non-decreasing run that ends at, or starts at, each position.' },
    { id: 'scan', label: 'Change one', description: 'Replace the value at this position and join the runs on either side.' },
    { id: 'done', label: 'Complete', description: 'Report the longest subarray after at most one change.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of integers from -20 to 20 (JSON)',
  url: 'https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/',
  complexity: 'O(n) time and O(n) space. The visualization caps the array at 14 values.',
  question: "Find the longest non-decreasing subarray after replacing at most one element of the array.",
  approaches: [
    { name: "Left and right runs joined at a gap", intuition: "Measure the non-decreasing run ending at each index and the run starting after it, then join them across one replaced value.", time: "O(n)", space: "O(n)" },
    { name: "Sliding window with one allowed break", intuition: "Grow a window while it has at most one place where the order drops.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed sign values', input: '[-20,15,0,7]' },
    { label: 'Example 2', input: '[1,3,2,4]' },
    { label: 'Single value', input: '[5]' },
    { label: 'Equal values', input: '[2,2,2]' },
    { label: 'Extreme values', input: '[20,-20,20,-20]' },
    { label: 'Long run: 14 values', input: '[4,20,-1,-7,-14,-6,-13,-13,1,5,-20,11,2,3]' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.length} valueAt={index => run.input[index]}
      active={step.index < run.input.length ? step.index : -1} roleAt={index => (step.index >= 0 && index === step.index ? 'changed' : '')} />
    <output aria-label="Best">{`Best so far: ${step.best}`}</output>
  </>

const renderReasoning = () => <>
    <p>Without a change, a subarray is a run of non-decreasing values. One replaced value can join two runs, but only if the values on both sides of it can fit in order.</p>
    <p>The replaced value can be any integer, so it fits between its neighbours exactly when the left neighbour is at most the right neighbour.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function LongestAfterOneChange() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
