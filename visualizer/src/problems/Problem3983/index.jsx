import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, pythonLineMap, alternatives } from './algorithm'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'prefix', label: 'Prefix', description: 'Move target_index to the next match of s[i] in t, from the left.' },
    { id: 'suffix', label: 'Suffix', description: 'Fill the suffix array by matching s from the right in t.' },
    { id: 'check', label: 'Length check', description: 'If s is longer than t, no replacement can help.' },
    { id: 'try', label: 'Try position', description: 'Check whether one letter of t fits between the greedy prefix and the suffix start for this position.' },
    { id: 'done', label: 'Complete', description: 'Report the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python, pythonLineMap,
  inputLabel: 'Strings (JSON object with s and t)',
  url: 'https://leetcode.com/problems/subsequence-after-one-replacement/',
  complexity: 'O(n + m) time and O(n + m) space. The visualization caps s at 12 letters and t at 16.',
  question: "Decide whether t becomes a subsequence of s after replacing one character of s.",
  approaches: [
    { name: "Suffix array and greedy prefix", intuition: "Greedily match suffixes of s from the right into t, then scan s from the left and test each position for a fitting replacement letter.", time: "O(n + m)", space: "O(n + m)" },
    ...alternatives.map(({ name, intuition, time, space }) => ({ name, intuition, time, space })),
  ],
  examples: [
    { label: 'True', input: '{"s":"cat","t":"chat"}' },
    { label: 'False', input: '{"s":"plane","t":"apple"}' },
    { label: "Single letters", input: '{"s":"a","t":"a"}' },
    { label: "Repeated letters", input: '{"s":"aa","t":"aaa"}' },
    { label: "Longest strings", input: '{"s":"abcdefghijkl","t":"abcdefghijklmnop"}' },
    { label: "Long run: 12 and 16 letters", input: '{"s":"uoacxterskzi","t":"uqsdpnppfllalyrl"}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.i ?? -1} />
    <IndexedSequence label="t" length={run.input.t.length} valueAt={i => run.input.t[i]} active={step.phase === 'suffix' ? step.target : -1}
      roleAt={i => {
        if (step.right !== null && step.right !== undefined && step.right >= 0 && i >= step.right) return 'suffix'
        if (step.phase === 'try' || step.phase === 'prefix') return step.target >= 0 && i <= step.target ? 'prefix' : ''
        return ''
      }} />
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SubsequenceAfterOneReplacement() {
  return <>
  <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} alternatives={alternatives} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The suffix pass matches s from the right and records where each suffix can start in t.</p>
    <p>The main loop keeps the greedy prefix end in target_index. A replaced letter at i works when at least one position of t lies strictly between that prefix end and suffix[i + 1].</p>
  </>} />
  </>
}
