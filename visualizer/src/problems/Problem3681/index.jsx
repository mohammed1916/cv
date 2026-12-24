import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'The XOR basis starts empty.' },
    { id: 'insert', label: 'Insert', description: 'Reduce each value by the basis; a surviving value opens a new slot.' },
    { id: 'done', label: 'Complete', description: 'Pick the largest value reachable from the basis.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of 2 to 12 integers from 0 to 10^9',
  url: 'https://leetcode.com/problems/maximum-xor-of-subsequences/',
  complexity: 'O(n * bits) for the basis. Every subsequence XOR lies in the span, and the best pair XOR is the largest span element.',
  question: "Find the largest XOR value that a subsequence of the array can produce.",
  approaches: [
    { name: "Linear basis", intuition: "Build a linear basis over GF(2); the largest subsequence XOR is the largest element of its span.", time: "O(n * bits)", space: "O(bits)" },
  ],
  examples: [
    { label: 'Zeros around a peak', input: '[0,5,0,1000000000]' },
    { label: 'Two values, descending', input: '[7,3]' },
    { label: 'Two zeros', input: '[0,0]' },
    { label: 'Equal values', input: '[5,5,5]' },
    { label: 'Largest values', input: '[1000000000,0,1000000000,0]' },
    { label: 'Long run: 12 values', input: '[11117396,2669699,3870239,15520767,10844326,15863012,16626921,16761914,1479485,833866,16120170,8911427]' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.length} valueAt={i => run.input[i]} active={run.input.indexOf(step.value)} />
    <output aria-label="Best">{step.best === null ? `Inserting ${step.value}` : `Best value in the span: ${step.best}`}</output>
  </>

const renderReasoning = () => <>
    <p>The XOR of any subsequence is a combination of the values over GF(2), so all subsequence XORs form a linear space.</p>
    <p>Two subsequences can produce any pair of space elements, and their XOR is again in the space. The largest pair XOR is therefore the largest element of the space.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaximumXorSubsequences() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
