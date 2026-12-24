import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'score', label: 'Score', description: 'Turn letters into alphabet positions.' },
    { id: 'scan', label: 'Cuts', description: 'Move the cut and compare the two sides.' },
    { id: 'done', label: 'Result', description: 'Whether an equal split exists.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON string of lowercase letters',
  url: 'https://leetcode.com/problems/equal-score-substrings/',
  complexity: 'O(n) time with one running total.',
  question: "Find the split points of a string where the scores of the two halves are equal.",
  approaches: [
    { name: "Running total", intuition: "Keep a running total and check each cut point for equal halves.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example', input: '"xaax"' },
    { label: 'No split', input: '"mnop"' },
    { label: 'Smallest string', input: '"aa"' },
    { label: 'Repeated letters', input: '"abab"' },
    { label: 'Longest string', input: '"abcdefghijabcdefghijabcdefghijabcdefghijabcdefghij"' },
    { label: 'Long run: 50 letters', input: '"ebebcbcfebcdabebcbcbcfebcdefefcbebcbebedadefabeded"' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="letters" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.cut ?? -1}
      roleAt={i => (step.cut === null || step.cut === undefined ? '' : i === 0 ? 'l' : i === step.cut ? 'r' : (i < step.cut ? 'left' : 'right'))} />
    <output aria-label="Scores">{`left ${step.left}, right ${step.right}, total ${step.total}`}</output>
  </>

const renderReasoning = () => <>
    <p>Two equal halves must each be exactly half of the total. Only a cut where the running left score doubles to the total can work.</p>
    <p>A single running sum checks every cut in one pass.</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function EqualScoreSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
