import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Count letters', description: 'Count how many times each letter appears in s.' },
    { id: 'step', label: 'Transform round', description: 'Every letter moves one place forward, and z becomes a and b.' },
    { id: 'done', label: 'Complete', description: 'Add up the counts to get the length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (lowercase letters) and t (JSON)',
  url: 'https://leetcode.com/problems/total-characters-in-string-after-transformations-i/',
  complexity: 'O(t * 26) time and O(26) space. The visualization caps s at 20 letters and t at 20 rounds.',
  question: "After t rounds of replacing each letter with the letters it expands to, count the total number of characters.",
  approaches: [
    { name: "Count letters per round", intuition: "Keep the counts of each letter, and apply the expansion rule once per round.", time: "O(t * 26)", space: "O(26)" },
  ],
  examples: [
    { label: 'Three letters, two rounds', input: '{"s":"qzk","t":2}' },
    { label: 'Two pairs, five rounds', input: '{"s":"yyzz","t":5}' },
    { label: 'Zero transformations', input: '{"s":"a","t":0}' },
    { label: 'Repeated letter, one round', input: '{"s":"zzzz","t":1}' },
    { label: 'Longest allowed s, most rounds', input: '{"s":"bpeduvsehwxegeullmfy","t":20}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Count of each letter (0 = a, 25 = z)" length={26} valueAt={index => step.counts[index]}
      roleAt={index => (step.counts[index] > 0 ? 'present' : '')} />
    <output aria-label="Length">{`Round ${step.step} of ${run.input.t}. Length: ${step.length}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TotalCharactersI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the count of each letter matters, not the order of the letters. Each round, a count moves to the next letter.</p>
    <p>The letter z produces both a and b, so its count is added to both of those letters.</p>
  </>} />
}
