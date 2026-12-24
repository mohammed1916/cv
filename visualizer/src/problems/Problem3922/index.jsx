import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3922,
  phases: [
    { id: 'start', label: 'Start', description: 'No characters read yet; the cheapest state is (0, 0).' },
    { id: 'scan', label: 'Read', description: 'Try both characters at this position and keep the cheapest state for each progress pair.' },
    { id: 'done', label: 'Return', description: 'The cheapest state after the last character is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"s": "binary string"}',
  url: 'https://leetcode.com/problems/minimum-flips-to-make-binary-string-coherent/',
  complexity: 'O(n) time and O(1) extra space, since there are at most nine progress pairs. The visualization caps s at 12 characters.',
  question: "Find the fewest bit flips that let a greedy matching of the patterns 011 and 110 succeed across a binary string.",
  approaches: [
    { name: "Pair-of-progress DP", intuition: "Track how far each pattern is matched at once, keeping the fewest flips for each pair of progress values.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"1010"}' },
    { label: 'Example 2', input: '{"s":"0110"}' },
    { label: 'Example 3', input: '{"s":"1000"}' },
    { label: 'Single bit', input: '{"s":"1"}' },
    { label: 'Repeated pattern', input: '{"s":"011011"}' },
    { label: 'Longest allowed string', input: '{"s":"110011011001"}' },
    { label: 'Long run: 12 bits', input: '{"s":"111100000001"}' },
  ],
}

const renderTrace = ({ run, step }) => <>
    <IndexedSequence label="Original string" length={run.input.s.length} valueAt={j => run.input.s[j]} active={step.i} />
    <output aria-label="Progress states">{`Progress pairs (011, 110) and fewest flips: ${step.best.map(([k, c]) => `(${k}) ${c}`).join(', ') || 'none'}`}</output>
    <output aria-label="Step message">{step.message}</output>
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

export default function MinimumFlipsCoherent() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>A string avoids 011 and 110 as subsequences exactly when neither pattern is completed by greedy matching, so the matching progress is a complete summary of the prefix.</p>
    <p>Only the cheapest flip count per progress pair matters, which keeps the table tiny.</p>
  </>} />
}
