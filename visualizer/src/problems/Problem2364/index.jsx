import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty table', description: 'No index has been seen yet.' },
    { id: 'index', label: 'Index', description: 'Count the good pairs this index forms with earlier indices.' },
    { id: 'done', label: 'Complete', description: 'Subtract the good pairs from all pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers (JSON object with a nums array of integers from 0 to 20, up to 12 entries)',
  url: 'https://leetcode.com/problems/count-number-of-bad-pairs/',
  complexity: 'O(n) expected time with a hash table of keys. The visualization caps the array at 12 entries.',
  question: "Count the pairs of indices where the difference of indices differs from the difference of values.",
  approaches: [
    { name: "Count keys nums[i] - i", intuition: "Pairs with equal keys are good, so count the total pairs minus the good pairs using a hash map.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Official', input: '{"nums":[4,1,3,3]}' },
    { label: 'No bad pairs', input: '{"nums":[1,2,3,4,5]}' },
    { label: 'Single element', input: '{"nums":[0]}' },
    { label: 'Equal keys', input: '{"nums":[2,3,4,5]}' },
    { label: 'Extremes at max length', input: '{"nums":[20,0,20,0,20,0,20,0,20,0,20,0]}' },
    { label: 'Long run: 12 items', input: '{"nums":[15,6,8,4,19,1,12,16,11,11,15,4]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.nums.length} active={step.index}
      valueAt={index => run.nums[index]}
      roleAt={index => (index < step.index ? `key ${run.nums[index] - index}` : '')} />
    <output aria-label="Key">{step.key === null ? 'key: none' : `key nums[${step.index}] - ${step.index} = ${step.key}`}</output>
    <output aria-label="Status">{`Good pairs so far: ${step.good}. ${step.message}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function CountBadPairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A pair (i, j) is good exactly when nums[i] - i equals nums[j] - j, so good pairs are the pairs that share a key.</p>
    <p>Counting keys as the scan goes gives each index's good pairs in one lookup. The answer is all pairs minus the good ones.</p>
  </>} />
}
