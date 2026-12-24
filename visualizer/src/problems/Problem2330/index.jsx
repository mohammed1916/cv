import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2330',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Lowercase string (e.g. kitten)',
  url: 'https://leetcode.com/problems/valid-palindrome-iv/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the string at 20 letters.',
  question: "Decide whether a string can become a palindrome by changing at most two characters.",
  approaches: [
    { name: "Count mismatched pairs", intuition: "Compare each mirrored pair of characters and count the mismatches.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Two mismatches', input: 'kitten' },
    { label: 'Three mismatches', input: 'harbors' },
    { label: 'Odd length', input: 'abcdeba' },
    { label: 'Single letter', input: 'a' },
    { label: 'Equal ends, no change', input: 'aa' },
    { label: 'Longest input, 20 letters', input: 'abcdefghijklmnopqrst' },
    { label: 'Long run: 20 letters', input: 'dqexgurhvlzjsqanoscv' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
        <IndexedSequence label="letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.l}
          roleAt={i => (i === step.l ? 'l' : i === step.r ? 'r' : step.l >= 0 && (i < step.l || i > step.r) ? 'done' : step.match === false && (i === step.l || i === step.r) ? 'mismatch' : '')} />
        <output aria-label="Mismatches">{`mismatches ${step.mismatches} of ${Math.floor(run.input.s.length / 2)} pairs checked`}</output>
        <p role="status">{step.message}</p>
      </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2330Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={() => <>
        <p>A palindrome matches each letter with its mirror. Walk l and r inward from both ends, comparing one pair at a time.</p>
        <p>Each mismatched pair needs one change, and one change can fix only one pair. Two changes are enough exactly when there are at most two mismatched pairs.</p>
        <p>The problem allows one or two changes rather than zero. A string that already matches can still be changed twice at the same mirror pair, so a palindrome with no mismatch is also accepted.</p>
      </>}
    />
  )
}
