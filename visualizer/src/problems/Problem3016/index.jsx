import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'count', label: 'Count', description: 'Count how often each letter appears.' },
    { id: 'sort', label: 'Rank', description: 'Sort the letters by frequency.' },
    { id: 'assign', label: 'Assign', description: 'Charge each letter its presses for its rank.' },
    { id: 'done', label: 'Complete', description: 'Report the minimum pushes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase word of 1 to 30 letters (JSON string)',
  url: 'https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-ii/',
  complexity: 'O(n + k log k) where k is the number of distinct letters. The visualization caps input at 30 letters.',
  question: "Find the fewest key presses needed to type a word when letters are assigned to keys in rounds of eight.",
  approaches: [
    { name: "Frequency ranking into rounds", intuition: "Sort letter counts descending and charge each letter its count times its round number.", time: "O(26 log 26)", space: "O(26)" },
  ],
  examples: [
    { label: 'Descending letters', input: '"gfedcb"' },
    { label: 'Doubled letters, 14 characters', input: '"qqrsttuvwxyzaa"' },
    { label: "Single letter", input: '"a"' },
    { label: "Repeated letters", input: '"aaaaaaaaaa"' },
    { label: "Thirty letters", input: '"abcabcabcabcabcabcabcabcabcabc"' },
    { label: "Long run: 30 letters", input: '"sltptqqfhrgddiaytlbhzqpwmsygwv"' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => <>
    <IndexedSequence label="Letters by frequency" length={step.ranked.length}
      valueAt={i => `${step.ranked[i].letter}:${step.ranked[i].freq}`}
      active={step.rank} roleAt={i => `key ${Math.floor(i / 8) + 1}`} />
    <output aria-label="Pushes so far">{`Total pushes so far: ${step.total}`}</output>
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

export default function PushesToType() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>A letter typed on the first press of its key costs one push per occurrence, so the most frequent letters belong in first positions.</p>
    <p>Eight keys each have a first position, so ranks 0 to 7 cost one press, ranks 8 to 15 cost two, and so on.</p>
  </>} />
}
