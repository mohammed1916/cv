import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem1896Scene from './Problem1896Scene'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import OverviewVisual from './OverviewVisual';

const definition = {
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with expression (digits 0 and 1, operators & and |, parentheses)',
  url: 'https://leetcode.com/problems/minimum-cost-to-change-the-final-value-of-expression/',
  complexity: 'One pass over the characters, with a constant amount of work per group. Visual limit: 15 characters.',
  question: 'Given a boolean expression with and, or and parentheses, find the fewest edits that flip its final value.',
  approaches: [
    { name: 'Price each group both ways', intuition: 'For every group, store the cheapest edits to make it 0 and to make it 1, then combine the two parts.', time: 'O(n)', space: 'O(n)' },
  ],
  examples: [
    { label: 'Single digit', input: '{"expression":"1"}' },
    { label: 'Two zeros', input: '{"expression":"0&0"}' },
    { label: 'Operator first', input: '{"expression":"1|0&1"}' },
    { label: 'Grouped', input: '{"expression":"(0|1)&1"}' },
    { label: 'Nested groups', input: '{"expression":"((1&0)|1)&(0|0)"}' },
  ],
}

export default function Problem1896Visualizer() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem1896Scene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    {step.why && <p>{step.why}</p>}
  </>} />
}
