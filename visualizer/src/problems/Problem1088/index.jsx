import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ConfusingLanesView from './ConfusingLanesView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1088',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer n from 1 to 1000 (e.g. 20)',
  url: 'https://leetcode.com/problems/confusing-number-ii/',
  complexity: 'O(V) time and O(depth) recursion space, where V is the number of valid digit strings up to n (at most about 5 per digit). The visualization caps n at 1000; the official bound was not verified.',
  question: "Count the numbers up to n that are confusing: rotating every digit gives a valid number that differs from the original.",
  approaches: [
    { name: "DFS building valid numbers", intuition: "Grow numbers from rotatable digits, prune when they exceed n, and check each candidate for a different rotation.", time: "O(V)", space: "O(depth)" },
  ],
  examples: [
    { label: 'n = 30', input: '30' },
    { label: 'n = 250', input: '250' },
    { label: 'Smallest n', input: '1' },
    { label: 'First confusing digit 6', input: '6' },
    { label: 'Largest n', input: '1000' },
    { label: 'Long run: n = 857', input: '857' },
  ],
}

export default function ConfusingNumberII() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => <ConfusingLanesView run={run} step={step} />}
      renderReasoning={({ run, step }) => (
        <p>
          Every number is built from valid digits, and its rotation is built alongside it, so each check is one comparison.
          {run ? ` ${run.answer} number${run.answer === 1 ? '' : 's'} from 1 to ${run.input} are confusing.` : ''} {step.phase === 'prune' ? 'Once a number passes n, every extension of it does too.' : ''}
        </p>
      )}
    />
  )
}
