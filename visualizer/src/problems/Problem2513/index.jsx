import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import AnswerRangeBar from '../../components/shared/AnswerRangeBar'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Bounds', description: 'Set the search bounds for the largest value.' },
    { id: 'probe', label: 'Count numbers', description: 'Count the numbers each set may use and the numbers both may share.' },
    { id: 'done', label: 'Answer', description: 'Report the smallest limit where both sets fit.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with divisor1, divisor2 (2 to 10) and uniqueCnt1, uniqueCnt2 (1 to 8) (JSON)',
  url: 'https://leetcode.com/problems/minimize-the-maximum-of-two-arrays/',
  complexity: 'O(log(uniqueCnt1 + uniqueCnt2)) time with constant counting work per probe.',
  question: "Find the smallest possible maximum value for two disjoint sets of positive integers that avoid each other's divisors.",
  approaches: [
    { name: "Binary search on the maximum", intuition: "Test whether a candidate maximum leaves enough values for each array, with the shared values counted once.", time: "O(log(uniqueCnt1 + uniqueCnt2))", space: "O(1)" },
  ],
  examples: [
    { label: 'Coprime divisors 5 and 7', input: '{"divisor1":5,"divisor2":7,"uniqueCnt1":4,"uniqueCnt2":3}' },
    { label: 'Divisor 4 is a multiple of 2', input: '{"divisor1":2,"divisor2":4,"uniqueCnt1":1,"uniqueCnt2":6}' },
    { label: 'Equal divisors, one each', input: '{"divisor1":2,"divisor2":2,"uniqueCnt1":1,"uniqueCnt2":1}' },
    { label: 'Largest counts, equal divisors', input: '{"divisor1":10,"divisor2":10,"uniqueCnt1":8,"uniqueCnt2":8}' },
    { label: 'Largest counts, distinct divisors', input: '{"divisor1":10,"divisor2":9,"uniqueCnt1":8,"uniqueCnt2":8}' },
    { label: 'Long run: 8 and 6 unique', input: '{"divisor1":7,"divisor2":3,"uniqueCnt1":8,"uniqueCnt2":6}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <AnswerRangeBar title="Largest value search" min={run.domain[0]} max={run.domain[1]} low={step.lo} high={step.hi} probe={step.mid} verdict={step.verdict} />
    <table aria-label="Available numbers at this limit">
      <tbody>
        <tr><th scope="row">Usable by set one</th><td>{step.counts.free1}</td><th scope="row">needed</th><td>{run.input.uniqueCnt1}</td></tr>
        <tr><th scope="row">Usable by set two</th><td>{step.counts.free2}</td><th scope="row">needed</th><td>{run.input.uniqueCnt2}</td></tr>
        <tr><th scope="row">Usable by either set</th><td>{step.counts.freeBoth}</td><th scope="row">needed together</th><td>{run.input.uniqueCnt1 + run.input.uniqueCnt2}</td></tr>
      </tbody>
    </table>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimizeMaxOfTwoArrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Set one may not use multiples of divisor1, and set two may not use multiples of divisor2. Each set needs enough usable numbers, and the two sets together need enough numbers that at least one of them may use.</p>
    <p>These three counts are the whole condition, so checking them for a candidate limit is enough.</p>
  </>} />
}
