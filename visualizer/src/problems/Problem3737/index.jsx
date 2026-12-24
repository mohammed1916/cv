import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Balance', description: 'Start the balance at zero for the empty prefix.' },
    { id: 'end', label: 'End', description: 'Count the earlier prefixes that have a smaller balance.' },
    { id: 'done', label: 'Complete', description: 'Report the number of majority subarrays.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with nums (1 to 12 integers from 0 to 3) and target (0 to 3)',
  url: 'https://leetcode.com/problems/count-subarrays-with-majority-element-i/',
  complexity: 'O(n^2) time for this visualization. The visualization caps input at 12 numbers.',
  question: "Count subarrays in which the target value appears more than half the time.",
  approaches: [
    { name: "Prefix balance pairs", intuition: "Map the target to +1 and every other value to -1, then count pairs of prefix sums whose difference is positive.", time: "O(n^2)", space: "O(n)" },
    { name: "Prefix balance with a counting structure", intuition: "Keep counts of earlier prefix balances so each new prefix is matched in logarithmic time.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five values, target three', input: '{"nums":[0,2,3,1,3],"target":3}' },
    { label: 'Example 2', input: '{"nums":[1,1,1,1],"target":2}' },
    { label: 'Single zero', input: '{"nums":[0],"target":0}' },
    { label: 'Equal values tie', input: '{"nums":[2,2,2],"target":2}' },
    { label: 'Largest values allowed', input: '{"nums":[3,3,3,3,3,3,3,3,3,3,3,3],"target":3}' },
    { label: 'Long run: 12 values', input: '{"nums":[0,3,2,1,0,3,2,1,0,3,2,1],"target":1}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index}
      roleAt={index => run.input.nums[index] === run.input.target ? 'target' : ''} />
    <output aria-label="Balances">{`Balance after each prefix: ${step.prefix.join(', ')}`}</output>
    <output aria-label="Count">{`Majority subarrays so far: ${step.count}`}</output>
  </>

const renderReasoning = () => <>
    <p>Give the target value +1 and every other value -1. A subarray has the target as a strict majority exactly when its balance is positive.</p>
    <p>A subarray balance is the difference of two prefix balances, so each end counts the earlier prefixes that are lower.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CountMajoritySubarraysOne() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
