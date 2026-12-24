import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import RecordStateTable from '../../components/shared/RecordStateTable'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import * as model from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Choose the trial counts to test.' },
    { id: 'try', label: 'Try k', description: 'Compute x = num1 - k * num2 for this count.' },
    { id: 'accept', label: 'Works', description: 'Exactly k powers of two can make x.' },
    { id: 'reject', label: 'Rejected', description: 'This count cannot work; try the next one.' },
    { id: 'done', label: 'Result', description: 'The smallest working count, or -1.' },
  ], parse: model.parseInput, build: model.buildTrace, code: model.code, python: model.python,
  inputLabel: 'Object with num1 and num2 (integers)', url: 'https://leetcode.com/problems/minimum-operations-to-make-the-integer-zero/', complexity: 'Each k is tried once, up to 64 trials, and each trial counts set bits. The visualization caps the inputs.',
  question: "Given two integers, find the minimum number of operations that makes the first number zero by subtracting the second and a power of two.",
  approaches: [
    { name: "Try each count of powers", intuition: "Try each possible number of powers of two and check whether the remainder can be formed from that many bits.", time: "O(64 * bits)", space: "O(1)" },
  ],
  examples: [{ label: 'Small positive step', input: '{"num1":17,"num2":-2}' }, { label: 'Zero step', input: '{"num1":9,"num2":0}' }, { label: 'Step of one', input: '{"num1":1,"num2":1}' }, { label: 'Largest start, large negative step', input: '{"num1":1000,"num2":-1000}' }, { label: 'Zero step from mid value', input: '{"num1":500,"num2":0}' }, { label: 'Long run: start 1, step 1000', input: '{"num1":1,"num2":1000}' }],
}

const renderVisual = ({ run, step }) => {
      // One row per trial count k. The row shows x = num1 - k * num2, its set bits, and the test popcount <= k <= x.
      const tried = run.frames.filter(f => f.phase === 'accept' || f.phase === 'reject')
      const rows = tried.map(f => ({ k: f.k, x: f.x, bits: f.bits ?? '-', verdict: f.phase === 'accept' ? 'works' : 'no' }))
      const current = rows.findIndex(r => r.k === step.k && r.verdict === (step.phase === 'accept' ? 'works' : 'no'))
      return <>
        <AnswerRangeBar title="Operation counts searched" min={0} max={64} low={step.k ?? 0} high={64}
          probe={step.k ?? null} verdict={step.phase === 'accept'} />
        <RecordStateTable label="Trial operation counts" columns={['k', 'x', 'bits', 'verdict']} rows={rows} activeRow={current} />
        <p style={{ color: 'var(--text)' }}>{step.phase === 'done' ? `Result ${run.result}` : 'Each operation subtracts a power of two plus num2. Exactly k operations can remove x only if set bits(x) <= k <= x.'}</p>
      </>
    }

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

export default function ProblemVisual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <p>Fix k, then num1 - k * num2 must equal a sum of exactly k powers of two. That is possible when its set-bit count is at most k and it is at least k.</p>} />
}
