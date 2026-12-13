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
  // Diagrams for the alternatives: the State flow stage shows the chosen alternative's diagram.
  alternativeStateFlows: {
    'abs-pair': {
      label: 'Largest two absolute values',
      width: 650, height: 240,
      summary: 'Scan once and keep the two largest absolute values. Their product, times the bound, is the answer.',
      nodes: [
        { id: 'setup', label: 'nums', title: 'Start with the array', plain: 'The input array, read once from left to right.', shape: 'pill', x: 20, y: 40 },
        { id: 'size', label: 'size = |value|', title: 'Take the size of a value', plain: 'Only the absolute value matters for the largest product.', shape: 'hex', x: 240, y: 40 },
        { id: 'keep', label: 'largest, second', title: 'Update the top two', plain: 'If the size beats the largest, it becomes the largest and the old largest becomes the second. Otherwise it may beat the second.', x: 460, y: 40 },
        { id: 'answer', label: 'LIMIT × largest × second', title: 'Scale the pair', plain: 'The replacement can match the pair\'s sign, so the answer is the bound times their product.', shape: 'pill', tone: 'rose', x: 240, y: 150 },
      ],
      groups: [{ id: 'scan', label: 'For each value', nodeIds: ['size', 'keep'] }],
      edges: [
        { from: 'setup', to: 'size', label: 'next value', why: 'Each value is read once.' },
        { from: 'size', to: 'keep', label: 'compare', why: 'The size is compared with the two largest so far.' },
        { from: 'keep', to: 'size', label: 'repeat', why: 'More values remain, so the scan continues.', labelAt: 0.5 },
        { from: 'keep', to: 'answer', label: 'done', why: 'Every value has been read.', labelAt: 0.5 },
      ],
    },
    'sort-by-abs': {
      label: 'Sort by absolute value',
      width: 650, height: 240,
      summary: 'Replace every value by its size, sort the sizes from largest to smallest, and read the first two.',
      nodes: [
        { id: 'setup', label: 'nums', title: 'Start with the array', plain: 'The input array.', shape: 'pill', x: 20, y: 40 },
        { id: 'sizes', label: 'sizes = |value|', title: 'Replace values by sizes', plain: 'Each value becomes its absolute value, since the sign does not change the size.', shape: 'hex', x: 240, y: 40 },
        { id: 'sort', label: 'sort descending', title: 'Sort the sizes', plain: 'Sort so the largest sizes come first.', x: 460, y: 40 },
        { id: 'pair', label: 'first two sizes', title: 'Read the first two', plain: 'The two largest sizes give the best pair.', x: 460, y: 150 },
        { id: 'answer', label: 'LIMIT × first × second', title: 'Scale the pair', plain: 'The bound times the two sizes is the answer.', shape: 'pill', tone: 'rose', x: 240, y: 150 },
      ],
      groups: [],
      edges: [
        { from: 'setup', to: 'sizes', label: 'map', why: 'Every value is turned into its size.' },
        { from: 'sizes', to: 'sort', label: 'sort', why: 'The sizes are sorted.' },
        { from: 'sort', to: 'pair', label: 'take two', why: 'Only the first two sizes are needed.' },
        { from: 'pair', to: 'answer', label: 'scale', why: 'The pair is scaled by the bound.' },
      ],
    },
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

// The overview draws the array of the first example, so the stage shows the problem's data rather than its question.
const overviewNums = JSON.parse(definition.examples[0].input).nums
function renderOverview() {
  return <IndexedSequence label="nums" length={overviewNums.length} valueAt={i => overviewNums[i]} />
}

export default function MaximumProductAfterOneReplacement() {
  return <GuidedProblemWorkspace definition={definition} template={template} alternatives={alternatives}
    traceNarration={narrateRun} edgeCases={edgeCases} renderOverview={renderOverview} renderVisual={({ run, step }) => {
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
