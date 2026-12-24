import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import WindowFlipView from './WindowFlipView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Zero operations already reach the original string.' },
    { id: 'window', label: 'Window', description: 'Each window start adds an independent flip.' },
    { id: 'done', label: 'Result', description: 'Report the reachable count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (binary string) and k (window length)',
  url: 'https://leetcode.com/problems/number-of-distinct-binary-strings-after-applying-operations/',
  complexity: 'O(n - k) time with the power-of-two count, since the windows are linearly independent over GF(2). The visualization caps s at 12 bits.',
  question: "Count the distinct binary strings reachable from s by repeatedly flipping a window of length k.",
  approaches: [
    { name: "Count free positions over GF(2)", intuition: "Each window is a vector over GF(2), and the reachable set is a coset of their span, so count the powers of two.", time: "O(n - k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"s":"101101","k":3}' },
    { label: 'Whole string', input: '{"s":"0000","k":4}' },
    { label: 'Pairs', input: '{"s":"1100110","k":2}' },
    { label: 'Single digit', input: '{"s":"1","k":1}' },
    { label: 'Equal digits', input: '{"s":"0000","k":4}' },
    { label: 'Largest length', input: '{"s":"101010101010","k":6}' },
    { label: 'Long run: 12 digits', input: '{"s":"100011001111","k":11}' },
  ],
}

const renderVisualStep = ({ run, step }) => <WindowFlipView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DistinctBinaryStrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Flipping a window is XOR with a fixed 0/1 pattern. Window starts have distinct leading positions, so no combination of them cancels to nothing, and each window doubles the set of strings.</p>
  </>} />
}
