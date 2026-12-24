import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'The empty prefix has key (0, 0).' },
    { id: 'record', label: 'Record', description: 'Remember the first prefix with this key.' },
    { id: 'match', label: 'Match', description: 'A repeated key marks a balanced subarray.' },
    { id: 'done', label: 'Complete', description: 'Report the longest balanced subarray.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of non-negative integers, for example {"nums":[3,1,3,2,0]}',
  url: 'https://leetcode.com/problems/find-maximum-balanced-xor-subarray-length/',
  complexity: 'O(n) expected time with a hash map. The visualization caps the array at 12 values.',
  question: "Find the longest subarray whose prefix-XOR and even-minus-odd balance pair repeats.",
  approaches: [
    { name: "Prefix key with first occurrence", intuition: "Use prefix XOR and the balance as one key, and keep the first position where each key appears.", time: "O(n) expected", space: "O(n)" },
    { name: "Check every subarray", intuition: "Compare each subarray directly.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[3,1,3,2,0]}' },
    { label: 'Example 3', input: '{"nums":[0]}' },
    { label: "Equal values", input: "{\"nums\":[5,5,5,5]}" },
    { label: "Single zero", input: "{\"nums\":[0]}" },
    { label: "Largest values at length 12", input: "{\"nums\":[1000000000,0,1000000000,0,1000000000,0,1000000000,0,1000000000,0,1000000000,0]}" },
    { label: "Long run: 12 values", input: "{\"nums\":[11598548,14616396,15084334,11145455,16187921,4632414,14894512,13327939,12299445,5048110,9001564,3477296]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={index => run.input.nums[index]} active={step.index} />
    <output aria-label="Key">{`Key (XOR, balance): ${step.key || '(none)'}. Best length: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BalancedXorLength() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A subarray between prefix positions a and b is balanced when the two prefixes have the same XOR and the same even-minus-odd balance.</p>
    <p>Storing the first position of each (XOR, balance) pair turns every repeat into a candidate length.</p>
  </>} />
}
