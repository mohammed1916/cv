import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1998',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Positive integers (JSON)',
  url: 'https://leetcode.com/problems/gcd-sort-of-an-array/',
  complexity: 'Factorisation by trial division plus near-constant union-find operations on the primes.',
  question: "Decide whether an array can be sorted by swapping elements whose values share a common divisor greater than one.",
  approaches: [
    { name: "Union-find over prime factors", intuition: "Connect each value to its prime factors, then check that sorted positions lie in the same component.", time: "O(n log V)", space: "O(V)" },
  ],
  examples: [
    { label: 'Shared factor', input: '[6,9,4,8]' },
    { label: 'Isolated one', input: '[1,3,2]' },
    { label: 'Mixed', input: '[12,18,5,25,15]' },
  ],
}

export default function GcdSortOfArray() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps} renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ step }) => {
    const { nums, sorted, index, groups } = step.snapshot
    const targetValues = sorted ?? []
    return <>
      <IndexedSequence
        label="Original array"
        length={nums.length}
        active={index >= 0 ? index : -1}
        valueAt={i => nums[i]}
      />
      <p>Groups formed by shared primes: {groups.length ? groups.map(g => `{${g.join(', ')}}`).join('  ') : 'none (values with no shared prime cannot move)'}</p>
      {targetValues.length > 0 && <p>Target order: {targetValues.join(', ')}</p>}
    </>
  }} renderReasoning={() => <p>Two values can swap only when they share a prime factor, directly or through a chain. Each position must receive a value from its own group, so the group sums must match in order.</p>} />
}
