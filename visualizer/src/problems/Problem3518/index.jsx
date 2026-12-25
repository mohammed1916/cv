import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Count the palindromes that could be formed.' },
    { id: 'skip', label: 'Skip block', description: 'Whole blocks of palindromes starting with a smaller letter are skipped.' },
    { id: 'place', label: 'Place letter', description: 'The block that contains the k-th palindrome fixes the next letter.' },
    { id: 'none', label: 'Empty', description: 'There are too few palindromes.' },
    { id: 'done', label: 'Complete', description: 'Build the palindrome from the left half.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'An object with s and k, for example {"s": "abba", "k": 2}',
  url: 'https://leetcode.com/problems/smallest-palindromic-rearrangement-ii/',
  complexity: 'O(n * 26) block counts with big integers. The visualization caps s at 60 letters.',
  question: "Find the k-th smallest palindrome that can be formed by rearranging a string's letters.",
  approaches: [
    { name: "Factorial counting", intuition: "Count arrangements with multinomial coefficients and pick the k-th one letter by letter.", time: "O(n * 26)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five letters, k three', input: '{"s":"lovol","k":3}' },
    { label: 'Four letters, k five', input: '{"s":"mnnm","k":5}' },
    { label: 'Seven letters, k two', input: '{"s":"ppqqqpp","k":2}' },
    { label: 'Single letter with k 1', input: '{"s":"a","k":1}' },
    { label: 'Equal letters tie', input: '{"s":"aaaa","k":2}' },
    { label: 'Largest k with 60 letters', input: '{"s":"zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz","k":1000000}' },
    { label: 'Long run: 59 letters', input: '{"s":"jgjvlwyqptchamwlibrhhdxzxugryqyrguxzxdhhrbilwmahctpqywlvjgj","k":1000}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="String s" length={run.input.s.length} valueAt={index => run.input.s[index]} active={-1} />
    <section aria-label="Letters available">
      <h4>Letters available for the left half</h4>
      <ol style={{ display: 'flex', gap: 6, flexWrap: 'wrap', listStyle: 'none', padding: 0 }}>
        {Object.entries(run.input.s.split('').reduce((acc, ch) => ({ ...acc, [ch]: (acc[ch] || 0) + 1 }), {})).sort(([a], [b]) => a.localeCompare(b)).map(([ch, n]) => <li key={ch}
          style={{ border: '1px solid var(--border)', borderRadius: 6, padding: '6px 10px', background: 'var(--surface2)', color: 'var(--text)' }}><strong>{ch}</strong> x{Math.floor(n / 2)} in left half</li>)}
      </ol>
    </section>
    <output aria-label="Left half so far">{`Left half so far: ${step.left || '(empty)'}`}</output>
    <output aria-label="Remaining rank">{`Remaining rank k: ${step.rank}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function SmallestPalindromicRearrangementTwo() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Distinct palindromes correspond to distinct arrangements of the left half, so the k-th palindrome is found by choosing one letter at a time.</p>
    <p>Each letter choice owns a block of palindromes; whole blocks are skipped by subtracting their size from k.</p>
  </>} />
}
