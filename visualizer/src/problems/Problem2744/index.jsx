import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the count to zero.' },
    { id: 'check', label: 'Check word', description: 'Is its reverse already seen?' },
    { id: 'done', label: 'Complete', description: 'Return the number of pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'List of distinct two-letter lowercase words, JSON',
  url: 'https://leetcode.com/problems/find-maximum-number-of-string-pairs/',
  complexity: 'O(n) time with a hash set of two-letter words. The visualization caps input at 12 words.',
  question: "Given an array of distinct two-letter words, count the pairs where one word is the reverse of the other.",
  approaches: [
    { name: "Hash set lookup", intuition: "Store each word and check whether its reverse was already seen.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five distinct pairs', input: '["ax","yz","mm","pq","ka"]' },
    { label: 'One word only', input: '["zq"]' },
    { label: 'No pairs', input: '["aa","ab"]' },
    { label: 'Single word', input: '["ab"]' },
    { label: 'Two reverse pairs', input: '["xy","yx","xz","zx"]' },
    { label: 'No reverse pairs', input: '["aa","bb","cc"]' },
    { label: 'Long run: 12 words', input: '["vo","wd","zu","aj","da","ep","hg","iv","lm","mb","ps","qh"]' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label='Words (in order)' length={run.items.length} valueAt={i => String(run.items[i])} active={step.active} roleAt={i => step.roles?.[i] ?? ''} />
    <output aria-label="State">{Object.entries(step.state ?? {}).map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(', ') : String(value)}`).join(' · ')}</output>
  </>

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

export default function FindMaximumNumberOfStringPairs() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>The reverse of a word is unique, so each word can have at most one partner in the list.</p>
    <p>Checking each word against earlier words counts every pair exactly once.</p>
  </>} />
}
