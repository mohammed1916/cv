import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, alternatives, bestTripleInfo } from './algorithm'
import { narrateRun } from './tutorial'
import { template } from './templates'
import { edgeCases as edgeCaseData } from './edgeCases'

const definition = {
  number: 3732,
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
  stateFlow: {
    label: 'Replacement search',
    width: 650, height: 240,
    summary: 'Each position is tried with a bound, the array is sorted, and the best triple so far is kept. The loop repeats for every position.',
    nodes: [
      { id: 'setup', label: 'nums', title: 'Start with the array', plain: 'The input array. Exactly one value will be replaced, so the search tries every position.', shape: 'pill', x: 20, y: 40 },
      { id: 'pick', label: 'next position i', title: 'Pick a position', plain: 'Choose the next position to replace. Each position is tried once.', shape: 'hex', x: 240, y: 40 },
      { id: 'bound', label: 'value = ±100000', title: 'Try a bound', plain: 'Put the largest or smallest allowed value at position i, since a bound gives the biggest product.', x: 460, y: 40 },
      { id: 'sort', label: 'sort the copy', title: 'Sort the modified array', plain: 'Sort the array after the replacement, so the extremes are at the two ends.', x: 460, y: 150 },
      { id: 'best', label: 'keep best triple', title: 'Compare two triples', plain: 'Compare the three largest with the two smallest times the largest, and keep the larger product.', x: 240, y: 150 },
      { id: 'result', label: 'answer', title: 'Largest product', plain: 'After every position has been tried, the largest product found is the answer.', shape: 'pill', tone: 'rose', x: 20, y: 150 },
    ],
    groups: [{ id: 'try', label: 'For each position', nodeIds: ['pick', 'bound', 'sort', 'best'] }],
    edges: [
      { from: 'setup', to: 'pick', label: 'start', why: 'The search begins with the first position.' },
      { from: 'pick', to: 'bound', label: 'replace', why: 'Position i is replaced by a bound.' },
      { from: 'bound', to: 'sort', label: 'sort', why: 'The modified array is sorted before comparing.' },
      { from: 'sort', to: 'best', label: 'compare', why: 'The sorted array gives the candidate triples.' },
      { from: 'best', to: 'pick', label: 'next', why: 'More positions remain, so the next one is tried.', labelAt: 0.5 },
      { from: 'pick', to: 'result', label: 'done', why: 'Every position has been tried.', labelAt: 0.5 },
    ],
  },
}

// Shared by the trace and the edge-case visual: the array after the replacement, with the triple used.
function replacedArray(run, step) {
  const nums = run.input.nums
  const hasTry = step.at >= 0 && step.value !== null
  const shown = nums.map((v, i) => (i === step.at && step.value !== null ? step.value : v))
  const info = hasTry ? bestTripleInfo(shown) : null
  const picked = info ? triplePositions(nums, step.at, step.value, info.triple) : []
  return { shown, info, picked }
}

// Edge cases: each case is drawn at the replacement that gives its answer (the run's final frame).
const edgeCases = {
  requirements: edgeCaseData.requirements,
  strategy: edgeCaseData.strategy,
  tags: edgeCaseData.tags,
  build: text => buildTrace({ nums: JSON.parse(text) }),
  renderVisual: (item, run) => {
    const { shown, info, picked } = replacedArray(run, run.frames.at(-1))
    return <>
      <IndexedSequence label="nums" length={shown.length} valueAt={i => shown[i]}
        active={run.frames.at(-1).at} roleAt={i => (i === run.frames.at(-1).at ? 'replaced' : picked.includes(i) ? 'picked' : '')} />
      {info && <p aria-label="Triple used">Triple used: {info.triple.join(' × ')} = {info.product}</p>}
    </>
  },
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
    traceNarration={narrateRun} edgeCases={edgeCases} renderVisual={({ run, step }) => {
      const { shown, info, picked } = replacedArray(run, step)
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
