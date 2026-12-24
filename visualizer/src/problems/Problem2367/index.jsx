import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import HashMapView from '../../components/shared/HashMapView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Build set', description: 'Put every value in a hash set.' },
    { id: 'check', label: 'Check values', description: 'Look up the two values above x at the fixed difference.' },
    { id: 'match', label: 'Triplet', description: 'Both values exist, so count this triplet.' },
    { id: 'done', label: 'Count', description: 'Report the number of triplets.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Numbers and difference as JSON: {"nums": [...], "diff": d}',
  url: 'https://leetcode.com/problems/number-of-arithmetic-triplets/',
  complexity: 'O(n) time and O(n) space with a hash set. The visualization caps input at 20 numbers.',
  question: "Count the triplets of increasing values where the gap between the first two and between the last two equals a given difference.",
  approaches: [
    { name: "Hash set lookup", intuition: "For each value, check whether value plus the difference and value plus twice the difference are in the set.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Six numbers, diff 5', input: '{"nums":[0,3,4,9,15,22],"diff":5}' },
    { label: 'Seven numbers, diff 2', input: '{"nums":[2,5,8,11,14,17,20],"diff":2}' },
    { label: 'Shortest sequence', input: '{"nums":[0,5,10],"diff":5}' },
    { label: 'Every gap equals diff', input: '{"nums":[1,3,5,7,9,11],"diff":2}' },
    { label: 'Largest value and diff', input: '{"nums":[0,20,200],"diff":20}' },
    { label: 'Long run: 20 values', input: '{"nums":[0,8,11,16,24,29,33,41,43,46,53,54,60,65,68,72,81,84,93,97],"diff":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Numbers" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.index ?? -1} />
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Triplets so far">{`Triplets so far: ${step.result}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function ArithmeticTriplets() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Because the values are strictly increasing, each value can only be the first, middle, or last of a triplet with a given difference. Checking the two values above each x is enough.</p>
    <p>The set answers both membership questions in constant time, so the whole count is linear.</p>
  </>} />
}
