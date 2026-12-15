import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no substrings counted.' },
    { id: 'scan', label: 'Extend', description: 'Add the substrings that end at this index.' },
    { id: 'done', label: 'Complete', description: 'Report the total appeal.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object {"s": lowercase string, up to 20 letters}',
  url: 'https://leetcode.com/problems/total-appeal-of-a-string/',
  complexity: 'O(n) time and O(1) extra space for the 26 letters. The visualization caps input at 20 letters.',
  question: "Sum the appeal of every substring, where the appeal of a substring is the number of distinct letters in it.",
  approaches: [
    { name: "Contribution by last occurrence", intuition: "Each letter adds to the appeal of every substring that ends at a position after its last occurrence, so add the contributions as you scan.", time: "O(n)", space: "O(26)" },
  ],
  examples: [
    { label: 'Own: tatoo', input: '{"s": "tatoo"}' },
    { label: 'Own: quiz', input: '{"s": "quiz"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'One repeated letter', input: '{"s":"aaaaa"}' },
    { label: 'Twenty distinct letters', input: '{"s":"abcdefghijklmnopqrst"}' },
    { label: 'Long run: 20 letters', input: '{"s":"abbaabbabbaabbbbabaa"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index} roleAt={i => (i <= step.index ? 'seen' : '')} />
    <output aria-label="Running total">{`Current ${step.current}, total ${step.total}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TotalAppealOfAString() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each substring is counted once, at the index where it ends. Its distinct count rises by one for each letter that did not occur earlier in it.</p>
    <p>A letter at index j is new to every substring starting after its previous occurrence, so the new starts are j minus that position.</p>
  </>} />
}
