import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'No power value is decided yet.' },
    { id: 'power', label: 'Skip or cast', description: 'Compare skipping this power with casting all spells of it.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum total damage.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array of spell powers from 1 to 10 (JSON)',
  url: 'https://leetcode.com/problems/maximum-total-damage-with-spell-casting/',
  complexity: 'O(m^2) time for the direct scan over m distinct powers, and O(m) space. The visualization caps input at 10 spells.',
  question: "Choose spells to cast so the total damage is maximised, where casting a power blocks powers close to it.",
  approaches: [
    { name: "Dynamic programming over sorted powers", intuition: "Spells with equal power are cast together, and each power only looks back at powers far enough below it.", time: "O(m^2)", space: "O(m)" },
  ],
  examples: [
    { label: 'Four spells, two equal', input: '[5,5,2,9]' },
    { label: 'Five spells, mixed', input: '[6,1,9,3,2]' },
    { label: "Single spell", input: "[4]" },
    { label: "Equal powers", input: "[10, 10, 10, 10, 10]" },
    { label: "Long run: ten spells", input: "[3, 9, 1, 7, 10, 2, 8, 4, 6, 5]" },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Distinct powers, smallest first" length={step.vals.length} valueAt={index => step.vals[index]} active={step.i - 1} />
    <IndexedSequence label="Best total using the first i distinct powers" length={step.best.length} valueAt={index => step.best[index]} active={step.i} />
    <output aria-label="Step">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SpellDamage() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Spells with the same power do not block each other, so all of them are cast or none are.</p>
    <p>Casting a power blocks the powers one and two below and above it, so the best choice before it uses only powers at most three below.</p>
  </>} />
}
