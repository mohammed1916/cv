import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Count', description: 'Count the zeros that must become ones.' },
    { id: 'visit', label: 'Visit', description: 'Take the next zero count from the queue.' },
    { id: 'next', label: 'Flip', description: 'Flipping x zeros among the k chosen gives a new zero count.' },
    { id: 'done', label: 'Result', description: 'Report the shortest distance to zero zeros, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (binary string) and k',
  url: 'https://leetcode.com/problems/minimum-operations-to-equalize-binary-string/',
  complexity: 'O(n * k) time and O(n) space with breadth-first search over zero counts. The visualization caps s at 30 characters.',
  question: "Find the fewest operations needed to make a binary string uniform, where each operation flips a block of a given size.",
  approaches: [
    { name: "Breadth-first search over zero counts", intuition: "Search over zero counts, flipping blocks of size k one step at a time.", time: "O(n * k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Three flips', input: '{"s":"0110","k":2}' },
    { label: 'Unreachable', input: '{"s":"01011","k":3}' },
    { label: 'One digit', input: '{"s":"1","k":1}' },
    { label: 'Equal digits', input: '{"s":"1111","k":2}' },
    { label: 'Alternating maximum length', input: '{"s":"101010101010101010101010101010","k":30}' },
    { label: 'Long run: 30 bits', input: '{"s":"110101000100001100110001001110","k":15}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={-1} />
    <output aria-label="Zero count">{`zeros = ${step.zeros ?? '-'}, depth = ${step.depth ?? '-'}`}</output>
  </>

const renderReasoning = () => <>
    <p>Only the number of zeros matters. If k positions are flipped and x of them are zeros, the zero count becomes zeros + k - 2x.</p>
    <p>A breadth-first search over zero counts finds the fewest operations, since every operation has the same cost.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumOperationsToEqualizeBinaryString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
