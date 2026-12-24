import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'scan', label: 'Target', description: 'Find the largest value; it is the level everything climbs to.' },
    { id: 'raise', label: 'Raise', description: 'Add the gap between the target and this value.' },
    { id: 'done', label: 'Result', description: 'Report the accumulated moves.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of integers (1 to 12 values, each from 1 to 100)',
  url: 'https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/',
  complexity: 'O(n) time and O(1) extra space.',
  question: "Make every value in an array equal by only increasing values, counting the total increase needed.",
  approaches: [
    { name: "Raise everything to the maximum", intuition: "The largest value is the only reachable target, so sum the gaps between it and each value.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '[3,7,4]' },
    { label: 'Equal values', input: '[2,2,8,5]' },
    { label: 'Single value', input: '[9]' },
    { label: 'Equal values', input: '[4,4,4,4]' },
    { label: 'Extreme values', input: '[100,1,100,1,100,1,100,1,100,1,100,1]' },
    { label: 'Long run: 12 values', input: '[28,99,62,53,24,55,22,25,44,31,74,89]' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.at}
      roleAt={i => (i === step.at ? 'window' : '')} />
    <output aria-label="Climb check">{`target ${step.target}, total moves ${step.total}`}</output>
  </>

const renderReasoning = () => <>
    <p>Only increases are allowed, so the final level must be at least the largest value. Reaching the largest value itself is the cheapest choice.</p>
    <p>Each value therefore costs exactly the difference from the largest, and the total is the sum of those differences.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumMovesToEqualArrayElementsIII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
