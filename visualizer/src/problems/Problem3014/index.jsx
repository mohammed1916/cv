import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count how often each letter appears.' },
    { id: 'rank', label: 'Rank', description: 'Assign each letter a press count by its rank, eight letters per tier.' },
    { id: 'done', label: 'Complete', description: 'Report the total number of pushes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a lowercase string word',
  url: 'https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-i/',
  complexity: 'O(d log d) time for d distinct letters. The visualization caps the word at 40 letters.',
  question: "Find the fewest key presses needed to type a word when letters are assigned to keys in rounds of eight.",
  approaches: [
    { name: "Frequency ranking into rounds", intuition: "Sort letter counts descending and charge each letter its count times its round number.", time: "O(26 log 26)", space: "O(26)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"word":"abcde"}' },
    { label: 'Example 2', input: '{"word":"xyzxyzx"}' },
    { label: "Single letter", input: '{"word":"a"}' },
    { label: "Repeated letter", input: '{"word":"aaaa"}' },
    { label: "Maximum length, one letter", input: '{"word":"zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz"}' },
    { label: "Long run: 40 letters", input: '{"word":"dshksxvtyzgabzzuztqzkkzqmlxlgtsthagoynrg"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Letters by frequency" length={run.ranked.length} valueAt={index => run.ranked[index]} active={step.index} />
    <output aria-label="Pushes">{`Pushes so far: ${step.pushes}`}</output>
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

export default function MinimumPushesTypeWord() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Keys 2 to 9 each hold up to eight letters, and the press count of a letter is its position on its key.</p>
    <p>Frequent letters should be pressed least, so the letters are ranked by frequency and each block of eight letters costs one more press than the block before.</p>
  </>} />
}
