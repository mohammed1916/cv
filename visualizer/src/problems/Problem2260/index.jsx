import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import HashMapView from '../../components/shared/HashMapView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty table', description: 'No card has been seen yet.' },
    { id: 'scan', label: 'New card', description: 'Record this card’s index for later.' },
    { id: 'match', label: 'Repeat found', description: 'Measure the run from the last copy to here.' },
    { id: 'done', label: 'Best run', description: 'Report the shortest run, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Cards as JSON: {"cards": [...]}',
  url: 'https://leetcode.com/problems/minimum-consecutive-cards-to-pick-up/',
  complexity: 'O(n) time and O(n) space for the last-seen table. The visualization caps input at 20 cards.',
  question: "Find the shortest run of consecutive cards that contains two cards with the same value.",
  approaches: [
    { name: "Last occurrence map", intuition: "Scan the cards and, for each card, compare its index with the last index where the same value appeared.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: seven cards with repeats', input: '{"cards":[8,2,8,5,1,9,0]}' },
    { label: 'Own: three cards with a zero', input: '{"cards":[99,0,42]}' },
    { label: 'Single card', input: '{"cards":[5]}' },
    { label: 'Repeated value', input: '{"cards":[4,4,4,4]}' },
    { label: 'Twenty cards, extreme values', input: '{"cards":[99,0,99,0,99,0,99,0,99,0,99,0,99,0,99,0,99,0,99,0]}' },
    { label: 'Long run: 20 cards', input: '{"cards":[66,9,98,15,22,9,44,87,73,2,66,80,67,54,41,8,48,76,98,86]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Cards" length={run.input.cards.length} valueAt={i => run.input.cards[i]} active={step.index}
      roleAt={i => (step.runStart >= 0 && i >= step.runStart && i <= step.index ? 'run' : '')} />
    <HashMapView maps={step.maps} ops={step.ops} />
    <output aria-label="Best run">{`Best run: ${step.best === -1 ? 'none yet' : step.best}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ConsecutiveCards() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Only the latest copy of each value matters, because the nearest earlier copy always makes the shortest run ending here.</p>
    <p>Each card is read once, and each lookup is a single hash map step.</p>
  </>} />
}
