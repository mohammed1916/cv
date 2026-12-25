import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Compare', description: 'Find the positions where the strings disagree.' },
    { id: 'differ', label: 'Differ', description: 'A differing position is recorded.' },
    { id: 'same', label: 'Match', description: 'Matching positions are skipped.' },
    { id: 'equal', label: 'Equal', description: 'Identical strings need a repeated letter.' },
    { id: 'done', label: 'Verdict', description: 'Return whether one swap works.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  intuition: 'We do this step and repeat it for each position until the strings are compared or a third difference appears. Exactly two differing positions that cross-match can be fixed by one swap.',
  inputLabel: 's and goal (JSON object)',
  url: 'https://leetcode.com/problems/buddy-strings/',
  complexity: 'O(n) time and O(n) space for the letter set.',
  question: "Decide whether swapping two letters in string s can make it equal to goal.",
  approaches: [
    { name: "Length, duplicate and mismatch check", intuition: "Equal strings need a repeated letter; otherwise the strings must differ in exactly two positions that cross-match.", time: "O(n)", space: "O(26)" },
  ],
  examples: [
    { label: 'Cross swap', input: '{"s":"tenor","goal":"notre"}' },
    { label: 'Repeat', input: '{"s":"lemon","goal":"lemon"}' },
    { label: 'Unique', input: '{"s":"fizz","goal":"fizz"}' },
    { label: 'Single letter, no swap possible', input: '{"s":"a","goal":"a"}' },
    { label: 'Equal letters, swap identical', input: '{"s":"aa","goal":"aa"}' },
    { label: 'Longest strings', input: '{"s":"abababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababab","goal":"baababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababababab"}' },
    { label: 'Long run: 200 letters, one swap', input: '{"s":"jmshteknplljdtmymalfrlqqouubrofysejsildqqopdeyusitabaupusrlrlwzyhnptzikpnwwluvwbbpnezlwsvcvfcjldbbkhzrrfkwsqzibovjhlvmyhaayuntdxowybayujsubraztpbdmubjjzwdodidxvqiwuzgnmkoayamhkihbglxudrpnlyvwhuthxglaf","goal":"jmshteknplljdtmymalfrlqqouubrofysejsildqqopdeyusitabaupusrlrlwzyhnptzikpnwwluvwbbpnezlwsvcvfcjldbbkhzrrfkwsqzibovjhlvmyhaayuntdxowybayujsubraztpbdmubjjzwdodidxvqiwuzgnmkoayamhkihbglxudrpnlyvwhuthxlgaf"}' },
  ],
}

export default function BuddyStrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label={`s (differing positions marked)`} length={run.input.s.length} active={step.i ?? -1}
      valueAt={i => run.input.s[i]}
      roleAt={i => (step.diff.includes(i) ? 'differs' : '')} />
    <IndexedSequence label="goal" length={run.input.goal.length} active={step.i ?? -1}
      valueAt={i => run.input.goal[i]}
      roleAt={i => (step.diff.includes(i) ? 'differs' : '')} />
    <output aria-label="Step">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>A single swap can only fix exactly two positions, and they must cross-match. When the strings are already equal, a swap is only harmless if two equal letters are swapped, so a repeated letter is required.</p>
  </>} />
}
