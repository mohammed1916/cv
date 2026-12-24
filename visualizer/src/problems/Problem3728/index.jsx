import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Prefix sums', description: 'Build prefix sums of nums.' },
    { id: 'record', label: 'Record left', description: 'Store a left end that is at least two positions back.' },
    { id: 'match', label: 'Match right', description: 'Count the stored left ends that match this right end.' },
    { id: 'done', label: 'Complete', description: 'Report the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums, for example {"nums":[9,3,3,3,9]}',
  url: 'https://leetcode.com/problems/stable-subarrays-with-equal-boundary-and-interior-sum/',
  complexity: 'O(n) expected time with a hash map. The visualization caps the array at 12 values.',
  question: "Count stable subarrays whose boundary values equal their interior sum.",
  approaches: [
    { name: "Prefix sums with a hash map", intuition: "Record prefix sums with a hash map and count matching right boundaries.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[9,3,3,3,9]}' },
    { label: 'Example 3', input: '{"nums":[-4,4,0,0,-8,-4]}' },
    { label: 'Minimum length tie', input: '{"nums":[1,1,1]}' },
    { label: 'Zeros', input: '{"nums":[0,0,0,0]}' },
    { label: 'Largest values allowed', input: '{"nums":[1000000000,-1000000000,1000000000]}' },
    { label: 'Long run: 12 values', input: '{"nums":[50,45,-23,-46,30,-35,-45,-28,3,39,1,-7]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} />
    <output aria-label="Key">{`Key: ${step.key || '(none)'}. Stable subarrays so far: ${step.total}`}</output>
  </>

const renderReasoning = () => <>
    <p>A subarray is stable when its endpoints both equal the sum strictly inside. Write the inside sum as a difference of prefix sums.</p>
    <p>For each right end, the matching left ends are found in a hash map keyed by value and prefix sum, so every right end is handled in constant expected time.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function StableSubarrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
