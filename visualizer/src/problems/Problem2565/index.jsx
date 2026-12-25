import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Prefix', description: 'Start the greedy prefix match at the front of s.' },
    { id: 'prefix', label: 'Prefix', description: 'Match t from the left as far as s allows.' },
    { id: 'suffix', label: 'Suffix', description: 'Match t from the right as far as s allows.' },
    { id: 'pair', label: 'Cut', description: 'A prefix of t and a suffix of t meet inside s.' },
    { id: 'done', label: 'Result', description: 'Report the smallest score.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s and t',
  url: 'https://leetcode.com/problems/subsequence-with-the-minimum-score/',
  complexity: 'O(n * m) time for the pair scan with prefix and suffix tables. The visualization caps s at 14 and t at 12 characters.',
  question: "Remove one contiguous part of t so that the rest of t is a subsequence of s, minimising the removal score.",
  approaches: [
    { name: "Prefix and suffix tables", intuition: "Record the earliest prefix of t that matches each position of s, and the latest suffix from each side, then try each cut.", time: "O(n * m)", space: "O(n + m)" },
  ],
  examples: [
    { label: 'Example', input: '{"s":"mississippi","t":"mpsx"}' },
    { label: 'No overlap', input: '{"s":"cde","t":"xyz"}' },
    { label: 'Already there', input: '{"s":"ace","t":"ae"}' },
    { label: 'Single letters', input: '{"s":"a","t":"a"}' },
    { label: 'Repeated letters', input: '{"s":"aaaa","t":"aa"}' },
    { label: 'Longest allowed strings', input: '{"s":"abcdefghijklmn","t":"abcdefghijkl"}' },
    { label: 'Long run: 14 and 12 letters', input: '{"s":"ewztwkecgmntpn","t":"taumyqwhkrgt"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={-1} />
    <IndexedSequence label="t" length={run.input.t.length} valueAt={i => run.input.t[i]} active={step.j >= 0 ? step.j : (step.l > 0 ? step.l - 1 : -1)}
      roleAt={i => (step.l >= 0 && i === step.l ? 'l' : step.j >= 0 && i === step.j ? 'r' : step.l >= 0 && i < step.l ? 'prefix' : step.j >= 0 && i > step.j ? 'suffix' : step.l >= 0 && step.j >= 0 && i > step.l && i < step.j ? 'removed' : '')} />
    <output aria-label="Cut">{step.l >= 0 && step.j >= 0 ? `Remove t[${step.l}..${step.j}), score ${step.j - step.l}` : 'Prefix from the left, suffix from the right.'}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumScoreSubsequence() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Keep the characters of t that match s from the left, and those that match from the right. The removed span is whatever lies between them.</p>
    <p>For each prefix length, the earliest suffix that still fits after it gives the cheapest cut.</p>
  </>} />
}
