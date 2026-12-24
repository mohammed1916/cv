import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin the first piece with no letters seen.' },
    { id: 'letter', label: 'Add letter', description: 'Add this letter to the current piece.' },
    { id: 'cut', label: 'Cut', description: 'A repeated letter closes the current piece; a new one starts here.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum number of pieces.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (1 to 16 lowercase letters)',
  url: 'https://leetcode.com/problems/optimal-partition-of-string/',
  complexity: 'O(n) time with a set of at most 26 letters. The visualization caps input at 16 letters.',
  question: "Split a string into the fewest substrings in which every letter appears at most once.",
  approaches: [
    { name: "Greedy with a set", intuition: "Extend the current substring until a letter repeats, then start a new one.", time: "O(n)", space: "O(26)" },
  ],
  examples: [
    { label: 'Mixed', input: '{"s":"kqmkwq"}' },
    { label: 'Repeats', input: '{"s":"ttttt"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'Two letters repeated', input: '{"s":"abab"}' },
    { label: 'Sixteen distinct letters', input: '{"s":"abcdefghijklmnop"}' },
    { label: 'Long run: 16 letters', input: '{"s":"gykcicosewipxrit"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Letters of s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.index} roleAt={i => (i >= step.start && i <= step.index ? 'piece' : '')} />
    <output aria-label="Current piece letters">{`Pieces: ${step.pieces}. Letters in current piece: ${step.seen.join('') || 'none'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function OptimalPartition() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A piece with distinct letters can be extended until its next letter repeats. Cutting only at that moment makes each piece as long as possible.</p>
    <p>Longer greedy pieces leave the rest of the string with the fewest cuts needed, so the greedy count is optimal.</p>
  </>} />
}
