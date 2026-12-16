import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import IndexedSequence from '../../components/shared/IndexedSequence'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2131',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Two-letter words as a JSON array',
  url: 'https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/',
  complexity: 'O(n) time with a count per word; O(n) space.',
  question: 'Choose words from a list and place them to build the longest palindrome by concatenation.',
  approaches: [
    { name: 'Pair matching with counts', intuition: 'A word xy pairs with a copy of yx; count matched pairs in a map and add one centre word if one is left over.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Mirror pairs', input: '["ab","ba","cd"]' },
    { label: 'Limited mirror', input: '["ab","ab","ba"]' },
    { label: 'Repeated symmetric', input: '["bb","bb","bb","bb","bb"]' },
    { label: 'Only a center word', input: '["aa"]' },
    { label: 'Three symmetric words', input: '["aa","bb","cc"]' },
    { label: 'Unmatched words', input: '["ab","cd"]' },
  ],
}

export default function Problem2131Visualizer() {
  return (
    <GuidedProblemWorkspace
      definition={definition}
      storyguide={storyguide}
      getLearningSteps={getLearningSteps}
      renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
      renderVisual={({ run, step }) => (
        <>
          <IndexedSequence label="Input words; the word being doubled is current" length={run.input.words.length} active={run.input.words.indexOf(step.current)} valueAt={i => run.input.words[i]} roleAt={i => (run.input.words[i] === run.input.words[i].split('').reverse().join('') ? 'palindrome' : '')} />
          <RecordStateTable label="Word counts and pairing" columns={['word', 'count', 'used']} rows={step.rows} activeRow={step.rows.findIndex(r => r.word === step.current)} />
          <p>Length so far: {step.length}{step.middle ? ' · a middle word is available' : ''}</p>
        </>
      )}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  )
}
