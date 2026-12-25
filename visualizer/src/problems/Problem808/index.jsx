import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Units', description: 'Convert millilitres to 25 ml units.' },
    { id: 'done', label: 'Result', description: 'Read the probability for the start state.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'n in millilitres (JSON integer)',
  url: 'https://leetcode.com/problems/soup-servings/',
  complexity: 'O(units^2) states with a memo, and the units are capped at 200 by the closed-form stop.',
  question: "Two soups start with n millilitres each; each turn one of four portions is chosen with equal chance, and you must return the probability that soup A empties first, counting a tie as one half.",
  approaches: [
    { name: "Memoised DP over volumes", intuition: "The state is the pair of remaining volumes in units. Cap n once it is large enough that the answer is effectively 1, then recurse on the four portions.", time: "O(n^2) states", space: "O(n^2) memo" },
  ],
  examples: [
    { label: 'Small', input: '100' },
    { label: 'Medium', input: '300' },
    { label: 'Large', input: '5000' }, { label: 'No soup', input: '0' }, { label: 'Largest allowed', input: '10000' }, { label: 'Long run: 9999', input: '9999' },
  ],
}

export default function SoupServings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => <>
    <RecordStateTable label="States evaluated (A units, B units, chance)" columns={['A units', 'B units', 'chance']}
      rows={step.rows.map(r => ({ 'A units': r.a, 'B units': r.b, chance: r.p }))} activeRow={-1} />
    <output aria-label="Step">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>Each turn chooses one of four pours with equal chance. When one side is empty first, the outcome is decided; when both are empty together, it counts as a half.</p>
    <p>Beyond a few hundred millilitres the chance is so close to 1 that the table is not needed.</p>
  </>} />
}
