import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty list of letters.' },
    { id: 'letter', label: 'Letter', description: 'Keep each letter in the list.' },
    { id: 'star', label: 'Star', description: 'Remove the smallest letter to the left, rightmost on ties.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s, lowercase letters and stars, for example {"s":"aaba*"}',
  url: 'https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/',
  complexity: 'O(n * 26) time with the scan shown. The visualization caps the string at 14 characters.',
  question: "Remove the stars from a string, where each star deletes the closest letter to its left, and return the lexicographically smallest result.",
  approaches: [
    { name: "Remove the smallest letter before each star", intuition: "Each star removes the smallest letter to its left, choosing the rightmost copy on a tie.", time: "O(n * 26)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"aaba*"}' },
    { label: 'Example 2', input: '{"s":"abc"}' },
    { label: "Single letter", input: "{\"s\": \"a\"}" },
    { label: "Two stars cancel two letters", input: "{\"s\": \"ab**\"}" },
    { label: "Longest allowed string", input: "{\"s\": \"aaaaaaaa******\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="String" length={run.input.s.length} valueAt={index => run.input.s[index]} active={step.index}
      roleAt={index => {
        if (run.input.s[index] === '*') return 'star'
        if (step.alive[index]) return 'kept'
        return index <= step.index ? 'removed' : ''
      }} />
    <output aria-label="Result so far">{`Result so far: ${step.text || '(empty)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RemoveStars() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A star removes one letter to its left, so the best choice is always the smallest letter still there.</p>
    <p>On a tie, removing the rightmost copy keeps the earlier, smaller letters in place.</p>
  </>} />
}
