import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'No hats', description: 'Nobody has a hat yet; the empty set has one assignment.' },
    { id: 'hat', label: 'Next hat', description: 'Offer this hat to each person who likes it and who has none yet.' },
    { id: 'done', label: 'Complete', description: 'Report the assignments in which everyone has a hat.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Preferences (JSON object with hats as one list of hat numbers per person)',
  url: 'https://leetcode.com/problems/number-of-ways-to-wear-different-hats-to-each-other/',
  complexity: 'O(40 * 2^n * n) time and O(2^n) space. The visualization caps the group at 5 people.',
  question: "Count the ways to assign each person a distinct hat so that every hat is worn by one person.",
  approaches: [
    { name: "Bitmask DP over hats", intuition: "Process hats in order with a bitmask of people who have already been given one.", time: "O(40 2^n n)", space: "O(2^n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"hats":[[3,4],[4,5],[5]]}' },
    { label: 'Example 2', input: '{"hats":[[3,5,1],[3,5]]}' },
    { label: 'One person, one hat', input: '{"hats":[[1]]}' },
    { label: 'Equal hat lists', input: '{"hats":[[3,4],[3,4]]}' },
    { label: 'Largest hat numbers', input: '{"hats":[[40,39,38,37,36],[1,2,3,4,5],[40,1,2]]}' },
    { label: 'Long run: 5 people', input: '{"hats":[[2,20,8,23,10],[25,24,20,23,37],[16,33,17,19,22],[23,28,17,22,19],[35,22,3,37,38]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const n = run.hats.length
    return <>
      <DPTable title="ways[mask]: people in mask have hats" values={[step.dp]} rowLabels={['ways']}
        columnLabels={step.dp.map((_, mask) => mask.toString(2).padStart(n, '0'))} />
      <output aria-label="Status">{step.hat === null ? step.message : `Hat ${step.hat}: ${step.message}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DifferentHats() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A mask records which people already wear a hat. Hats are processed one at a time, so no hat can be given twice.</p>
    <p>Offering a hat either leaves a mask alone or adds one person who likes it, which is why each hat contributes at most once.</p>
  </>} />
}
