import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the answer equal to num.' },
    { id: 'step', label: 'Operation', description: 'Each operation adds 2 to the largest reachable number.' },
    { id: 'done', label: 'Complete', description: 'Report the largest achievable number.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with num and t, each from 1 to 50, for example {"num":4,"t":1}',
  url: 'https://leetcode.com/problems/find-the-maximum-achievable-number/',
  complexity: 'O(1) time with the closed form num + 2t. The visualization runs t steps.',
  question: "Find the largest number reachable from num after at most t steps, where each step raises num by 1 and lowers x by 1 or the reverse rule applies.",
  approaches: [
    { name: "Closed form", intuition: "Each operation can add 2 to the target, so the answer is num plus twice t.", time: "O(1)", space: "O(1)" },
    { name: "Simulate the steps", intuition: "Apply the increment step t times to show the growth directly.", time: "O(t)", space: "O(1)" },
  ],
  examples: [
    { label: 'Target above the start', input: '{"num":7,"t":9}' },
    { label: 'Large start, small target', input: '{"num":30,"t":2}' },
    { label: 'Smallest values', input: '{"num":1,"t":1}' },
    { label: 'Largest values', input: '{"num":50,"t":50}' },
    { label: 'Equal values', input: '{"num":7,"t":7}' },
    { label: 'Long run: num 37, t 49', input: '{"num":37,"t":49}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Largest reachable number after each operation" length={run.input.t} valueAt={index => run.input.num + 2 * (index + 1)} active={step.ops - 1} indexOffset={1} />
    <output aria-label="Answer">{`Operations used: ${step.ops}. Largest achievable: ${step.answer}`}</output>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaxAchievable() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Each operation can lower x by one while raising num by one. The gap between x and num closes by two each time.</p>
    <p>Starting from x equal to num, the largest x you can reach is num plus twice t.</p>
  </>} />
}
