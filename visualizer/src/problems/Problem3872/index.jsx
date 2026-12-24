import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3872,
  phases: [
    { id: 'start', label: 'Start', description: 'Two neighbours always form a run of 2.' },
    { id: 'check', label: 'Check window', description: 'Can this window be made arithmetic with one change?' },
    { id: 'found', label: 'Fixable', description: 'This window can be fixed with one change.' },
    { id: 'done', label: 'Complete', description: 'Report the longest window.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Array (JSON object with nums)',
  url: 'https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/',
  complexity: 'O(n^3) time for this teaching version. The visualization caps input at 30 values.',
  question: "Find the longest arithmetic sequence that becomes arithmetic after changing at most one element.",
  approaches: [
    { name: "Check each window with each drop", intuition: "For each window, try dropping each position and check whether the rest share one integer step.", time: "O(n^3)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[9,7,5,10,1]}' },
    { label: 'Example 2', input: '{"nums":[1,2,6,7]}' },
    { label: 'Four equal values', input: '{"nums":[1,1,1,1]}' },
    { label: 'Five equal values', input: '{"nums":[5,5,5,5,5]}' },
    { label: 'Extreme values in 30 slots', input: '{"nums":[1,100000,1,100000,1,100000,1,100000,1,100000,1,100000,1,100000,1,100000,1,100000,1,100000,1,100000,1,100000,1,100000,1,100000,1,100000]}' },
    { label: 'Long run: 30 values', input: '{"nums":[5313,14506,68377,57021,1444,7679,58922,7334,98554,41567,38651,87162,68047,59231,19860,75902,86051,10125,98940,64767,30335,46418,18907,65249,62435,85836,90622,80827,79384,5299]}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Array" length={run.input.nums.length} valueAt={i => run.input.nums[i]} active={step.b}
      roleAt={i => (step.a >= 0 && i >= step.a && i <= step.b ? 'window' : '')} />
    <output aria-label="Best">{`Window [${step.a}..${step.b}], best ${step.best}`}</output>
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

export default function LongestArithmeticOneChange() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A window is fixable when one position can be dropped and the rest sit on one integer step. The changed value can then be set to continue that step.</p>
  </>} />
}
