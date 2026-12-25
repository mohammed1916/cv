import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with the total at zero.' },
    { id: 'extend', label: 'Extend', description: 'Add the next letter to the counts for this start.' },
    { id: 'count', label: 'Count', description: 'Once the counts cover word2, every later end from this start works.' },
    { id: 'done', label: 'Complete', description: 'Report the number of qualifying substrings.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with word1 and word2',
  url: 'https://leetcode.com/problems/count-substrings-that-can-be-rearranged-to-contain-a-string-i/',
  complexity: 'O(n^2 * 26) time in the worst case. The visualization caps word1 at 12 letters and word2 at 5.',
  question: "Count substrings of word1 that contain every letter of word2 at least as often as word2 does, after rearrangement.",
  approaches: [
    { name: "Check every start and end", intuition: "For each start, extend the end and check the letter counts against word2.", time: "O(n^2 * 26)", space: "O(26)" },
  ],
  examples: [
    { label: 'Pattern at the end', input: '{"word1":"zpqz","word2":"qz"}' },
    { label: 'Second word is a prefix', input: '{"word1":"mnopq","word2":"mnop"}' },
    { label: 'Reverse-order letters', input: '{"word1":"hgfedcba","word2":"hgfe"}' },
    { label: 'Single letter', input: '{"word1":"a","word2":"a"}' },
    { label: 'Repeated letters', input: '{"word1":"aaaaaa","word2":"aa"}' },
    { label: 'Longest word1', input: '{"word1":"abcabcabcabc","word2":"abc"}' },
    { label: 'Long run: twelve generated letters', input: '{"word1":"cccaccbaacca","word2":"abacc"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="word1" length={run.input.word1.length} valueAt={i => run.input.word1[i]} active={step.end}
      roleAt={i => (i >= step.start && i <= step.end ? 'window' : '')} />
    <output aria-label="Counts">{`Substring ${step.start} to ${step.end}: counts ${step.have || 'none'}. Total ${step.total}`}</output>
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

export default function RearrangeableSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Rearranging a substring only needs enough of each letter, not the order, so counting letters is the whole test.</p>
  </>} />
}
