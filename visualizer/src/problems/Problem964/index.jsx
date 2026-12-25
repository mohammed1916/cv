import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem964Scene from './Problem964Scene'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Base digits', description: 'Write the target in the chosen base.' },
    { id: 'digit', label: 'Place', description: 'Take the next place and its digit.' },
    { id: 'first', label: 'Lowest place', description: 'The lowest place starts both running totals.' },
    { id: 'compare', label: 'Update totals', description: 'Keep the cheaper of two ways for each running total.' },
    { id: 'done', label: 'Answer', description: 'Combine the totals into the operator count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with x (2 to 100) and target (1 to 1000000000)',
  url: 'https://leetcode.com/problems/least-operators-to-express-number/',
  complexity: 'O(log target) time and O(1) space: one pass over the base digits of the target.',
  question: 'Using only copies of one number x and the four arithmetic operators, build a target with the fewest operators.',
  approaches: [
    { name: 'Base-x digits with two running totals', intuition: 'Each place of the target in base x can be reached by adding copies or by borrowing from the next power. Keep the cheapest cost for both choices.', time: 'O(log target)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Base 2 with a small target', input: '{"x":2,"target":12}' },
    { label: 'Base 6', input: '{"x":6,"target":40}' },
    { label: 'Target equals the base', input: '{"x":7,"target":7}' },
    { label: 'Base 10 with a large target', input: '{"x":10,"target":987654}' },
    { label: 'Largest target, base 3', input: '{"x":3,"target":1000000000}' },
  ],
}

export default function Problem964Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem964Scene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>{step.why}</p>
  </>} />
}
