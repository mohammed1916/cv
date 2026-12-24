import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import DelayedCountView from './DelayedCountView'
import { buildTrace, parseInput, code, python } from './algorithm'
import IndexedSequence from '../../components/shared/IndexedSequence'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Sweep', description: 'Sweep i from the right end toward the left.' },
    { id: 'add', label: 'Add', description: 'Index i plus k plus one joins the delayed region.' },
    { id: 'count', label: 'Count', description: 'Read how many equal values sit in the region.' },
    { id: 'done', label: 'Result', description: 'Report the counts in index order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers) and k',
  url: 'https://leetcode.com/problems/delayed-count-of-equal-elements/',
  complexity: 'O(n) time and O(n) space with a running tally that grows as the sweep moves left. The visualization caps nums at 14 values.',
  question: "Count the equal elements that are at least k places apart, for each position.",
  approaches: [
    { name: "Right-to-left sweep with tally", intuition: "Sweep from the right while a tally holds only values at least k plus one places ahead.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Repeated fours', input: '{"nums":[4,4,7,4,7,4,1,7],"k":2}' },
    { label: 'Negative values, k zero', input: '{"nums":[-3,0,-3,-3,0],"k":0}' },
    { label: 'One value', input: '{"nums":[5],"k":0}' },
    { label: 'Equal values', input: '{"nums":[2,2,2,2],"k":2}' },
    { label: 'Extremes alternate, k at maximum', input: '{"nums":[50,-50,50,-50,50,-50,50,-50,50,-50,50,-50,50,-50],"k":13}' },
    { label: 'Long run: 14 values', input: '{"nums":[-43,-17,-25,-32,43,39,-14,-7,-8,-44,-44,27,4,-2],"k":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => <><IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} roleAt={i => i === step.i ? 'i' : i === step.j ? 'j' : step.window && i >= step.window[0] && i <= step.window[1] ? 'window' : ''} /><DelayedCountView run={run} step={step} /></>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function DelayedCountOfEqualElements() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={({ run, step }) => <>
    <p>{step.message}</p>
    <p>The valid indices for position i form a suffix starting at i plus k plus one. As i moves left that suffix only grows, so one tally updated by a single addition per step is enough.</p>
    {run ? <p>Final answer: {run.result.join(', ')}.</p> : null}
  </>} />
}
