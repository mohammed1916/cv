import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Prepare two sets.' },
    { id: 'collect', label: 'Collect', description: 'Record each letter by case.' },
    { id: 'count', label: 'Count', description: 'Check each lowercase letter.' },
    { id: 'done', label: 'Complete', description: 'Return the count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with "word" (English letters), JSON',
  url: 'https://leetcode.com/problems/count-the-number-of-special-characters-i/',
  complexity: 'O(n) time and O(1) extra space for 52 letters. The visualization caps input at 30 letters.',
  question: "Count the letters that appear in both lowercase and uppercase in a string.",
  approaches: [
    { name: "Membership check per letter", intuition: "A letter counts when its uppercase form is also present, checked in constant time per distinct lowercase letter.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"word":"aaAbcBC"}' },
    { label: 'Example 2', input: '{"word":"abBCab"}' },
    { label: "Single letter", input: "{\"word\":\"a\"}" },
    { label: "Case pair", input: "{\"word\":\"aA\"}" },
    { label: "Longest allowed: 30 letters", input: "{\"word\":\"aAbBcCaAbBcCaAbBcCaAbBcCaAbBcC\"}" },
    { label: "Long run: 30 letters", input: "{\"word\":\"DbAcBdCaDbAcBdCaDbAcBdCaDbAcBd\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label='Characters of word' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountTheNumberOfSpecialCharactersI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A letter is counted when its uppercase form is also present, which is a constant-time membership check.</p>
    <p>Each distinct lowercase letter is considered once, so repeats do not inflate the count.</p>
  </>} />
}
