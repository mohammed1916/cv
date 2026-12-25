import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Setup', description: 'Start with an empty border and a table of zeros.' },
    { id: 'scan', label: 'Next character', description: 'Try to extend the current border with this character.' },
    { id: 'fall', label: 'Fall back', description: 'Use a shorter border, which was already computed, after a mismatch.' },
    { id: 'match', label: 'Compare', description: 'Extend the border on a match, or leave it at zero.' },
    { id: 'done', label: 'Complete', description: 'Report the longest prefix that is also a suffix.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Lowercase string as JSON, 1 to 40 characters',
  url: 'https://leetcode.com/problems/longest-happy-prefix/',
  complexity: 'O(n) time and O(n) space for the prefix function.',
  question: "Find the longest prefix of a string that is also a suffix, excluding the whole string.",
  approaches: [
    { name: "Prefix function", intuition: "Compute the KMP prefix table and read its final value.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Prefix border chain', input: '"bdbdabd"' },
    { label: 'Two blocks of aab', input: '"aabaab"' },
    { label: 'Repeated letters', input: '"aaaa"' },
    { label: "Single letter", input: "\"a\"" },
    { label: "Two letters, no border", input: "\"ab\"" },
    { label: "Longest input, forty letters", input: "\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\"" },
    { label: "Long run: 40 letters", input: "\"unyfcljyqojzkvvixmabnzjblggjtlhyhmdcykpn\"" },
  ],
}

export default function LongestHappyPrefix() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => {
    const s = run.input
    const i = step.i ?? -1
    const k = step.k ?? 0
    const charRole = index => {
      if (index === i) return 'scanning'
      if (i >= 0 && index >= i - k && index < i) return 'border (suffix)'
      if (index < k) return 'border (prefix)'
      return ''
    }
    return <>
      <IndexedSequence label="Characters of s" length={s.length} valueAt={index => s[index]} active={i} roleAt={charRole} />
      <IndexedSequence label="pi (border length at each index)" length={s.length} valueAt={index => step.pi[index]} active={i} roleAt={() => ''} />
      <output aria-label="Border length">{`Current border length k = ${k}`}</output>
    </>
  }} renderReasoning={() => <>
    <p>A border is a prefix that is also a suffix. If the border ending at position i-1 has length k, the next character can extend it only when it equals s[k].</p>
    <p>On a mismatch, the prefix function gives the next shorter border without rescanning the string, so each character is compared a bounded number of times.</p>
  </>} />
}
