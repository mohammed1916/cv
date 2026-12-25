import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin counting the letters of s.' },
    { id: 'vowel', label: 'Vowel', description: 'Update the best vowel count.' },
    { id: 'consonant', label: 'Consonant', description: 'Update the best consonant count.' },
    { id: 'done', label: 'Complete', description: 'Add the two best counts.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String of lowercase letters (JSON string, up to 30 letters)',
  url: 'https://leetcode.com/problems/find-most-frequent-vowel-and-consonant/',
  complexity: 'O(n + 26) time and O(1) extra space. The visualization caps input at 30 letters.',
  question: "Find the most frequent vowel and the most frequent consonant in a string.",
  approaches: [
    { name: "Count map", intuition: "Count each letter and take the most frequent vowel and consonant.", time: "O(n + 26)", space: "O(1)" },
  ],
  examples: [
    { label: 'Triple then two letters', input: '"zzzyx"' },
    { label: 'Vowels only', input: '"aeiou"' },
    { label: 'One letter', input: '"a"' },
    { label: 'Repeated letters', input: '"aaaaaa"' },
    { label: 'Largest allowed length', input: '"abcdefghijklmnopqrstuvwxyzabcd"' },
    { label: 'Long run: 30 letters', input: '"xpbkuuwgzruhuzuknfkhkrtrfabqys"' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.length} valueAt={i => run.input[i]} active={-1}
      roleAt={i => (step.letter === run.input[i] ? 'current' : '')} />
    <p aria-label="Best counts">{`Best vowel: ${step.bestVowel}; best consonant: ${step.bestConsonant}`}</p>
    <output aria-label="Status">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MostFrequentVowelConsonant() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The answer is the largest count among vowels plus the largest count among consonants. A class with no letters contributes zero.</p>
  </>} />
}
