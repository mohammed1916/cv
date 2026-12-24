import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Look at the five cards.' },
    { id: 'flush', label: 'Suits', description: 'Check whether every suit matches.' },
    { id: 'rank', label: 'Ranks', description: 'Count how many cards share each rank.' },
    { id: 'done', label: 'Complete', description: 'Grade the hand.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with ranks (five integers 1 to 13) and suits (five letters a to d)',
  url: 'https://leetcode.com/problems/best-poker-hand/',
  complexity: 'O(1) time, since a hand has five cards.',
  question: "Classify a five-card poker hand as the best hand it forms.",
  approaches: [
    { name: "Count suits and ranks", intuition: "Count the suits and the rank frequencies, then match the counts to the hand categories.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Flush', input: '{"ranks":[13,2,3,1,9],"suits":["a","a","a","a","a"]}' },
    { label: 'Pair', input: '{"ranks":[4,4,2,6,10],"suits":["a","b","c","d","a"]}' },
    { label: 'Three of a kind', input: '{"ranks":[5,5,5,2,9],"suits":["a","b","c","d","a"]}' },
    { label: 'High card', input: '{"ranks":[1,3,5,7,9],"suits":["a","b","c","d","a"]}' },
    { label: 'Flush with top ranks', input: '{"ranks":[13,13,12,11,1],"suits":["d","d","d","d","d"]}' },
    { label: 'Long run: random hand', input: '{"ranks":[2,3,11,8,8],"suits":["b","d","d","b","b"]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="ranks" length={run.input.ranks.length} valueAt={i => run.input.ranks[i]} active={step.index ?? -1}
      roleAt={i => run.input.suits[i]} />
    <p aria-label="Hand">{`Suits all match: ${step.flush === null ? '(not yet)' : String(step.flush)}; largest rank group: ${step.most ?? '(not yet)'}`}</p>
    <output aria-label="Status">{step.message}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function BestPokerHand() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A flush needs one suit throughout, which outranks every pair-based hand.</p>
    <p>Otherwise the hand is graded by its largest group of equal ranks: three or more is a triple, two is a pair, and one is high card.</p>
  </>} />
}
