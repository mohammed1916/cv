import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Target', description: 'Count the vowels in the first word; that count is the target.' },
    { id: 'reverse', label: 'Reverse', description: 'This word has the target vowel count, so reverse it.' },
    { id: 'keep', label: 'Keep', description: 'This word has a different vowel count, so keep it.' },
    { id: 'done', label: 'Complete', description: 'Join the words with single spaces.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Words (JSON object with s)',
  url: 'https://leetcode.com/problems/reverse-words-with-same-vowel-count/',
  complexity: 'O(n) time and O(n) space, where n is the length of s. The visualization caps input at 80 characters.',
  question: "Reverse each word whose vowel count matches the first word, keeping the rest unchanged.",
  approaches: [
    { name: "Count vowels per word", intuition: "Compare each later word's vowel count with the first word and reverse the matches.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"cat and mice"}' },
    { label: 'Second word', input: '{"s":"book is nice"}' },
    { label: "Single word", input: "{\"s\":\"hello\"}" },
    { label: "Repeated words", input: "{\"s\":\"aa aa aa\"}" },
    { label: "Longest run of words, 76 characters", input: "{\"s\":\"abcdefghij abcdefghij abcdefghij abcdefghij abcdefghij abcdefghij abcdefghij\"}" },
    { label: "Long run: 12 words", input: "{\"s\":\"bokyg ke o ojt jjt ueg xg zih ueciq lbmel c s\"}" },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Words" length={step.words.length} valueAt={i => step.words[i]} active={step.index}
      roleAt={i => (i === 0 ? 'target' : i < step.index ? 'read' : '')} />
    <output aria-label="Target vowel count">{`Target vowel count: ${step.target}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ReverseWordsWithSameVowelCount() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Only words after the first are changed. A word is reversed exactly when its vowel count matches the first word.</p>
  </>} />
}
