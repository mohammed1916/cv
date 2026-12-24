import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Put the numbers in ascending order.' },
    { id: 'gap', label: 'Neighbour gap', description: 'Measure the difference between two neighbouring values.' },
    { id: 'better', label: 'Smaller gap', description: 'This gap beats the best one so far.' },
    { id: 'done', label: 'Complete', description: 'The smallest neighbour gap is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (2 to 12 positive integers)',
  url: 'https://leetcode.com/problems/find-the-value-of-the-partition/',
  complexity: 'O(n log n) time for the sort, O(n) extra space for the sorted copy.',
  question: "Given an array, partition it into two non-empty parts and minimize the difference between the largest of one and the smallest of the other.",
  approaches: [
    { name: "Sort then adjacent gaps", intuition: "After sorting, the best split is between two adjacent values, so check each gap.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[7,20,11,9]}' },
    { label: 'Example 2', input: '{"nums":[90,4,15,23]}' },
    { label: 'Two equal values', input: '{"nums":[5,5]}' },
    { label: 'All ones', input: '{"nums":[1,1,1]}' },
    { label: 'Largest values', input: '{"nums":[1000,999,1000,1000,998,1000,1000,1000,1000,1000,1000,1000]}' },
    { label: 'Long run: 12 numbers', input: '{"nums":[910,491,956,585,322,79,144,453,998,267,316,937]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const pair = step.i >= 1 ? [step.i - 1, step.i] : []
    return <>
      <IndexedSequence label="Sorted numbers" length={run.sorted.length} valueAt={i => run.sorted[i]} active={step.i}
        roleAt={i => (pair.includes(i) ? 'pair' : '')} />
      <output aria-label="Best gap">{`Best gap so far: ${step.best ?? 'none yet'}`}</output>
    </>
  }

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FindValueOfPartition() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The split that minimises max(nums1) - min(nums2) puts a boundary between two neighbouring sorted values.</p>
    <p>So checking every neighbouring pair after sorting is enough.</p>
  </>} />
}
