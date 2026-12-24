import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Everything is removed; the best sum is zero.' },
    { id: 'record', label: 'Record', description: 'Record the best sum for the current query.' },
    { id: 'add', label: 'Put back', description: 'Return the removed value to its position.' },
    { id: 'merge', label: 'Merge', description: 'Join it with present neighbours and update the best sum.' },
    { id: 'done', label: 'Complete', description: 'Report every answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'nums and remove_queries as JSON, e.g. {"nums": [1,2,5,6,1], "remove_queries": [0,3,2,4,1]}',
  url: 'https://leetcode.com/problems/maximum-segment-sum-after-removals/',
  complexity: 'O(n α(n)) time with union-find. The visualization caps nums at 8 values.',
  question: "After removing values one at a time, find the largest segment sum among the remaining segments after each removal.",
  approaches: [
    { name: "Reverse union-find", intuition: "Add the values back in reverse order with union-find, tracking the largest segment sum.", time: "O(n alpha(n))", space: "O(n)" },
  ],
  examples: [
    { label: 'Own: four values, reverse order', input: '{"nums":[4,9,2,7],"remove_queries":[2,0,3,1]}' },
    { label: 'Single element', input: '{"nums":[5],"remove_queries":[0]}' },
    { label: 'Equal values', input: '{"nums":[3,3,3],"remove_queries":[1,0,2]}' },
    { label: 'Extreme values, 8 items', input: '{"nums":[100,1,100,1,100,1,100,1],"remove_queries":[7,0,6,1,5,2,4,3]}' },
    { label: 'Long run: 8 items', input: '{"nums":[63,52,97,41,63,60,4,49],"remove_queries":[3,2,1,5,4,6,7,0]}' },
  ],
}

const renderVisualStep = ({ run, step }) => (
    <>
      <IndexedSequence label="nums (present positions are in a segment)" length={run.input.nums.length} valueAt={i => run.input.nums[i]}
        active={step.index ?? -1} roleAt={i => (step.present.includes(i) ? 'present' : 'removed')} />
      <output aria-label="Answers so far">{`Best segment sum: ${step.best}. Answers: [${step.answers.join(', ')}]`}</output>
      <p>{step.message}</p>
    </>
  );

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function MaximumSegmentSum() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => (
    <>
      <p>Removing values one by one only breaks segments, so reading the queries backwards turns the problem into adding values, which only merges segments.</p>
      <p>Each answer is the largest segment sum before the value added for the next query is restored, so it can be read off as the running maximum.</p>
    </>
  )} />
}
