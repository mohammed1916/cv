import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'A, B and C start empty.' },
    { id: 'element', label: 'Place', description: 'Each value is tried in A, B and C; equal states are kept once.' },
    { id: 'done', label: 'Complete', description: 'Report the best total over all states.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of 1 to 8 integers',
  url: 'https://leetcode.com/problems/partition-array-for-maximum-xor-and-and/',
  complexity: 'Up to 3^n states in the worst case. Equal states merge, and the official limit is n <= 19.',
  question: "Partition an array into two parts to maximize the XOR and AND combination of the parts.",
  approaches: [
    { name: "Memoised partition states", intuition: "Explore partition states with memoisation, merging states that repeat.", time: "up to 3^n", space: "O(3^n)" },
  ],
  examples: [
    { label: 'Huge and tiny values', input: '[1000000000,1,5]' },
    { label: 'Pairs of equal values', input: '[3,3,8,8]' },
    { label: 'One element', input: '[6]' },
    { label: 'Single value', input: '[5]' },
    { label: 'Equal values can share a state', input: '[4,4,4]' },
    { label: 'Largest values', input: '[1000000000,1,1000000000]' },
    { label: 'Long run: 8 values', input: '[10785792,8946190,5210372,625374,11015804,13627378,136787,4618548]' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => <>
  <IndexedSequence label="nums" length={run.input.length} valueAt={i => run.input[i]} active={step.index} />
  <output aria-label="States">{`Distinct states: ${step.count}`}</output>
</>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function PartitionXorAnd() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>The total is XOR(A) + AND(B) + XOR(C), so only three numbers per option matter: the XOR of A, the AND of B, and the XOR of C.</p>
    <p>Keeping the set of reachable triples after each element gives the exact optimum, since two partitions with the same triple score the same.</p>
  </>} />
}
