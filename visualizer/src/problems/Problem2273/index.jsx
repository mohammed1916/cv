import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Keep the first word.' },
    { id: 'keep', label: 'Keep', description: 'This word is not an anagram of the last kept word.' },
    { id: 'skip', label: 'Remove', description: 'This word is an anagram of the last kept word, so it is removed.' },
    { id: 'done', label: 'Complete', description: 'Return the kept words in order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Words (JSON object with words)',
  url: 'https://leetcode.com/problems/find-resultant-array-after-removing-anagrams/',
  complexity: 'O(n * m log m) time for sorting letters of each word. The visualization caps input at 20 words.',
  question: "Given a list of words, drop each word that is an anagram of the last word kept before it, and return the remaining words in order.",
  approaches: [
    { name: "Sorted-letter signature", intuition: "Sort the letters of each word so anagrams share a signature, then compare each word only with the last kept one.", time: "O(n * m log m)", space: "O(n * m)" },
  ],
  examples: [
    { label: 'Own: three short words', input: '{"words":["xy","yx","zz"]}' },
    { label: 'No anagrams', input: '{"words":["a","b","c","d","e"]}' },
    { label: 'Single word', input: '{"words":["abc"]}' },
    { label: 'Three anagrams', input: '{"words":["abc","cab","bca"]}' },
    { label: 'Twenty words, length ten', input: '{"words":["jihgfedcba","abcdefghij","jihgfedcba","abcdefghij","jihgfedcba","abcdefghij","jihgfedcba","abcdefghij","jihgfedcba","abcdefghij","jihgfedcba","abcdefghij","jihgfedcba","abcdefghij","jihgfedcba","abcdefghij","jihgfedcba","abcdefghij","jihgfedcba","abcdefghij"]}' },
    { label: 'Long run: 20 words', input: '{"words":["agdbbfcddb","bggdegdfgg","bbbgdeeeaf","cbdgceabeg","bcbeddagcb","defbcacebe","bggfaeeedd","bgbbdbfedf","dbabaadbgf","fcfgbfecdb","bddcfbbdga","ggfdgedggb","faeeedgbbb","gebaecgdbc","bcgaddebcb","ebecacbfed","ddeeeafggb","fdefbdbbgb","fgbdaababd","bdcefbgfcf"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Words" length={run.input.words.length} valueAt={i => run.input.words[i]} active={step.index}
      roleAt={i => (step.index >= 0 && i < step.index && step.kept.includes(run.input.words[i]) ? 'kept' : '')} />
    <output aria-label="Kept words">{`Kept: ${step.kept.join(', ')}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RemoveAnagrams() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Anagrams form one class, so comparing each word with the last kept word finds every adjacent anagram.</p>
  </>} />
}
