import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import WindowDpView from './WindowDpView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '3995',
  phases: [
    { id: 'start', label: 'Setup', description: 'Cost 0 at the empty prefix.' },
    { id: 'skip', label: 'Skip', description: 'An unreachable position cannot start a window.' },
    { id: 'position', label: 'Position', description: 'Expand from a reachable position.' },
    { id: 'keep', label: 'Keep', description: 'Leave a matching letter untouched for free.' },
    { id: 'apply', label: 'Apply', description: 'A rule fits and reaches a later position.' },
    { id: 'reject', label: 'Reject', description: 'A rule does not fit this window.' },
    { id: 'done', label: 'Result', description: 'Report the minimum cost or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with source, target and rules ({"pattern","replacement","cost"})',
  url: 'https://leetcode.com/problems/minimum-cost-to-convert-string-iii/',
  complexity: 'O(n * r * L) time and O(n) space for n letters, r rules and pattern length L. The visualization caps the string at 12 letters and the rules at 6.',
  question: "Rewrite disjoint windows of a string with wildcard rules so the result equals the target, at minimum cost.",
  approaches: [
    { name: "Prefix DP over positions", intuition: "Track the cheapest way to reach each position, trying each rule window that ends there.", time: "O(n x r x L)", space: "O(n)" },
  ],
  examples: [
    { label: 'Wildcard window', input: '{"source":"abcd","target":"xyzd","rules":[{"pattern":"a*","replacement":"xy","cost":2},{"pattern":"c","replacement":"z","cost":1}]}' },
    { label: 'Two single letters', input: '{"source":"aaa","target":"xyz","rules":[{"pattern":"a","replacement":"x","cost":1},{"pattern":"a*","replacement":"yz","cost":2}]}' },
    { label: 'Impossible', input: '{"source":"ab","target":"ba","rules":[{"pattern":"a","replacement":"b","cost":1}]}' },
    { label: "Single letter", input: '{"source":"a","target":"b","rules":[{"pattern":"a","replacement":"b","cost":3}]}' },
    { label: "Equal costs tie", input: '{"source":"aa","target":"bb","rules":[{"pattern":"a","replacement":"b","cost":2},{"pattern":"aa","replacement":"bb","cost":2}]}' },
    { label: "Six rules at the limit", input: '{"source":"abcdabcdabcd","target":"wxyzwxyzwxyz","rules":[{"pattern":"a","replacement":"w","cost":20},{"pattern":"b","replacement":"x","cost":20},{"pattern":"c","replacement":"y","cost":20},{"pattern":"d","replacement":"z","cost":20},{"pattern":"ab","replacement":"wx","cost":1},{"pattern":"cd","replacement":"yz","cost":1}]}' },
    { label: "Long run: 12 letters, six rules", input: '{"source":"dcacdcbcdabc","target":"zyzyyxzyxwzw","rules":[{"pattern":"a","replacement":"w","cost":3},{"pattern":"b","replacement":"x","cost":4},{"pattern":"c","replacement":"y","cost":2},{"pattern":"d","replacement":"z","cost":5},{"pattern":"a*","replacement":"wx","cost":6},{"pattern":"*d","replacement":"yz","cost":7}]}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => <WindowDpView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MinimumCostConvertString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <>
      <p>{step.message}</p>
      <p>Each dp entry is the cheapest way to finish a prefix; a rule jumps forward over its window, so windows never overlap.</p>
    </>} />
}
