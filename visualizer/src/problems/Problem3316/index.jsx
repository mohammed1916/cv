import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Matching the empty pattern keeps nothing.' },
    { id: 'read', label: 'Read index', description: 'Each source character may extend a match; a kept target costs one.' },
    { id: 'done', label: 'Complete', description: 'Report the targets minus the fewest kept.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with source, pattern and targetIndices',
  url: 'https://leetcode.com/problems/find-maximum-removals-from-source-string/',
  complexity: 'O(n * m) time and O(m) space for the pattern DP. The visualization caps source at 16 characters.',
  question: "Remove as many characters as possible from a source string while the pattern is still a subsequence of it.",
  approaches: [
    { name: "Pattern dynamic programming", intuition: "Track for each prefix of source and pattern whether the rest can still be matched, then count removable characters.", time: "O(n * m)", space: "O(m)" },
  ],
  examples: [
    { label: 'Subsequence with a gap', input: '{"source":"opqrs","pattern":"pqs","targetIndices":[1,4]}' },
    { label: 'Own: remove two indices', input: '{"source":"yabcb","pattern":"ab","targetIndices":[0,3]}' },
    { label: 'Single letter', input: '{"source":"a","pattern":"a","targetIndices":[0]}' },
    { label: 'No target indices', input: '{"source":"aaaa","pattern":"aa","targetIndices":[]}' },
    { label: 'Equal letters, adjacent targets', input: '{"source":"aaaa","pattern":"aa","targetIndices":[1,2]}' },
    { label: 'Longest source, 12 targets', input: '{"source":"abababababababab","pattern":"abab","targetIndices":[0,1,2,3,4,5,6,7,8,9,10,11]}' },
    { label: 'Long run: 16 letters', input: '{"source":"baaabbbabbbbabbb","pattern":"babbbbab","targetIndices":[0,2,3,5,6,8,9,10,12,13,14,15]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Source characters (targets marked)" length={run.input.source.length}
      valueAt={i => run.input.source[i]} active={step.index}
      roleAt={i => (run.input.targetIndices.includes(i) ? 'target' : '')} />
    <output aria-label="Best table">{`Fewest kept targets for each pattern prefix: ${step.best.map(v => (v === Infinity ? '-' : v)).join(', ')}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximumRemovals() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisualStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Every target the pattern does not need can be deleted, so the answer is the target count minus the fewest targets the match must keep.</p>
    <p>best[j] tracks that minimum for each pattern prefix while reading the source left to right. Scanning the pattern backwards stops one source character from being used twice.</p>
  </>} />
}
