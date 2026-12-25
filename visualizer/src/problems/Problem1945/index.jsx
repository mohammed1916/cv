import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '1945',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with s and k (e.g. {"s":"hello","k":2})',
  url: 'https://leetcode.com/problems/sum-of-digits-of-string-after-convert/',
  complexity: 'O(n + d k) time where n is the string length and d the digit count of the intermediate values.',
  question: "Convert a string of letters to digits, sum the digits, and repeat the digit sum a given number of times.",
  approaches: [
    { name: "Convert and repeat", intuition: "Turn letters into their alphabet positions, sum digits once, then sum again k minus one times.", time: "O(n + k * digits)", space: "O(n)" },
  ],
  examples: [
    { label: 'Two transforms', input: '{"s":"hello","k":2}' },
    { label: 'One transform', input: '{"s":"abc","k":1}' },
    { label: 'Single letter', input: '{"s":"a","k":1}' },
    { label: 'Repeated letter, largest k', input: '{"s":"zz","k":6}' },
    { label: 'Long run: twelve letters', input: '{"s":"mpuhyhihofax","k":6}' },
  ],
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => <>
      {step.pieces && <p aria-label="Letter positions">Letters as numbers: <strong>{step.pieces.join(' · ')}</strong></p>}
      <p>Current value: <strong style={{ fontFamily: 'monospace', fontSize: '1.2rem' }}>{step.value}</strong></p>
      <p>Transforms done: {step.step} of {step.k}</p>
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

export default function Problem1945Visualizer() {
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
