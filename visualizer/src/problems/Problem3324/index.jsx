import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty screen.' },
    { id: 'append', label: 'Key 1', description: 'Append an a to the screen.' },
    { id: 'advance', label: 'Key 2', description: 'Advance the last letter to the next letter.' },
    { id: 'done', label: 'Complete', description: 'Every screen shown is recorded.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with target: 1 to 5 lowercase letters',
  url: 'https://leetcode.com/problems/find-the-sequence-of-strings-appeared-on-the-screen/',
  complexity: 'O(L * 26) screens for a target of length L. The visualization caps the target at 5 letters.',
  question: "Find the sequence of strings that appear on a screen while typing a target, using only the allowed key presses.",
  approaches: [
    { name: "Simulate typing each step", intuition: "Simulate each key press and record the screen after every step.", time: "O(L * 26)", space: "O(L)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"target":"abc"}' },
    { label: 'Example 2', input: '{"target":"he"}' },
    { label: 'Single letter', input: '{"target":"a"}' },
    { label: 'Repeated letter', input: '{"target":"aaaaa"}' },
    { label: 'Longest allowed target', input: '{"target":"zyxwv"}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Screens shown" length={step.screens.length} valueAt={index => step.screens[index]} active={step.screens.length - 1} />
    <output aria-label="Screen">{`Current screen: ${step.screen || '(empty)'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ScreenSequence() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Typing a target letter means appending an a and then advancing the last letter to the target, one step per press.</p>
    <p>Each earlier letter is fixed once a new letter is appended after it, so this order of presses is the shortest possible.</p>
  </>} />
}
