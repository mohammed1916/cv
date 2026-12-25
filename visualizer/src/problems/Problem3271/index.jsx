import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Split the string into blocks of k letters.' },
    { id: 'block', label: 'Block', description: 'Sum the alphabet positions in the block and map the sum to a letter.' },
    { id: 'done', label: 'Complete', description: 'Report the hashed string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s (1 to 24 lowercase letters) and k (1 to 6, dividing the length of s)',
  url: 'https://leetcode.com/problems/hash-divided-string/',
  complexity: 'O(n) time for a string of length n. The visualization caps s at 24 characters.',
  question: "Split a string into fixed-size blocks, compute a hash for each block, and join the results.",
  approaches: [
    { name: "Block scan", intuition: "Walk the string in blocks, map each block to its character sum modulo 26, and build the output.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Eight letters, k four', input: '{"s":"qwertyui","k":4}' },
    { label: 'Own: six letters, groups of 3', input: '{"s":"dbcfea","k":3}' },
    { label: 'Single letter', input: '{"s":"a","k":1}' },
    { label: 'Equal letters', input: '{"s":"aaaa","k":2}' },
    { label: 'Longest string, k six', input: '{"s":"zyxwvuzyxwvuzyxwvuzyxwvu","k":6}' },
    { label: 'Long run: 24 generated letters', input: '{"s":"wrezsdaxgtklitohchulcjev","k":4}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Characters of s" length={run.input.s.length} valueAt={index => run.input.s[index]} active={step.start} roleAt={index => (step.start >= 0 && index >= step.start && index < step.start + run.input.k ? 'block' : '')} />
    <output aria-label="Hashed so far">{`Hashed so far: ${step.result || '(empty)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function HashDividedString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Each block of k letters contributes one letter, so the output has length n divided by k.</p>
    <p>Adding the alphabet positions and taking the result modulo 26 always lands on a letter, which keeps the mapping total.</p>
  </>} />
}
