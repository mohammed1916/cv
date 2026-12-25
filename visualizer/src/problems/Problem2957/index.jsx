import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Scan', description: 'Start with no letter to compare against.' },
    { id: 'keep', label: 'Keep', description: 'The letter is not almost equal to the one before it.' },
    { id: 'change', label: 'Change', description: 'Change this letter and forget the previous one.' },
    { id: 'done', label: 'Complete', description: 'Report the number of changes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with a lowercase string word',
  url: 'https://leetcode.com/problems/remove-adjacent-almost-equal-characters/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps the word at 30 letters.',
  question: "Count the changes needed so that no two adjacent characters are equal or neighbouring in the alphabet.",
  approaches: [
    { name: "Greedy scan", intuition: "Walk the word and when a character is almost equal to the previous kept one, count a change and skip the previous character.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"word":"aaaaa"}' },
    { label: 'Example 2', input: '{"word":"abddez"}' },
    { label: 'One letter', input: '{"word":"a"}' },
    { label: 'Two equal letters', input: '{"word":"zz"}' },
    { label: 'Upper length', input: '{"word":"zyxwvutsrqponmlkjihgfedcbazyxw"}' },
    { label: 'Long run: 30 letters', input: '{"word":"uxpuzlhswrvhcnislequgxufveueez"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Letters" length={run.word.length} valueAt={index => run.word[index]} active={step.index} roleAt={index => (step.changed.includes(index) ? 'changed' : '')} />
    <output aria-label="Changes">{`Changes so far: ${step.count}`}</output>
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

export default function RemoveAlmostEqualCharacters() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Changing a letter only affects its comparison with its two neighbours, so the choice can be made greedily.</p>
    <p>When a letter clashes with the one before it, it is changed to a letter far from both neighbours, and the comparison restarts from the next letter.</p>
  </>} />
}
