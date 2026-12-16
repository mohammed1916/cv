import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '2108',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Words as a JSON array (e.g. ["abc","aba"])',
  url: 'https://leetcode.com/problems/find-first-palindromic-string-in-the-array/',
  complexity: 'O(total length) time in the worst case and O(1) extra space per word.',
  question: "Return the first word in a list that reads the same forwards and backwards, or an empty string if none does.",
  approaches: [
    { name: "Two-pointer palindrome check", intuition: "Test each word from the front with pointers that close in from both ends and stop at the first palindrome.", time: "O(total length)", space: "O(1)" },
  ],
  examples: [
    { label: 'Single letter', input: '["q"]' },
    { label: 'Even length', input: '["ab","abba","c"]' },
    { label: 'Odd center', input: '["abcba"]' },
    { label: 'Late mismatch', input: '["abcda","xyx"]' },
    { label: 'None', input: '["ab","cd"]' },
    { label: 'Repeated words', input: '["aa","aa"]' },
  ],
}

export default function Problem2108Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => (
        <>
          {step.word !== null && step.word !== undefined && (
            <IndexedSequence label={`Letters of "${step.word}"`} length={step.word.length} valueAt={i => step.word[i]} active={step.l} roleAt={i => (i === step.l ? 'l' : i === step.r ? 'r' : '')} />
          )}
          <RecordStateTable label="Words checked" columns={['word', 'verdict']} rows={step.checked} />
          <p>{run.input.words.length} words in the array.</p>
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
