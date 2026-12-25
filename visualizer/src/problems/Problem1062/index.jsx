import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import RepeatGridView from './RepeatGridView'
import { buildTrace, parseInput, code, python } from './algorithm.js'

const definition = {
  number: '1062',
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no repeat found.' },
    { id: 'pair', label: 'Pair', description: 'Compare two positions.' },
    { id: 'match', label: 'Match', description: 'The letters agree, so extend the run.' },
    { id: 'miss', label: 'Miss', description: 'The letters differ; no run ends here.' },
    { id: 'best', label: 'Best', description: 'A longer repeat was found.' },
    { id: 'done', label: 'Result', description: 'Report the longest repeat.' },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Object with a string s',
  url: 'https://leetcode.com/problems/longest-repeating-substring/description/',
  complexity: 'O(n^2) time and O(n^2) space for a string of length n, using a table of runs for each pair of positions. The visualization caps s at 20 characters; the official bound is not verified.',
  question: "Find the length of the longest substring that occurs at least twice, possibly overlapping.",
  approaches: [
    { name: "Pairwise run table", intuition: "For each pair of start positions, track the matching run length; the largest run between distinct starts is the answer.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Overlapping pair', input: '{"s":"banana"}' },
    { label: 'No repeat', input: '{"s":"qwerty"}' },
    { label: 'Two pairs', input: '{"s":"xyzyz"}' },
    { label: 'Single letter', input: '{"s":"a"}' },
    { label: 'Repeated letter', input: '{"s":"aaaa"}' },
    { label: 'Longest input, no repeats', input: '{"s":"abcdefghijklmnopqrst"}' },
    { label: 'Long run: 20 letters', input: '{"s":"xzyyzxyxzyxzyyyxzxyz"}' },
  ],
}

export default function LongestRepeatingSubstring() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => <RepeatGridView run={run} step={step} />}
      renderReasoning={({ step }) => <p>{step.message} A repeat that ends at positions i and j extends the repeat that ended one step earlier at i-1 and j-1, so each cell builds on its diagonal neighbour.</p>}
    />
  )
}
