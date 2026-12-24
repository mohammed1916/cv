import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin the first block with no faces seen.' },
    { id: 'roll', label: 'Roll', description: 'Add this roll to the current block.' },
    { id: 'block', label: 'Block done', description: 'Every face has appeared, so a block closes and the count grows.' },
    { id: 'done', label: 'Complete', description: 'Report the shortest impossible length.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with rolls (values 1 to k) and k (1 to 4)',
  url: 'https://leetcode.com/problems/shortest-impossible-sequence-of-rolls/',
  complexity: 'O(n) time with a set of at most k faces. The visualization caps input at 10 rolls.',
  question: "Find the length of the shortest sequence of die rolls that cannot be formed as a subsequence of the given rolls.",
  approaches: [
    { name: "Greedy collect segments", intuition: "Scan the rolls and close a segment each time every face has appeared; the next unseen face is the answer.", time: "O(n)", space: "O(k)" },
  ],
  examples: [
    { label: 'Six rolls, k 3', input: '{"rolls":[1,3,2,3,1,2],"k":3}' },
    { label: 'Eight rolls, k 4', input: '{"rolls":[4,4,1,2,1,3,2,4],"k":4}' },
    { label: 'Single roll, k one', input: '{"rolls":[1],"k":1}' },
    { label: 'Repeated faces', input: '{"rolls":[2,2,2],"k":2}' },
    { label: 'Largest input: 10 rolls', input: '{"rolls":[4,1,2,3,4,1,2,3,4,1],"k":4}' },
    { label: 'Long run: 10 rolls', input: '{"rolls":[1,2,3,2,2,3,1,2,3,2],"k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Rolls" length={run.input.rolls.length} valueAt={i => run.input.rolls[i]} active={step.index} roleAt={i => (i < step.index ? 'past' : '')} />
    <output aria-label="Faces in current block">{`Faces in current block: ${step.seen.join(', ') || 'none'}. Complete blocks: ${step.blocks}`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function ShortestImpossibleRolls() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Every sequence of length blocks+1 that uses each face in turn must skip some face in the last incomplete block, so the answer is one more than the number of complete blocks.</p>
    <p>Cutting greedily at the earliest point where all faces have appeared gives the most blocks, which is what makes the bound tight.</p>
  </>} />
}
