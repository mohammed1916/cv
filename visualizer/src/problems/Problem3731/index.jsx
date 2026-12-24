import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'sort', label: 'Range', description: 'Find the smallest and largest values.' },
    { id: 'scan', label: 'Scan', description: 'This integer is already present.' },
    { id: 'missing', label: 'Missing', description: 'This integer is absent, so record it.' },
    { id: 'done', label: 'Result', description: 'Return the recorded integers in order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (unique integers)',
  url: 'https://leetcode.com/problems/find-missing-elements/description/',
  complexity: 'O(range) time after building a set; the range is at most the largest value minus the smallest.',
  question: "Find the values missing from an array within its range.",
  approaches: [
    { name: "Scan the range", intuition: "Build a set of values, then scan the range for the missing ones.", time: "O(range)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"nums":[6,2,9,3]}' },
    { label: 'Gap at the start', input: '{"nums":[7,4]}' },
    { label: 'Smallest pair', input: '{"nums":[1,2]}' },
    { label: 'Extreme values', input: '{"nums":[-100,100]}' },
    { label: 'Unsorted input', input: '{"nums":[5,3,8,1]}' },
    { label: 'Long run: 12 values', input: '{"nums":[72,55,-13,-82,75,3,-15,27,60,-85,14,-92]}' },
  ],
}

const renderVisual = ({ run, step }) => {
    const lo = Math.min(...run.input.nums)
    const hi = Math.max(...run.input.nums)
    return <>
      <IndexedSequence label="integer" length={hi - lo + 1} valueAt={i => lo + i}
        active={step.at >= 0 ? step.at : -1}
        roleAt={i => (run.input.nums.includes(lo + i) ? 'present' : 'missing')} />
      <output aria-label="Missing so far">{`missing = [${step.missing.join(', ')}]`}</output>
    </>
  }

const renderReasoning = () => <>
    <p>The smallest and largest values fix the full range. Anything in that range that is not in the list is missing.</p>
    <p>A set answers "is this value present?" in constant time, so one pass over the range is enough.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FindMissingElements() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
