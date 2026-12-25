import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the answer to one.' },
    { id: 'word', label: 'Word', description: 'Count the arrangements of this word and multiply them in.' },
    { id: 'done', label: 'Complete', description: 'Report the count modulo 1e9+7.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with a sentence s (JSON)',
  url: 'https://leetcode.com/problems/count-anagrams/',
  complexity: 'O(n * k) time where n is the length and k the number of words. The visualization caps the sentence at 40 characters and 6 words.',
  question: "Count the anagrams of a sentence formed by permuting letters within each word, modulo a prime.",
  approaches: [
    { name: "Factorial counts per word", intuition: "For each word, count permutations as a factorial divided by repeated-letter factorials, then multiply.", time: "O(n * k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two words', input: '{"s":"ab cd"}' },
    { label: 'Repeated letters', input: '{"s":"aab bc"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'Identical words', input: '{"s":"aa aa"}' },
    { label: 'Most words', input: '{"s":"abcde abcde abcde abcde abcde abcde"}' },
    { label: 'Six words', input: '{"s":"zz yy xx ww vv uu"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Words" length={run.words.length} valueAt={i => run.words[i]}
      active={Math.max(0, step.word)} roleAt={i => (i <= step.word ? 'multiplied' : '')} />
    <output aria-label="Running product">{`Running product: ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountAnagrams() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Words are rearranged independently, so the total is a product over words.</p>
    <p>A word with repeated letters has len! / (count of each letter)! distinct arrangements, since identical letters are not distinguished.</p>
  </>} />
}
