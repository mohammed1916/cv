import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin at the end of the string.' },
    { id: 'trim', label: 'Trim', description: 'The character before the end is a vowel, so drop it.' },
    { id: 'done', label: 'Complete', description: 'Keep everything before the end.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s: 1 to 20 lowercase letters',
  url: 'https://leetcode.com/problems/trim-trailing-vowels/',
  complexity: 'O(n) time for a string of length n. The visualization caps s at 20 characters.',
  question: "Remove trailing vowels from a string.",
  approaches: [
    { name: "Walk backwards", intuition: "Walk from the end and drop vowels until the first non-vowel.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"idea"}' },
    { label: 'No vowels at end', input: '{"s":"bcd"}' },
    { label: 'Single vowel', input: '{"s":"a"}' },
    { label: 'Equal letters', input: '{"s":"bbbb"}' },
    { label: 'Vowels only', input: '{"s":"aeiou"}' },
    { label: 'Long run: 20 letters', input: '{"s":"ddgidbeoguaoohigcfoo"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Characters of s" length={run.input.s.length} valueAt={index => run.input.s[index]} active={step.index} roleAt={index => (index >= step.end ? 'trimmed' : '')} />
    <output aria-label="Result">{`Kept so far: ${run.input.s.slice(0, step.end) || '(empty)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function TrimTrailingVowels() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the trailing run of vowels is removed, so the scan stops at the first character from the end that is not a vowel.</p>
    <p>Vowels in the middle of the string are never touched because they are not part of the trailing run.</p>
  </>} />
}
