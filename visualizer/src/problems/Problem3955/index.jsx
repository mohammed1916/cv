import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3955,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty string and no answers.' },
    { id: 'leaf', label: 'Finished string', description: 'A full string is checked against the cost limit.' },
    { id: 'done', label: 'Return', description: 'Report every kept string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"n": n, "k": k}',
  url: 'https://leetcode.com/problems/valid-binary-strings-with-cost-limit/',
  complexity: 'O(2^n) time in the worst case, since the output itself can be that large. The visualization caps n at 8.',
  question: "Generate binary strings of length n that never place two ones next to each other and whose cost stays within a limit.",
  approaches: [
    { name: "Backtracking with cost pruning", intuition: "Build strings position by position and prune any branch whose cost already exceeds the limit.", time: "O(2^n) worst case", space: "O(n) recursion" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":3,"k":1}' },
    { label: 'Example 2', input: '{"n":1,"k":0}' },
    { label: 'Two nodes, one edge', input: '{"n":2,"k":1}' },
    { label: 'Zero edges', input: '{"n":4,"k":0}' },
    { label: 'Complete graph', input: '{"n":8,"k":28}' },
    { label: 'Long run: n = 8, k = 13', input: '{"n":8,"k":13}' },
  ],
}

const renderTrace = ({ step }) => <>
    <output aria-label="Current string">{`Current string: "${step.text}". Cost: ${step.cost}.`}</output>
    <output aria-label="Kept strings">{`Kept so far: [${step.answers.map(a => `"${a}"`).join(', ')}]`}</output>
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

export default function ValidBinaryStringsCost() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Building one position at a time means a string can be abandoned as soon as it puts two 1s together or its cost already exceeds k.</p>
    <p>Placing a 1 at position i adds i to the cost, so that cost can be checked before the branch is explored.</p>
  </>} />
}
