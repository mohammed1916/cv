import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import LetterBudget from './LetterBudget'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Letters', description: 'Count every letter across all words.' },
    { id: 'pairs', label: 'Pairs', description: 'Each two matching letters form one pair.' },
    { id: 'take', label: 'Take', description: 'This word fits with the letters and pairs left.' },
    { id: 'stop', label: 'Stop', description: 'This word and the longer ones cannot all fit.' },
    { id: 'done', label: 'Result', description: 'The number of palindromes that can be formed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of 1 to 6 lowercase words, each up to 6 letters',
  url: 'https://leetcode.com/problems/maximum-palindromes-after-operations/',
  complexity: 'O(N + k log k) time, where N is the total number of letters and k is the number of words.',
  question: "Find the largest number of palindromes that can be formed from words after letter swaps.",
  approaches: [
    { name: "Count letters and pair greedily", intuition: "Count all letters, then form the shortest words first using as many pairs as possible.", time: "O(total length + sort)", space: "O(26)" },
  ],
  examples: [
    { label: 'Example 1', input: '["xxyz","xx","yyy"]' },
    { label: 'Example 2', input: '["pq","rrs","tt"]' },
    { label: 'Single word', input: '["a"]' },
    { label: 'Equal counts', input: '["aa","bb","cc"]' },
    { label: 'Six longest words', input: '["abcdef","fedcba","aabbcc","zzzzzz","qwerty","mnbvcx"]' },
    { label: 'Long run: 6 words', input: '["c","abbbbc","acabb","bbcb","bcb","cb"]' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <LetterBudget words={run.input} step={step} />
    <output aria-label="Letter budget">{`letters used ${step.usedLen} of ${step.total}, pairs used ${step.usedPairs} of ${step.pairs ?? '?'}`}</output>
    <output aria-label="Palindromes counted">{`palindromes counted: ${step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumPalindromes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Swaps can move any letter to any position in any word, so only the multiset of letters matters. A palindrome of length L needs floor(L / 2) pairs, and the total letters must cover the chosen words.</p>
    <p>Taking the shortest words first is best, so the answer is the longest prefix of sorted lengths that fits both budgets.</p>
  </>} />
}
