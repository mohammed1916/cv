import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Target counts', description: 'Each letter of the target must be supplied its full count.' },
    { id: 'apply', label: 'Apply sticker', description: 'Remove as many needed letters as the sticker provides.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest stickers, or −1.' },
  ],
  parse: parseInput, build: buildTrace, code, python, inputLabel: 'Stickers and target (JSON object)',
  url: 'https://leetcode.com/problems/stickers-to-spell-word/',
  complexity: 'O(S · ∏(cᵢ + 1)) time for S stickers and letter counts cᵢ of the target, since each state is a vector of remaining counts.',
  question: "Find the fewest stickers needed to spell a target word, where each sticker supplies many letters.",
  intuition: "We apply one sticker at a time to the letters still needed, repeating until every letter is covered or no sticker helps.",
  approaches: [
    { name: "Memoised subset search", intuition: "Search over subsets of the target letters already covered, applying one sticker per step.", time: "O(2^t * stickers)", space: "O(2^t)" },
  ],
  examples: [
    { label: 'Two stickers', input: '{"stickers":["with","example","science"],"target":"thehat"}' },
    { label: 'Impossible', input: '{"stickers":["notice","possible"],"target":"basic"}' },
    { label: 'One letter', input: '{"stickers":["a"],"target":"a"}' },
    { label: 'Equal stickers', input: '{"stickers":["ab","ba"],"target":"ab"}' },
    { label: 'One long sticker', input: '{"stickers":["abcdefghij"],"target":"abcdefgh"}' },
    { label: 'Missing letter', input: '{"stickers":["a"],"target":"b"}' },
    { label: 'Long run: eight stickers', input: '{"stickers":["dca","aeadde","bca","ddeeb","cbec","edaeca","bdaabd","dbe"],"target":"acccbaba"}' },
  ],
}

export default function StickersToSpell() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Remaining letters (count to supply)" length={run.letters.length} active={-1}
      valueAt={i => `${run.letters[i]}×${step.remaining[i]}`} roleAt={i => (step.remaining[i] === 0 ? 'written' : '')} />
    <output aria-label="Result">{step.phase === 'done' ? `Result: ${step.result}` : `Stickers used: ${step.used.join(', ') || 'none'}`}</output>
  </>} renderReasoning={({ run, step }) => <>
    <p>{step.message}</p>
    <p><strong>Counts, not just presence:</strong> "{run.input.target}" needs repeated letters, so a state records how many of each remain.</p>
  </>} />
}
