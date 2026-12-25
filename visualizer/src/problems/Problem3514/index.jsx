import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'values', label: 'Distinct', description: 'Keep each distinct value once.' },
    { id: 'pairs', label: 'Pairs', description: 'Collect every XOR of two distinct values, including zero.' },
    { id: 'triples', label: 'Triples', description: 'XOR each pair value with each value.' },
    { id: 'done', label: 'Complete', description: 'Report the number of distinct triple values.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integers from 1 to 31 (JSON object with nums)',
  url: 'https://leetcode.com/problems/number-of-unique-xor-triplets-ii/',
  complexity: 'O(d^2 * d) time for d distinct values, with d at most 32 here. The visualization caps the list at 12 entries.',
  question: "Count the distinct XOR values of triplets from a list of distinct values.",
  approaches: [
    { name: "Subset counting", intuition: "Track reachable XOR values over the list, one value at a time.", time: "O(d^3)", space: "O(d)" },
  ],
  examples: [
    { label: 'Three', input: '{"nums":[1,2,3]}' },
    { label: 'Repeats', input: '{"nums":[4,4,7,2]}' },
    { label: 'Single entry', input: '{"nums":[1]}' },
    { label: 'Equal values tie', input: '{"nums":[5,5,5]}' },
    { label: 'Largest values', input: '{"nums":[31,1,31,1,31]}' },
    { label: 'Long run: 12 entries', input: '{"nums":[9,23,22,21,14,13,22,18,28,26,15,18]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Distinct values" length={step.values.length} valueAt={index => step.values[index]} active={-1} />
    <output aria-label="Pair count">{`Distinct pair XORs: ${step.pairs}`}</output>
    <output aria-label="Triple count">{`Distinct triple XORs: ${step.triples}`}</output>
    <p>{`Input size: ${run.input.nums.length} entries.`}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function UniqueXorTripletsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Repeated entries do not add new triple values, so only the distinct values matter. Two values with equal XOR cancel, so pairs and triples can be built from sets.</p>
    <p>Building the pair set first, then XORing each pair with each value, gives every triple value without looping over index triples.</p>
  </>} />
}
