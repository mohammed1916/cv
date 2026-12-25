import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Length', description: 'Check that the word has at least three characters.' },
    { id: 'scan', label: 'Scan', description: 'Check each character and note whether a vowel or consonant has appeared.' },
    { id: 'reject', label: 'Reject', description: 'A rule is broken, so the word is not valid.' },
    { id: 'done', label: 'Complete', description: 'Report whether the word is valid.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with word: 1 to 20 characters from letters, digits, @, # and $',
  url: 'https://leetcode.com/problems/valid-word/',
  complexity: 'O(n) time for a word of length n. The visualization caps words at 20 characters.',
  question: "Decide whether a word is valid: long enough, made only of allowed characters, and containing at least one vowel and one consonant.",
  approaches: [
    { name: "Single scan with flags", intuition: "Reject at the first disallowed character, and track vowel and consonant flags during the same pass.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Valid', input: '{"word":"234Adas"}' },
    { label: 'Missing vowel', input: '{"word":"b3"}' },
    { label: 'Symbol', input: '{"word":"a3$e"}' },
    { label: "Single letter", input: "{\"word\":\"a\"}" },
    { label: "Longest allowed word", input: "{\"word\":\"AeiBCDFGHJKLMNPQRSTU\"}" },
    { label: "Digits and letters", input: "{\"word\":\"7e9Q\"}" },
    { label: "Symbols at both ends", input: "{\"word\":\"$ab#\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Characters" length={run.input.word.length} valueAt={index => run.input.word[index]} active={step.index} />
    <output aria-label="Flags">{`Vowel seen: ${step.hasVowel ? 'yes' : 'no'}; consonant seen: ${step.hasConsonant ? 'yes' : 'no'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ValidWord() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The word is rejected at the first character that is not a letter or digit, since no later check can repair it.</p>
    <p>A vowel and a consonant can each appear anywhere, so both flags are tracked during one scan.</p>
  </>} />
}
