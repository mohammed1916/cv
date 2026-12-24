import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Order players and trainers by ability.' },
    { id: 'match', label: 'Match', description: 'The trainer is at least as strong as the next player.' },
    { id: 'skip', label: 'Skip', description: 'The trainer is too weak for the next player.' },
    { id: 'done', label: 'Complete', description: 'Report the number of matches.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with players and trainers (1 to 8 abilities each, 1 to 20)',
  url: 'https://leetcode.com/problems/maximum-matching-of-players-with-trainers/',
  complexity: 'O(n log n + m log m) time for n players and m trainers. The visualization caps each list at 8.',
  question: "Match players to trainers so that each player's ability is at most the trainer's, and count the most matches.",
  approaches: [
    { name: "Sort and greedy match", intuition: "Sort both lists and match each player with the smallest trainer that can handle them.", time: "O(n log n + m log m)", space: "O(1)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"players":[5,2,9,3],"trainers":[4,10,1,6]}' },
    { label: 'Weak trainers', input: '{"players":[6,6],"trainers":[2,3]}' },
    { label: 'One player, one trainer', input: '{"players":[4],"trainers":[4]}' },
    { label: 'Equal abilities', input: '{"players":[5,5,5],"trainers":[5,5]}' },
    { label: 'Extremes, eight each', input: '{"players":[20,1,20,1,20,1,20,1],"trainers":[20,1,20,1,20,1,20,1]}' },
    { label: 'Long run: 8 and 8', input: '{"players":[11,19,20,15,6,3,1,12],"trainers":[10,14,9,11,5,11,8,14]}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <IndexedSequence label="Sorted players (next = weakest unmatched)" length={step.ps.length} valueAt={index => step.ps[index]}
      active={step.next < step.ps.length ? step.next : -1} roleAt={index => (index < step.next ? 'matched' : '')} />
    <IndexedSequence label="Sorted trainers (current trainer marked)" length={step.ts.length} valueAt={index => step.ts[index]}
      active={step.ts.indexOf(step.trainer)} roleAt={index => (index < step.ts.indexOf(step.trainer) ? 'passed' : '')} />
    <output aria-label="Trainer">{`Current trainer: ${step.trainer === -1 ? 'none' : step.trainer}; matches: ${step.matches}`}</output>
    <p>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PlayersAndTrainers() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Matching the weakest player each trainer can handle keeps the strongest players available for the strongest trainers.</p>
    <p>A trainer who cannot train the weakest remaining player cannot train anyone else left, so skipping that trainer loses nothing.</p>
  </>} />
}
