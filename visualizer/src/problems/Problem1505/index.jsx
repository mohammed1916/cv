import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the digits and the swap budget.' },
    { id: 'move', label: 'Move digit', description: 'Bring the smallest reachable digit to this position.' },
    { id: 'done', label: 'Complete', description: 'Report the smallest reachable number.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with num (a string of 1 to 8 digits) and k (0 to 20)',
  url: 'https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/',
  complexity: 'O(n * k) time for the visualization, where the window of each position is at most k digits.',
  question: "Make the smallest number reachable from a digit string using at most k adjacent swaps.",
  approaches: [
    { name: "Greedy smallest reachable digit", intuition: "At each position pick the smallest digit within the remaining swap budget and bring it forward.", time: "O(n * k)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four digits, four moves', input: '{"num":"8136","k":4}' },
    { label: 'Three digits, one move', input: '{"num":"907","k":1}' },
    { label: 'Single digit', input: '{"num":"7","k":3}' },
    { label: 'Repeated digits', input: '{"num":"1111","k":2}' },
    { label: 'Largest digits', input: '{"num":"98765432","k":20}' },
    { label: 'Long run: 8 digits', input: '{"num":"09087400","k":12}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Digits" length={step.digits.length} valueAt={i => step.digits[i]} active={step.index}
      roleAt={i => {
        if (step.reach === undefined) return i < step.index ? 'fixed' : ''
        if (i === step.index) return 'l'
        if (i === step.reach) return 'r'
        if (i > step.index && i < step.reach) return 'window'
        return i < step.index ? 'fixed' : ''
      }} />
    {step.reach !== undefined && <p>Window of digits within reach: positions {step.index} to {step.reach}. Smallest digit found: {step.digits[step.index]} from position {step.best}.</p>}
    <output aria-label="Swaps left">{`Swaps left: ${step.left}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumIntegerAfterSwaps() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The smallest digit reachable within the remaining budget is brought to the front, then the same idea applies to the next position.</p>
    <p>Taking the earliest copy of a tied digit keeps the cost as low as possible, which leaves the most budget for later positions.</p>
  </>} />
}
