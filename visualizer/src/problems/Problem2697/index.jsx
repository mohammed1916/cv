import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the letters of the string.' },
    { id: 'match', label: 'Match', description: 'This mirrored pair already agrees.' },
    { id: 'change', label: 'Change pair', description: 'Replace both letters with the smaller one.' },
    { id: 'done', label: 'Complete', description: 'Return the smallest palindrome.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (JSON)',
  url: 'https://leetcode.com/problems/lexicographically-smallest-palindrome/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 30 letters.',
  question: "Given a string, make it a palindrome with the fewest character changes while preferring the lexicographically smallest result.",
  approaches: [
    { name: "Two pointers from both ends", intuition: "Compare the characters at the two ends and set both to the smaller letter.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"egcfe"}' },
    { label: 'Alphabet', input: '{"s":"abcd"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'Equal letters', input: '{"s":"zzzz"}' },
    { label: 'Descending letters', input: '{"s":"zyxwvu"}' },
    { label: 'Long run: 30 letters', input: '{"s":"cncxqrmjovehqnwhytibqnahgpejcn"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'Equal letters', input: '{"s":"zzzz"}' },
    { label: 'Descending letters', input: '{"s":"zyxwvu"}' },
    { label: 'Long run: 30 letters', input: '{"s":"cncxqrmjovehqnwhytibqnahgpejcn"}' },
  ],
}

const renderVisual = ({ step }) => <>
    <IndexedSequence label="Letters" length={step.chars.length} valueAt={i => step.chars[i]} active={step.index}
      roleAt={i => (i === step.mirror ? 'mirror' : '')} />
    <output aria-label="Current string">{`Current string: ${step.chars.join('')}`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SmallestPalindrome() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Each mismatched pair needs exactly one change, and the smaller letter is the only choice that keeps the result lexicographically smallest.</p>
  </>} />
}
