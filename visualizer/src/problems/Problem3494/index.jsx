import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'prefix', label: 'Skills', description: 'Add up the wizard skills so each wizard has a running load.' },
    { id: 'gap', label: 'Gap', description: 'Find how late this potion must start for every wizard to be free.' },
    { id: 'start', label: 'Start', description: 'Fix the start time of this potion.' },
    { id: 'done', label: 'Result', description: 'Add the last potion’s pass through every wizard.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with skill and mana arrays',
  url: 'https://leetcode.com/problems/find-the-minimum-amount-of-time-to-brew-potions/',
  complexity: 'O(n * m) time and O(n + m) space for n wizards and m potions.',
  question: "Find the minimum time to brew each potion across wizards whose skill and mana rules create a chain of waits.",
  approaches: [
    { name: "Prefix-sum recurrence", intuition: "Use prefix sums of skill to compute each potion's start time from the previous one.", time: "O(n m)", space: "O(n + m)" },
  ],
  examples: [
    { label: 'Example', input: '{"skill":[2,3,1],"mana":[4,2]}' },
    { label: 'One potion', input: '{"skill":[3,1],"mana":[2]}' },
    { label: 'Single pair', input: '{"skill":[4],"mana":[9]}' },
    { label: 'Equal values tie', input: '{"skill":[5,5,5],"mana":[5,5,5]}' },
    { label: 'Largest values', input: '{"skill":[20,1,20,1,20,1,20,1,20,1,20,1],"mana":[1,20,1,20,1,20,1,20,1,20,1,20]}' },
    { label: 'Long run: 12 pairs', input: '{"skill":[3,16,10,4,3,8,5,18,1,13,3,5],"mana":[4,15,16,10,15,16,18,4,9,13,18,14]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Potion start time" length={run.input.mana.length} valueAt={i => step.start[i] ?? '—'}
      active={step.potion >= 0 ? step.potion : 0} roleAt={i => (i < step.start.length ? 'started' : '')} />
    <output aria-label="Brewing state">{step.result !== null ? `Total time ${step.result}` : `Potion ${Math.max(0, step.potion)}, wizard ${step.wizard >= 0 ? step.wizard : '-'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FindTheMinimumAmountOfTimeToBrewPotions() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each wizard handles one potion at a time, and a potion moves on immediately. So potion j can begin only late enough that, for every wizard, the previous potion has already left that wizard.</p>
    <p>The prefix sums turn each wizard’s workload into a cumulative boundary, so every check is a single expression rather than a simulation.</p>
  </>} />
}
