import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3953,
  phases: [
    { id: 'start', label: 'Start', description: 'No index has been scored yet.' },
    { id: 'index', label: 'Index', description: 'Score every final value for this index, paying one change for each neighbour that shares a factor.' },
    { id: 'done', label: 'Return', description: 'The best score over all indices and values is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"nums": [...], "maxVal": m}',
  url: 'https://leetcode.com/problems/maximum-score-with-co-prime-element/',
  complexity: 'O(n^2 * maxVal) time with gcd checks, and O(1) extra space. The visualization caps the array at 4 entries.',
  question: "Choose one index and a final value; pay one change for each neighbour sharing a factor, and maximise value minus cost.",
  approaches: [
    { name: "Brute force over index and value", intuition: "Try each index and each final value, count neighbours sharing a factor, and keep the best value minus cost.", time: "O(n^2 x maxVal)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[3,4,6],"maxVal":5}' },
    { label: 'Example 2', input: '{"nums":[1,2,3],"maxVal":4}' },
    { label: 'Single value', input: '{"nums":[1],"maxVal":1}' },
    { label: 'Equal values', input: '{"nums":[6,6],"maxVal":6}' },
    { label: 'Largest values', input: '{"nums":[12,12,12,12],"maxVal":12}' },
    { label: 'Long run: 4 values', input: '{"nums":[7,10,1,9],"maxVal":9}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="nums" length={run.input.nums.length} valueAt={j => run.input.nums[j]} active={step.index} />
    <output aria-label="Best score">{`Best score so far: ${step.best ?? '-'}. ${step.message}`}</output>
  </>

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function MaxScoreCoPrime() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Every other element that shares a factor with the chosen value must be changed, and changing it to 1 is always enough because 1 is co-prime with everything.</p>
    <p>So the score of an index and value is the value minus the count of blockers, and the best one wins.</p>
  </>} />
}
