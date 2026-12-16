import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { EXAMPLES } from './learningSteps'

const definition = {
  number: '1668',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with sequence and word (JSON)',
  url: 'https://leetcode.com/problems/maximum-repeating-substring/',
  complexity: 'O(n * m) time in this simple scan, where n is the sequence length and m is the word length, with a string search per count.',
  question: "Find the largest number of times a word can be repeated back to back and still appear inside a sequence.",
  approaches: [
    { name: "Count repeats from each start", intuition: "Try each start position and keep repeating the word while it matches.", time: "O(n * m)", space: "O(1)" },
  ],
  examples: EXAMPLES.map(({ label, input }) => ({ label, input: JSON.stringify(input) })),
}

export default function MaximumRepeatingSubstring() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps} renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ run, step }) => {
    const { k, candidate, hit } = step.snapshot
    return <>
      <div role="img" aria-label="Sequence" style={{ fontFamily: 'monospace', fontSize: 20, letterSpacing: 2, wordBreak: 'break-all' }}>{run.input.sequence}</div>
      <p>Word: <code>{run.input.word}</code></p>
      <p>Count being tried: <strong>{k ?? '-'}</strong></p>
      <p>Candidate: <code>{candidate === null || candidate === undefined ? '-' : (candidate || '(empty)')}</code>
        {hit !== null && hit !== undefined && <> · {hit ? 'appears in the sequence' : 'does not appear'}</>}</p>
    </>
  }} renderReasoning={() => <>
    <p><strong>Largest first:</strong> a count larger than the sequence length divided by the word length can never fit, so counting down from that bound finds the best count first.</p>
    <p><strong>Stop early:</strong> the first count that appears is the maximum, so the search ends there.</p>
  </>} />
}
