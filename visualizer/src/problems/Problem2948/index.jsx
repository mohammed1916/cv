import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Order the indices by value.' },
    { id: 'collect', label: 'Group', description: 'Values within the limit of their neighbour share a group.' },
    { id: 'write', label: 'Write', description: 'Write the group values back in ascending order.' },
    { id: 'done', label: 'Result', description: 'The smallest reachable array.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"nums": [9,3,7,4,8], "limit": 2}',
  url: 'https://leetcode.com/problems/make-lexicographically-smallest-array-by-swapping-elements/',
  complexity: 'O(n log n) time for sorting and grouping, O(n) extra space. The visualization caps the array at 10 values.',
  question: "Rearrange values by swapping elements whose values differ by at most a limit, to get the lexicographically smallest array.",
  approaches: [
    { name: "Sorted groups of close values", intuition: "Sort indices by value, split them into groups where neighbouring values are within the limit, and place each group's values in sorted index order.", time: "O(n log n)", space: "O(n)" },
    { name: "Union-find over sorted neighbours", intuition: "Union neighbouring sorted values within the limit, then sort the values inside each component.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two groups', input: '{"nums":[9,3,7,4,8],"limit":2}' },
    { label: 'One chain', input: '{"nums":[4,12,9,2],"limit":5}' },
    { label: 'Single value', input: '{"nums":[7],"limit":0}' },
    { label: 'Equal values', input: '{"nums":[5,5,5],"limit":0}' },
    { label: 'Extremes near limit', input: '{"nums":[50,1,50,1,50,1,50,1,50,1],"limit":49}' },
    { label: 'Long run: 10 values', input: '{"nums":[30,38,3,3,46,6,8,47,8,22],"limit":12}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Original values" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={-1}
      roleAt={i => (step.group.includes(i) ? `group ${step.groupId}` : '')} />
    <IndexedSequence label="Current array" length={step.result.length} valueAt={i => step.result[i]} active={-1}
      roleAt={i => (step.group.includes(i) ? 'written' : '')} />
    <p role="status" style={{ color: 'var(--text)' }}>{step.message}</p>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function LexicographicallySmallestArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Two indices can trade values when their values differ by at most the limit, directly or through a chain. Each chain forms a group, and a group's values can be placed in any of its positions.</p>
    <p>Writing the sorted values of a group into its sorted positions gives the smallest array the group allows.</p>
  </>} />
}
