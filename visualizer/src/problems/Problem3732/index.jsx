import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, alternatives, bestTripleInfo } from './algorithm'
import { narrateRun } from './tutorial'
import { template } from './templates'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Exactly one value will be replaced.' },
    { id: 'try', label: 'Try', description: 'Place a bound at this position and take the best triple.' },
    { id: 'done', label: 'Result', description: 'Keep the largest product found.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (at least three integers)',
  url: 'https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/description/',
  complexity: 'O(n^2 log n) for this visualization: two bounds per position, each sorted once.',
  question: 'Find the largest product of three elements after replacing one element with a chosen value.',
  approaches: [
    { name: 'Sorted extremes at each bound', intuition: 'Replace one value with each bound, sort, and compare the two candidate triples: the three largest, and the two smallest with the largest.', time: 'O(n^2 log n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mixed signs', input: '{"nums":[-4,6,0]}' },
    { label: 'Two negatives + positive', input: '{"nums":[-10,-8,2]}' },
    { label: 'Negative × positive', input: '{"nums":[-10,5,7]}' },
    { label: 'Zero beats a negative', input: '{"nums":[-5,7,0]}' },
    { label: 'All positive', input: '{"nums":[2,5,7,1]}' },
    { label: 'All negative', input: '{"nums":[-1,-2,-3]}' },
    { label: 'Duplicate negatives', input: '{"nums":[-10,-10,-10]}' },
    { label: 'Duplicate zeros', input: '{"nums":[0,0,5]}' },
    { label: 'All zeros', input: '{"nums":[0,0,0]}' },
    { label: 'Long run: 8 values', input: '{"nums":[-85,2,81,34,-93,-59,-56,-17]}' },
  ],
}

// Positions of the chosen triple in the modified array. Duplicates take distinct positions.
function triplePositions(nums, at, value, triple) {
  const modified = nums.map((v, j) => (j === at ? value : v))
  const used = new Set()
  return triple.map(v => {
    const index = modified.findIndex((w, j) => w === v && !used.has(j))
    if (index >= 0) used.add(index)
    return index
  })
}

export default function MaximumProductAfterOneReplacement() {
  return <GuidedProblemWorkspace definition={definition} template={template} alternatives={alternatives}
    traceNarration={narrateRun} renderVisual={({ run, step }) => {
      const nums = run.input.nums
      const hasTry = step.at >= 0 && step.value !== null
      const shown = nums.map((v, i) => (i === step.at && step.value !== null ? step.value : v))
      const info = hasTry ? bestTripleInfo(shown) : null
      const picked = info ? triplePositions(nums, step.at, step.value, info.triple) : []
      return <>
        <IndexedSequence label="nums" length={shown.length} valueAt={i => shown[i]}
          active={step.at} roleAt={i => (i === step.at ? 'replaced' : picked.includes(i) ? 'picked' : '')} />
        {info && <p aria-label="Triple used">Triple used: {info.triple.join(' × ')} = {info.product}</p>}
        <output aria-label="Best product">{`best so far: ${step.best ?? 'none'}`}</output>
      </>
    }}
    renderReasoning={() => <>
      <p>The product of a triple that contains the replaced position is a straight line in the new value, so its maximum sits at one of the two bounds.</p>
      <p>A triple that avoids the replaced position is unchanged, and the sorted-ends rule still finds the best one among them.</p>
    </>} />
}
