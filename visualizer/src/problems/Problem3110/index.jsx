import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with a score of zero.' },
    { id: 'pair', label: 'Pair', description: 'Add the gap between this letter and the next one.' },
    { id: 'done', label: 'Complete', description: 'Report the total score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'String (JSON object with s)',
  url: 'https://leetcode.com/problems/score-of-a-string/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 30 letters.',
  question: "Compute the score of a string as the sum of absolute differences between neighbouring letter codes.",
  approaches: [
    { name: "Single pass over neighbours", intuition: "Add the distance between each pair of neighbouring letters as the scan moves forward.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"s":"hello"}' },
    { label: 'Example 2', input: '{"s":"zaz"}' },
    { label: "Two letters", input: "{\"s\":\"ab\"}" },
    { label: "Equal letters", input: "{\"s\":\"aaaa\"}" },
    { label: "Longest allowed: 30 letters", input: "{\"s\":\"abcdefghijklmnopqrstuvwxyzab\"}" },
    { label: "Long run: 30 letters", input: "{\"s\":\"yyzzxxzxzzxyyzzxxyyzyzzzxxzyyz\"}" },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="String" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index}
      roleAt={i => (step.index >= 0 && (i === step.index || i === step.index + 1) ? 'pair' : '')} />
    <output aria-label="Running score">{`Gap: ${step.gap}, score: ${step.score}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ScoreOfAString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>The score adds the distance between each neighboring pair, so the order of the two letters does not matter.</p>
  </>} />
}
