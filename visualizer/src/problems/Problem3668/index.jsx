import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Mark', description: 'Put the friend IDs in a set.' },
    { id: 'keep', label: 'Keep', description: 'This participant is a friend, so it joins the answer.' },
    { id: 'skip', label: 'Skip', description: 'This participant is not a friend.' },
    { id: 'done', label: 'Result', description: 'The answer keeps finishing order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with order and friends',
  url: 'https://leetcode.com/problems/restore-finishing-order/',
  complexity: 'O(n) time and O(n) space for one pass over the finishing order. The visualization caps order at 12 participants.',
  question: "Restore the finishing order of participants, given the original order and the friends in it.",
  approaches: [
    { name: "Single pass with marks", intuition: "Walk the finishing order once and keep friends in the order they appear.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"order":[5,3,1,4,2],"friends":[2,4]}' },
    { label: 'Single friend', input: '{"order":[3,1,2],"friends":[2]}' },
    { label: 'One person', input: '{"order":[1],"friends":[1]}' },
    { label: 'Friends in order', input: '{"order":[1,2],"friends":[1,2]}' },
    { label: 'Reversed order', input: '{"order":[12,11,10,9,8,7,6,5,4,3,2,1],"friends":[1,4,7,10,12]}' },
    { label: 'Long run: 12 people, 8 friends', input: '{"order":[5,3,4,6,9,8,7,12,1,11,2,10],"friends":[1,2,4,6,8,9,11,12]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="order" length={run.input.order.length} valueAt={i => run.input.order[i]} active={step.index}
      roleAt={i => (run.input.friends.includes(run.input.order[i]) ? 'friend' : '')} />
    <output aria-label="Answer so far">{`answer = [${step.kept.join(', ')}]`}</output>
  </>

const renderReasoning = () => <>
    <p>Friends are a short sorted list, so a set makes each membership check constant time.</p>
    <p>Walking the finishing order once and keeping only friends preserves the order they finished in.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function RestoreFinishingOrder() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
