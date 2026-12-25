import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Length limit', description: 'Each piece is at most word length minus friends plus one letters, or the whole word for one friend.' },
    { id: 'window', label: 'Window', description: 'Read the longest allowed piece from this start.' },
    { id: 'better', label: 'New best', description: 'This piece is larger than the best so far.' },
    { id: 'done', label: 'Complete', description: 'Report the largest piece.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Box (JSON object with word and numFriends)',
  url: 'https://leetcode.com/problems/find-the-lexicographically-largest-string-from-the-box-i/',
  complexity: 'O(n^2) time for comparing windows, O(n) space. The visualization caps input at 20 letters.',
  question: "Find the lexicographically largest string that can be formed from a word, using the box rule for the number of friends.",
  approaches: [
    { name: "Compare every window", intuition: "Compare the candidate windows of the word and keep the largest.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Seven letters, three friends', input: '{"word":"abcdefg","numFriends":3}' },
    { label: 'Own: abcab, two friends', input: '{"word":"abcab","numFriends":2}' },
    { label: 'Single letter, one friend', input: '{"word":"a","numFriends":1}' },
    { label: 'Equal letters', input: '{"word":"zzzzz","numFriends":1}' },
    { label: 'Longest word, every letter a friend', input: '{"word":"abcdefghijklmnopqrst","numFriends":20}' },
    { label: 'Long run: 20 letters', input: '{"word":"ghtjtpvuxnxfvwbabzjh","numFriends":7}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Word" length={run.input.word.length} valueAt={i => run.input.word[i]} active={step.start}
      roleAt={i => (step.start >= 0 && i >= step.start && i < step.start + step.longest ? 'window' : '')} />
    <output aria-label="Best so far">{`Window: ${step.piece || '(none)'}, best: ${step.best || '(empty)'}`}</output>
  </>


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function LargestStringFromTheBox() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A piece longer than word length minus friends plus one would leave too few letters for the other friends. With one friend, the only piece is the whole word.</p>
  </>} />
}
