import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Total', description: 'No complete substrings have been counted yet.' },
    { id: 'segment', label: 'Segment', description: 'Cut the word wherever neighbours drift more than two letters apart.' },
    { id: 'window', label: 'Window', description: 'Slide a window of need times k letters across the segment.' },
    { id: 'match', label: 'Complete', description: 'Exactly need letters appear k times in this window.' },
    { id: 'done', label: 'Result', description: 'Report the number of complete substrings.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with word (lowercase letters) and k (integer from 1 to 20)',
  url: 'https://leetcode.com/problems/count-complete-substrings/',
  complexity: 'O(26 * n) time after splitting, O(1) extra space. The visualization caps word at 20 letters.',
  question: "Count the substrings made of complete blocks where each letter appears exactly k times and neighbouring letters are close in alphabet.",
  approaches: [
    { name: "Split then count", intuition: "Split the word where adjacent letters differ by more than two, then count valid substrings in each segment by distinct letter count.", time: "O(26\u00b7n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Pairs in a row', input: '{"word":"aabbcc","k":2}' },
    { label: 'Wrapped alphabet', input: '{"word":"abcabc","k":2}' },
    { label: 'Single letter', input: '{"word":"a","k":1}' },
    { label: 'Equal runs', input: '{"word":"aaaaaa","k":3}' },
    { label: 'Longest word, k 20', input: '{"word":"aabbccddeeffgghhiijj","k":20}' },
    { label: 'Long run: 20 letters', input: '{"word":"shudnndlqxfkroyniyis","k":2}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="word" length={run.input.word.length} valueAt={i => run.input.word[i]} active={step.at >= 0 ? step.at : 0}
      roleAt={i => {
        const size = step.need > 0 ? step.need * run.input.k : 0
        const l = size > 0 && step.at >= 0 ? step.at - size + 1 : -1
        if (i === step.at && step.at >= 0) return 'r'
        if (i === l) return 'l'
        if (l >= 0 && i > l && i < step.at) return 'window'
        return step.segStart !== undefined && i >= step.segStart && i < step.segEnd ? 'segment' : ''
      }} />
    <output aria-label="Complete count">{`need ${step.need || '-'}, letters at exactly k: ${step.exact}, total ${step.total}`}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function CountCompleteSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A complete substring cannot cross a jump of more than two letters, so the word splits into independent segments.</p>
    <p>Inside a segment, a complete substring with need distinct letters has length need times k, so only windows of that size are checked.</p>
  </>} />
}
