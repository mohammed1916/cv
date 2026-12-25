import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem1016Scene from './Problem1016Scene'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the check: every number from 1 up to n must be found in the string.' },
    { id: 'check', label: 'Look up', description: 'Write the current number in binary and look for that run of digits.' },
    { id: 'found', label: 'Found', description: 'The run appears, so move on to the next number.' },
    { id: 'missing', label: 'Missing', description: 'One spelling is absent, which settles the answer.' },
    { id: 'done', label: 'Result', description: 'Every number was found, so the answer is yes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s (binary digits, up to 40) and n (1 to 64)',
  url: 'https://leetcode.com/problems/binary-string-with-substrings-representing-1-to-n/',
  complexity: 'O(n * L) time with L the length of s, using a plain substring search, and O(1) extra space. The visualization caps s at 40 digits and n at 64.',
  question: 'Does a binary string contain the binary spelling of every number from 1 to n as a contiguous piece?',
  intuition: 'Check the numbers in order. Each number is written in binary and searched for in the string. The first one that is not present ends the check with no.',
  approaches: [
    { name: 'Check each number in order', intuition: 'Write each number in binary and search the string; stop at the first miss.', time: 'O(n x L)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Small run', input: '{"s":"0110","n":3}' },
    { label: 'Missing four', input: '{"s":"0110111","n":4}' },
    { label: 'Covers up to five', input: '{"s":"0110111001011","n":5}' },
    { label: 'Single digit', input: '{"s":"1","n":1}' },
  ],
}

export default function Problem1016Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem1016Scene step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Every number has one binary spelling. The string passes only if each spelling appears somewhere inside it.</p>
  </>} />
}
