import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read the length of the string.' },
    { id: 'length', label: 'Choose length', description: 'Try a length that divides the string length.' },
    { id: 'block', label: 'Compare block', description: 'Compare one block with the first block by its letters.' },
    { id: 'found', label: 'Found', description: 'Every block is an anagram of the first, so this length works.' },
    { id: 'done', label: 'Complete', description: 'Report the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase string as a JSON string',
  url: 'https://leetcode.com/problems/minimum-length-of-anagram-concatenation/',
  complexity: 'O(n * d * log k) time for d divisors of n, with sorting per block. The visualization caps input at 16 characters.',
  question: "Find the shortest length of a block such that the whole string is a concatenation of anagrams of that block.",
  approaches: [
    { name: "Try divisor lengths", intuition: "Only divisors of the string length can work, so check each one from shortest to longest that every block matches the first.", time: "O(n * d * log k)", space: "O(k)" },
  ],
  examples: [
    { label: 'Six letters, one repeat', input: '"xyzyxz"' },
    { label: 'Eight distinct letters', input: '"hijklmno"' },
    { label: "Smallest valid string", input: "\"aa\"" },
    { label: "Anagram blocks at length two", input: "\"ababba\"" },
    { label: "Longest allowed, one letter", input: "\"zzzzzzzzzzzzzzzz\"" },
    { label: "Long run: 16 letters", input: "\"bbbcaaabacaaaaab\"" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="String" length={run.input.length} valueAt={i => run.input[i]} active={step.from >= 0 ? step.from : -1} roleAt={i => (step.from >= 0 && i >= step.from && i < step.to ? (step.ok === false ? 'mismatch' : 'block') : '')} />
    <output aria-label="Candidate length">{step.k === null ? 'No length chosen yet' : `Candidate length: ${step.k}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumAnagramConcatenation() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The answer must divide the string length, so only divisors need checking, from shortest to longest.</p>
    <p>A length works when every block has the same letters as the first block, because anagrams share letter counts.</p>
  </>} />
}
