import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty set of echoes.' },
    { id: 'length', label: 'Half-length', description: 'Check every start for a block that repeats right after itself.' },
    { id: 'done', label: 'Complete', description: 'Report the number of distinct echoes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'A JSON string of lowercase letters, for example "abcabcabc"',
  url: 'https://leetcode.com/problems/distinct-echo-substrings/',
  complexity: 'O(n^3) time in this direct form, with O(1) hash comparisons. The visualization caps input at 20 letters.',
  question: "Count distinct substrings made of a block repeated twice in a row.",
  approaches: [
    { name: "Length and start enumeration", intuition: "Try each even length and start, compare the two halves, and store the distinct echoes in a set.", time: "O(n^3)", space: "O(n^2)" },
    { name: "Rolling hash comparison", intuition: "Compare halves with hashes in constant time, which speeds up the same enumeration.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Interleaved repeats', input: '"mnmnopmn"' },
    { label: 'Repeated letter', input: '"aaaa"' },
    { label: "Single letter", input: "\"a\"" },
    { label: "Repeated pair", input: "\"abab\"" },
    { label: "Twenty distinct letters", input: "\"abcdefghijklmnopqrst\"" },
    { label: "Long run: twenty letters a and b", input: "\"abaabbbbababbabbbbbb\"" },
  ],
}

export default function DistinctEchoSubstrings() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Text" length={run.input.length} valueAt={index => run.input[index]} />
    <output aria-label="Echo count">{`Half-length ${step.len} · distinct echoes: ${step.count}`}</output>
  </>} renderReasoning={() => <>
    <p>An echo is a block a followed immediately by a copy of itself, so every candidate has an even length and a start position.</p>
    <p>For each half-length, a rolling hash checks the two halves quickly, and a set keeps each distinct echo once.</p>
  </>} />
}
