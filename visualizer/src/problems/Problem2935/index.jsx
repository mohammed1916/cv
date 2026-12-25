import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Sort', description: 'Sort the numbers and start an empty window.' },
    { id: 'add', label: 'Add', description: 'Add the next number to the window and the trie.' },
    { id: 'shrink', label: 'Shrink', description: 'Drop numbers that are more than half the newest value.' },
    { id: 'query', label: 'Query', description: 'Find the best xor partner inside the window.' },
    { id: 'done', label: 'Complete', description: 'Report the maximum strong pair xor.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON array of integers from 1 to 30, for example [1,2,3,4,5]',
  url: 'https://leetcode.com/problems/maximum-strong-pair-xor-ii/',
  complexity: 'O(n log n + n * B) time for B = 5 bits. The visualization caps the array at 12 values.',
  question: "Find the maximum XOR over strong pairs, where the array may be large.",
  approaches: [
    { name: "Sorted window with binary trie", intuition: "Slide a window over the sorted values and keep the window in a binary trie, deleting values as the left pointer moves.", time: "O(n log n + n\u00b7B)", space: "O(n\u00b7B)" },
    { name: "Brute force pairs", intuition: "Test every pair against the strong-pair rule and keep the largest XOR.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six values, unsorted', input: '[9,4,7,1,3,8]' },
    { label: 'Pair', input: '[10,20]' },
    { label: 'Single value', input: '[9]' },
    { label: 'Equal values', input: '[6,6,6]' },
    { label: 'Largest values', input: '[30,15,1,30,29]' },
    { label: 'Long run: 12 values', input: '[10,30,21,21,12,26,25,28,8,13,16,2]' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => {
    const sorted = [...run.input].sort((a, b) => a - b)
    return <>
      <IndexedSequence label="Sorted numbers (window in brackets)" length={sorted.length} valueAt={index => sorted[index]}
        active={step.right} roleAt={index => (index >= step.left && index <= step.right ? 'window' : 'outside')} />
      <output aria-label="Window">{`Window: ${step.right >= step.left ? `${sorted[step.left]} to ${sorted[step.right] ?? ''}` : 'empty'} · best xor: ${step.best}`}</output>
    </>
  }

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

export default function MaxStrongPairXor() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A pair (x, y) with x at most y is strong when y is at most 2x. Sorted order makes the valid partners of each new value a sliding window.</p>
    <p>A trie of the window answers the best xor partner in B steps, and removing a number from the trie only decrements counts.</p>
  </>} />
}
