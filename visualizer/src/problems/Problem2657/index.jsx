import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import HashMapView from '../../components/shared/HashMapView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty sets', description: 'Nothing from either array has been seen.' },
    { id: 'a', label: 'Read A[i]', description: 'Add A[i] to its set and check the B set.' },
    { id: 'b', label: 'Read B[i]', description: 'Add B[i] to its set and check the A set.' },
    { id: 'record', label: 'Record', description: 'Store the common count for this prefix.' },
    { id: 'done', label: 'Complete', description: 'Every prefix has been counted.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Two permutations as JSON: {"A": [...], "B": [...]}',
  url: 'https://leetcode.com/problems/find-the-prefix-common-array-of-two-arrays/',
  complexity: 'O(n) time and O(n) space with two sets. The visualization caps input at 20 numbers.',
  question: "Given two permutations, return an array where each entry is the number of values common to both prefixes up to that index.",
  approaches: [
    { name: "Two sets", intuition: "Add each value to its set; count the values that are in both sets after each step.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five-element permutations', input: '{"A":[3,5,1,4,2],"B":[2,4,5,1,3]}' },
    { label: 'Target is the identity', input: '{"A":[2,1,4,3],"B":[1,2,3,4]}' },
    { label: 'Single element', input: '{"A":[1],"B":[1]}' },
    { label: 'Identical permutations', input: '{"A":[1,2,3,4],"B":[1,2,3,4]}' },
    { label: 'Largest size: 20 reversed', input: '{"A":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],"B":[20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1]}' },
    { label: 'Long run: 20 shuffled', input: '{"A":[3,13,2,11,17,18,1,14,7,16,5,19,4,12,20,9,6,15,8,10],"B":[1,2,7,8,14,10,17,18,13,11,19,15,5,12,9,3,16,20,4,6]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="A" length={run.input.A.length} valueAt={i => run.input.A[i]} active={step.index ?? -1} />
    <IndexedSequence label="B" length={run.input.B.length} valueAt={i => run.input.B[i]} active={step.index ?? -1} />
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Prefix common array so far">{`Result so far: [${step.result.join(', ')}]`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function PrefixCommonArray() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each prefix count is the previous count plus the values that became common at this index. Each new value is checked against the other set once.</p>
    <p>Checking both orders at each index means a value that appears in both prefixes is counted exactly once, even when it sits at the same index in both arrays.</p>
  </>} />
}
