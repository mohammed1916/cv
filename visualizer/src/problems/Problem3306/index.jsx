import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Plan to count at least k consonants and subtract at least k plus one.' },
    { id: 'extend', label: 'Extend', description: 'Grow the window until it has all five vowels and enough consonants.' },
    { id: 'count', label: 'Count', description: 'Every end from the window to the string end completes this start.' },
    { id: 'shrink', label: 'Shrink', description: 'Remove the left letter before the next start.' },
    { id: 'done', label: 'Complete', description: 'Subtract the two counts to get exactly k consonants.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with word and k',
  url: 'https://leetcode.com/problems/count-of-substrings-containing-every-vowel-and-k-consonants-ii/',
  complexity: 'O(n) time for each of the two sliding windows. The visualization caps input at 16 letters.',
  question: "Count substrings that contain every vowel and at least k consonants, for longer strings.",
  approaches: [
    { name: "Two sliding windows", intuition: "Count substrings with at least k consonants and subtract the ones that have more than k, using two windows.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six letters, k two', input: '{"word":"rhythm","k":2}' },
    { label: 'Nine letters, k one', input: '{"word":"pqrsnopqr","k":1}' },
    { label: 'Single letter', input: '{"word":"a","k":0}' },
    { label: 'Longest word, no consonants', input: '{"word":"aeiouaeiouaeioua","k":0}' },
    { label: 'Longest word, k = 4', input: '{"word":"aeioubcdfghjklmn","k":4}' },
    { label: 'Long run: 16 letters', input: '{"word":"uoteumritvaioaam","k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.word.length} valueAt={i => run.input.word[i]} active={Math.min(step.right, run.input.word.length - 1)}
      roleAt={i => (i >= step.left && i < step.right ? 'window' : '')} />
    <output aria-label="Window">{`Need ${step.need} consonants. Window ${step.left} to ${step.right - 1}. Running total ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function VowelConsonantSubstringsII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Counting substrings with at least a threshold of consonants is a single sliding window, so exactly k is the difference of two such counts.</p>
  </>} />
}
