import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No number has been decided yet.' },
    { id: 'include', label: 'Include', description: 'Add this number to the subset and continue.' },
    { id: 'blocked', label: 'Blocked', description: 'A chosen number is exactly k away, so this one cannot join.' },
    { id: 'leaf', label: 'Leaf', description: 'A full choice is complete, so count it if it is non-empty.' },
    { id: 'done', label: 'Complete', description: 'Report the number of beautiful subsets.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums and k (JSON)',
  url: 'https://leetcode.com/problems/the-number-of-beautiful-subsets/',
  complexity: 'O(2^n) subsets in the worst case, with each check done by a map lookup. The visualization caps n at 12.',
  question: "Count nonempty subsets where no two elements differ by exactly k.",
  approaches: [
    { name: "Backtracking with a count map", intuition: "Include or skip each value, keeping a count of chosen values to block conflicts.", time: "O(2^n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five numbers, k two', input: '{"nums":[6,10,15,21,4],"k":2}' },
    { label: 'Repeated values, k five', input: '{"nums":[9,9,9,9,9,9],"k":5}' },
    { label: 'Single value at the limit', input: '{"nums":[30],"k":1}' },
    { label: 'Equal values', input: '{"nums":[6,6,6,6],"k":2}' },
    { label: 'Alternating limits with largest k', input: '{"nums":[1,30,1,30,1,30,1,30,1,30,1,30],"k":10}' },
    { label: 'Long run: 12 values', input: '{"nums":[23,28,3,16,19,28,5,18,15,18,11,2],"k":5}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    for (const index of step.picked) roles[index] = 'picked'
    return <>
      <IndexedSequence label="Numbers" length={run.input.nums.length} active={step.index >= 0 && step.index < run.input.nums.length ? step.index : -1}
        valueAt={index => run.input.nums[index]}
        roleAt={index => (roles[index] ? 'picked' : step.blocked && index === step.index ? 'blocked' : '')} />
      <output aria-label="Chosen numbers">{`Chosen: ${step.picked.map(i => run.input.nums[i]).join(', ') || '(none)'} · count ${step.count}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BeautifulSubsets() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A subset is beautiful when no two chosen numbers differ by exactly k, so each number is either included or skipped.</p>
    <p>Counting with a map of chosen values makes the conflict check constant time for each candidate.</p>
  </>} />
}
