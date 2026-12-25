import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RevertStrips from './RevertStrips'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with one second.' },
    { id: 'miss', label: 'Miss', description: 'The remaining letters do not match the start.' },
    { id: 'match', label: 'Match', description: 'The remaining letters match the start of the word.' },
    { id: 'free', label: 'Free', description: 'Every original letter has been removed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with word (lowercase, 1 to 50 letters) and k (1 to the word length)',
  url: 'https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-i/',
  complexity: 'O(n^2) time in the worst case with direct string comparison, where n is the word length.',
  question: "Find the smallest number of steps after which removing a fixed count from the front returns the word to its start.",
  approaches: [
    { name: "Compare shifted strings", intuition: "Try each step count and check whether the remaining suffix matches the prefix.", time: "O(n^2 / k)", space: "O(1)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"word":"xyxzxy","k":2}' },
    { label: 'Example 2', input: '{"word":"mnmnm","k":1}' },
    { label: 'Example 3', input: '{"word":"aabbaab","k":3}' },
    { label: 'Single letter', input: '{"word":"a","k":1}' },
    { label: 'Equal letters', input: '{"word":"aaaa","k":2}' },
    { label: 'k equals word length', input: '{"word":"abcdeabcdeabcdeabcdeabcdeabcdeabcdeabcdeabcdeabcde","k":50}' },
    { label: 'Long run: 50 letters', input: '{"word":"ccccabbabccbcabcacbccacaaaccabcbaaaccbcbbcbacbcbac","k":25}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <RevertStrips word={run.input.word} t={step.t} k={run.input.k} rest={step.rest} prefix={step.prefix} />
    <output aria-label="Second being tested">{`t = ${step.t}, removed ${step.cut ?? 0} letters of ${run.input.word.length}`}</output>
    <output aria-label="Remaining letters and start">{step.rest !== undefined ? `remaining "${step.rest}" against start "${step.prefix}"` : 'no comparison yet'}</output>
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

export default function RevertWordI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>After t seconds the first t times k letters are gone. The word can be restored when the letters left behind equal the start of the word, because the appended letters are free.</p>
    <p>Once t times k reaches the word length, nothing remains to compare, so the answer is t.</p>
  </>} />
}
