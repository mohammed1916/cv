import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: '1456',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with text and k (JSON)',
  url: 'https://leetcode.com/problems/maximum-number-of-vowels-in-a-substring-of-given-length/',
  complexity: 'O(n) time and O(1) extra space: each character enters and leaves the window once.',
  question: 'Find the largest number of vowels in any substring of a fixed length k.',
  approaches: [
    { name: 'Fixed-size sliding window', intuition: 'Add the incoming character, drop the outgoing one, and keep the best vowel count seen.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Mixed letters', input: '{"text":"sunnyideas","k":4}' },
    { label: 'No vowels', input: '{"text":"rhythms","k":3}' },
    { label: 'Whole word', input: '{"text":"oboe","k":4}' },
    { label: 'Alternating', input: '{"text":"abababab","k":2}' },
    { label: 'Late peak', input: '{"text":"qqqqiou","k":3}' },
  ],
}

const renderVisual = ({ run, step }) => {
      const { text, k } = run.input
      const { start, count, best, bestStart, entering, leaving } = step.snapshot
      const hasWindow = start !== null && start !== undefined
      const left = hasWindow ? start : -1
      const right = hasWindow ? start + k - 1 : -1
      const bestEnd = bestStart + k - 1
      const roleAt = i => {
        const parts = []
        if (hasWindow && i === left) parts.push('l')
        if (hasWindow && i === right) parts.push('r')
        if (i >= bestStart && i <= bestEnd && best > 0) parts.push('best')
        return parts.join(' ')
      }
      return <>
        <IndexedSequence label={`Text, with the window of length ${k} from l to r`} length={text.length} active={hasWindow ? right : -1}
          valueAt={i => text[i]} roleAt={roleAt} />
        <p style={{ color: 'var(--text)' }}>
          {hasWindow ? `Window [${left}, ${right}] has ${count} vowels.` : 'No window yet.'}
          {entering !== null && entering !== undefined ? ` Entering ${text[entering]} at ${entering}, leaving ${text[leaving]} at ${leaving}.` : ''}
        </p>
        <p style={{ color: 'var(--text)' }}>Best so far: {best} vowels, in the window starting at {bestStart}.</p>
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>Slide, do not rescan:</strong> moving the window one step adds the character entering on the right and removes the one leaving on the left.</p>
      <p>{step.message}</p>
    </>

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MaxVowelsWindow() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
