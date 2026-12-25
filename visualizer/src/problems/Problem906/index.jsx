import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Input', description: 'Read the range.' },
    { id: 'reject', label: 'Reject', description: 'A palindromic root whose square is not a palindrome.' },
    { id: 'accept', label: 'Accept', description: 'A palindromic root whose square is a palindrome.' },
    { id: 'done', label: 'Complete', description: 'Return the count.' },
  ],
  parse: parseInput, build: buildTrace, code,
  inputLabel: 'Object {left, right} (JSON)',
  url: 'https://leetcode.com/problems/super-palindromes/',
  complexity: 'About 2000 candidate roots, each checked in O(digits). The visualization caps right at 10^12 (LeetCode allows 10^18) and shows the latest 60 candidates.',
  intuition: 'We do this step and repeat it for each half from 1 to 999 until every palindromic root has been tried. Each root is squared, and it counts only if the square is inside the range and is itself a palindrome.',
  question: "Count the palindromes in a range whose squares are also palindromes.",
  approaches: [
    { name: "Generate palindromic roots", intuition: "Generate palindromes up to the square root of the upper bound, square them and test for palindromes.", time: "O(10^(d/2))", space: "O(1)" },
  ],
  examples: [
    { label: 'Two-digit lower bound', input: '{"left":"12","right":"500"}' },
    { label: 'Ninety to a thousand', input: '{"left":"90","right":"1000"}' },
    { label: 'Wide range', input: '{"left":"1","right":"1000000000000"}' },
    { label: 'Single number', input: '{"left":"1","right":"1"}' },
    { label: 'Equal bounds', input: '{"left":"99","right":"99"}' },
    { label: 'Largest bound', input: '{"left":"1000000000000","right":"1000000000000"}' },
    { label: 'Long run: wide range', input: '{"left":"9876543210","right":"999999999999"}' },
  ],
}

export default function SuperPalindromes() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => {
    const cands = step.candidates ?? []
    return <>
      <IndexedSequence label="Candidate roots (latest 60)" length={cands.length} active={step.index === undefined || step.index < 0 ? -1 : cands.length - 1}
        valueAt={i => cands[i].root} roleAt={i => cands[i].ok ? 'accepted' : 'rejected'} />
      <IndexedSequence label="Their squares" length={cands.length} valueAt={i => cands[i].sq} roleAt={i => cands[i].ok ? 'accepted' : 'rejected'} />
      <output aria-label="Count">Super-palindromes found: {step.count}</output>
    </>
  }} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A palindrome is determined by its first half, so roots are enumerated as half + mirror (even length) or half + mirror without the middle digit (odd length), instead of testing every integer.</p>
  </>} />
}
