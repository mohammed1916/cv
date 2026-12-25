import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'sort', label: 'Sort', description: 'Sort the strengths so each one is the strongest of the heroes before it.' },
    { id: 'add', label: 'Add power', description: 'Add x squared times the weighted sum of weaker heroes, plus x alone.' },
    { id: 'carry', label: 'Carry', description: 'Double the weighted sum and add the current strength for the next hero.' },
    { id: 'done', label: 'Complete', description: 'Report the total modulo 1000000007.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with nums (1 to 12 strengths from 1 to 1000)',
  url: 'https://leetcode.com/problems/power-of-heroes/',
  complexity: 'O(n log n) time for the sort, O(1) extra space for the running sums.',
  question: "Given strengths of heroes, return the sum of the powers of all non-empty groups, where a group's power is the max squared times the min.",
  approaches: [
    { name: "Sort then running sums", intuition: "After sorting, the contribution of each element is tracked with a running sum of prior values.", time: "O(n log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[2,1,4]}' },
    { label: 'Example 2', input: '{"nums":[1,1,1]}' },
    { label: 'Single strength', input: '{"nums":[9]}' },
    { label: 'Largest strengths 1000', input: '{"nums":[1000,1,1000,1]}' },
    { label: 'Long run: 12 strengths', input: '{"nums":[268,525,812,590,294,796,483,56,317,897,389,94]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Strengths, sorted" length={run.sorted.length} valueAt={i => run.sorted[i]} active={step.at}
      roleAt={i => (i < step.at ? 'earlier' : '')} />
    <output aria-label="Running values">{`Total: ${step.total}. Carry: ${step.carry}.`}</output>
  </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function PowerOfHeroes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>After sorting, a hero is the strongest in every group that contains it and only weaker heroes otherwise.</p>
    <p>The carry is the weighted sum of earlier strengths, where each earlier hero contributes once for each group that includes it.</p>
  </>} />
}
