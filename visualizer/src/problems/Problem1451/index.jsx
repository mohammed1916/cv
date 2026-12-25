import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

// Authored for this site: sentences chosen for the visual, not copied from any statement.
const longRun = Array.from({ length: 50 }, (_, i) => 'q'.repeat(((i * 7) % 50) + 1)).join(' ')

const definition = {
  number: '1451',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Sentence of words',
  url: 'https://leetcode.com/problems/rearrange-words-in-a-sentence/',
  complexity: 'O(w^2 + total letters) time for w words, using insertion sort so equal lengths keep their order.',
  question: 'Reorder the words of a sentence by length, keeping the original order for ties.',
  intuition: 'Length alone decides the order. Each new word slides left past longer words and stops at the first word that is not longer, so equal lengths never swap.',
  approaches: [
    { name: 'Stable sort by length', intuition: 'Sort words by length with a stable method, then capitalize the first word.', time: 'O(w^2 + letters)', space: 'O(w)' },
  ],
  examples: [
    { label: 'Mixed lengths', input: 'Quiet rivers carry pebbles downhill' },
    { label: 'Ties keep order', input: 'Owls sing above tall pines' },
    { label: 'One word', input: 'Lantern' },
    { label: 'Mixed capitals', input: 'Kettle Bread Jam Honey' },
    { label: 'Long run: 50 words', input: longRun },
  ],
}

const renderVisual = ({ step }) => {
      const { order, hole, picked } = step.snapshot
      return <>
        <div role="list" aria-label="Words in current order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minHeight: 40 }}>
          {order.map((w, i) => <span key={i} role="listitem" style={{
            border: `${i === hole ? 2 : 1}px solid ${i === hole ? 'var(--text)' : 'var(--border)'}`,
            padding: '4px 8px', fontFamily: 'monospace', minWidth: 48, textAlign: 'center',
          }}>{w === null ? '·' : w}</span>)}
        </div>
        <p>Picked word: {picked ?? 'none'}{hole !== null ? ` · open place ${hole}` : ''}</p>
        <p>{step.message}</p>
      </>
    }
const renderReasoning = ({ step }) => <>
      <p><strong>Order:</strong> words are sorted by length only. Equal lengths keep their original order, because a longer word moves right only when it is strictly longer.</p>
      <p><strong>Capitals:</strong> every word is lowercased first, then only the first word of the result is capitalized.</p>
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

export default function RearrangeWordsInASentence() {
  return (
    <GuidedProblemWorkspace
      definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={renderReasoning}
    />
  );
}
