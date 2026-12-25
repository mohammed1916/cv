import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import PairCountView from './PairCountView'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  number: '3339',
  phases: [
    { id: 'setup', label: 'Setup', description: 'Count the even and odd values.' },
    { id: 'init', label: 'Length 1', description: 'Each single entry starts with no pairs.' },
    { id: 'extend', label: 'Extend', description: 'Add one entry and update the table.' },
    { id: 'done', label: 'Result', description: 'Read the target row.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (length), m (largest value) and k (good pairs)',
  url: 'https://leetcode.com/problems/find-the-number-of-k-even-arrays/',
  complexity: 'O(n * k) time and O(k) space with modular arithmetic. Reading used here: a pair is good when both entries are even, which is the parity condition behind a*b-a-b being even; the answer is taken modulo 1000000007. The visualization caps n at 12 and m at 30.',
  question: "Count arrays of length n with values from 1 to m where exactly k pairs of adjacent entries are both even.",
  approaches: [
    { name: "Dynamic programming over positions", intuition: "Track the number of arrays by their last value's parity and the even pairs so far.", time: "O(n * k)", space: "O(k)" },
  ],
  examples: [
    { label: 'Small table', input: '{"n":4,"m":5,"k":2}' },
    { label: 'Single good pair', input: '{"n":3,"m":4,"k":1}' },
    { label: 'Smallest values', input: '{"n":1,"m":1,"k":0}' },
    { label: 'Single row, widest', input: '{"n":1,"m":30,"k":0}' },
    { label: 'Largest allowed values', input: '{"n":12,"m":30,"k":11}' },
    { label: 'Long run: 10 by 25', input: '{"n":10,"m":25,"k":5}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <PairCountView run={run} step={step} />;

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true; } catch { return false; }
});
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === "requirements"),
  strategy: usableCases.filter(item => item.origin === "strategy"),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined;

export default function KEvenArrays() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      template={template}
      edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ step }) => (
        <>
          <p>Each new entry either makes the pair with the previous one good (only an even entry after an even entry) or not. The table tracks the two parities separately, so the transition is a pair of sums.</p>
          <p>{step.phase === 'done' ? `The answer is ${step.result} modulo 1000000007.` : 'The table is rebuilt from the previous length on every step.'}</p>
        </>
      )}
    />
  )
}
