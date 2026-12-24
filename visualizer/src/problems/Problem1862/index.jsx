import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Prefix counts', description: 'Count how many numbers are at most each value.' },
    { id: 'divide', label: 'Divide', description: 'Use one number as the divisor and count the blocks of quotients.' },
    { id: 'done', label: 'Complete', description: 'Report the sum modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums, 1 to 20 integers from 1 to 100, for example {"nums":[2,5,9]}',
  url: 'https://leetcode.com/problems/sum-of-floored-pairs/',
  complexity: 'O(M log M) time for largest value M. The visualization caps values at 100.',
  question: "Sum the floor of every quotient of two numbers taken from the array, counting ordered pairs and repeats.",
  approaches: [
    { name: "Count values then sum multiples", intuition: "Count each value, then for each distinct divisor add its contribution to every multiple using prefix counts.", time: "O(M log M)", space: "O(M)" },
    { name: "Pairwise division", intuition: "Divide every ordered pair directly and add the floors.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,5,9]}' },
    { label: 'Equal values', input: '{"nums":[7,7,7,7,7,7,7]}' },
  { label: 'Single number', input: "{\"nums\":[7]}" },
  { label: 'Largest values', input: "{\"nums\":[100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100,100]}" },
  { label: 'Mixed extremes', input: "{\"nums\":[1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100,1,100]}" },
  { label: 'Long run: 20 numbers', input: "{\"nums\":[66,67,85,22,43,82,14,14,54,44,27,10,32,49,67,18,90,9,51,32]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Divisors, one per position" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index ?? -1} />
    <output aria-label="Running sum">{`Added by this divisor: ${step.added}. Running sum: ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FloredPairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>For a fixed divisor d, the quotient is k for every number in the block from k times d up to just below (k plus 1) times d.</p>
    <p>Prefix counts give the size of each block in one lookup, so the total is a sum over blocks rather than over every pair.</p>
  </>} />
}
