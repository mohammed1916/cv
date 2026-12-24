import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Sort positions', description: 'Separate the letter positions from the special character positions.' },
    { id: 'letters', label: 'Reverse letters', description: 'Reverse the letters within the letter positions.' },
    { id: 'specials', label: 'Reverse specials', description: 'Reverse the special characters within their own positions.' },
    { id: 'done', label: 'Complete', description: 'Return the rebuilt string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String (JSON object with s)',
  url: 'https://leetcode.com/problems/reverse-letters-then-special-characters-in-a-string/',
  complexity: 'O(n) time and O(n) space. The visualization caps input at 30 characters.',
  question: "Reverse the letters among letter positions, then reverse the special characters among their own positions.",
  approaches: [
    { name: "Two index lists", intuition: "Record each class's positions, reverse each class's contents, and place them back.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"s":"ab-cd"}' },
    { label: 'Two specials', input: '{"s":"a!b@c"}' },
    { label: 'One letter', input: '{"s":"a"}' },
    { label: 'Repeated specials', input: '{"s":"!!--"}' },
    { label: 'Thirty characters, all kinds', input: '{"s":"Ab!c@d#e-Ab!c@d#e-Ab!c@d#e-AbC"}' },
    { label: 'Long run: 30 characters', input: '{"s":"@-@!A@c!!baCACB#cB#Cbcac#BAC"}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="String" length={step.chars.length} valueAt={i => step.chars[i]} active={-1}
      roleAt={i => (step.moved.includes(i) ? 'moved' : '')} />
    <output aria-label="Current string">{`Current: ${step.chars.join('')}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ReverseLettersThenSpecialCharacters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Letters and special characters never trade places, so each kind is reversed only among its own positions.</p>
  </>} />
}
