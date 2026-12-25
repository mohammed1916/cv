import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1952',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer n from 1 to 100',
  url: 'https://leetcode.com/problems/three-divisors/',
  complexity: 'O(n) trial division for the visualization. A square-root bound works for larger n.',
  question: "Decide whether an integer has exactly three positive divisors.",
  approaches: [
    { name: "Square of a prime", intuition: "Count divisors up to the square root; exactly three divisors happens only for the square of a prime.", time: "O(sqrt n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Square of a prime (9)', input: '9' },
    { label: 'Not three divisors (12)', input: '12' },
    { label: 'One', input: '1' },
    { label: 'Square of a composite (64)', input: '64' },
    { label: 'Largest allowed: 100', input: '100' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <>
      <IndexedSequence label={`Candidates 1 to ${run.input.n}`} length={run.input.n} valueAt={i => i + 1}
        active={step.d > 0 ? step.d - 1 : -1}
        roleAt={i => (step.found.includes(i + 1) ? 'written' : '')} />
      <output aria-label="Divisors found">Divisors so far: {step.found.join(', ') || 'none'}</output>
    </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem1952Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
