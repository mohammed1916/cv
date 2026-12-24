import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin both counts at zero.' },
    { id: 'scan', label: 'Scan', description: 'Count the current character as a vowel, a consonant, or neither.' },
    { id: 'done', label: 'Complete', description: 'Report the score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with s: 1 to 30 lowercase letters and spaces',
  url: 'https://leetcode.com/problems/vowel-consonant-score/',
  complexity: 'O(n) time for a string of length n. The visualization caps s at 30 characters.',
  question: "Compute the vowel count divided by the consonant count, rounded down.",
  approaches: [
    { name: "Single pass count", intuition: "Count vowels and consonants in one pass, then divide.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Education', input: '{"s":"education"}' },
    { label: 'Vowels only', input: '{"s":"aeiou"}' },
    { label: 'One letter', input: '{"s":"a"}' },
    { label: 'Repeated letters', input: '{"s":"aaaa"}' },
    { label: 'Thirty characters with spaces', input: '{"s":"aeiou aeiou aeiou aeiou aeiou "}' },
    { label: 'Long run: 30 characters', input: '{"s":"m  amkbfey qbk xixpuwqsgv tpmk"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Characters of s" length={run.input.s.length} valueAt={index => (run.input.s[index] === ' ' ? '␠' : run.input.s[index])} active={step.index} />
    <output aria-label="Counts">{`Vowels ${step.vowels}; consonants ${step.consonants}; score ${step.score}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function VowelConsonantScore() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only letters count: vowels are a, e, i, o and u, and every other letter is a consonant.</p>
    <p>The score is the vowel count divided by the consonant count, rounded down, and it is 0 when there are no consonants.</p>
  </>} />
}
