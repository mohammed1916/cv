import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import RecordStateTable from '../../components/shared/RecordStateTable'
import { buildTrace, parseInput, code, python, pythonLineMap, phases } from './algorithm'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Length (JSON object with n)',
  url: 'https://leetcode.com/problems/generate-a-string-with-characters-that-have-odd-counts/',
  complexity: 'O(n) time and O(n) space for the output. The visualization accepts n up to 500.',
  question: "Build a string of length n where every letter appears an odd number of times.",
  approaches: [
    { name: "Fill one letter then pad", intuition: "Use one letter for all but one position, then add a letter for the last position.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Odd n', input: '{"n":7}' },
    { label: 'Even n', input: '{"n":6}' },
    { label: 'One', input: '{"n":1}' },
    { label: "Two letters", input: "{\"n\":2}" },
    { label: "Largest n", input: "{\"n\":500}" },
    { label: "Long run: n 300 to 499", input: "{\"n\":453}" },
  ],
}

export default function OddCountString() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={({ run, step }) => <>
    <IndexedSequence label={`Output (target length ${run.input.n})`} length={step.snapshot.out.length}
      valueAt={i => step.snapshot.out[i]} active={step.snapshot.out.length - 1} roleAt={i => (step.snapshot.out[i] === 'b' ? 'single' : '')} />
    <RecordStateTable label="Letters so far" columns={['letter', 'count', 'parity']}
      rows={[...new Set(step.snapshot.out)].map(ch => {
        const count = step.snapshot.out.split(ch).length - 1
        return { letter: ch, count, parity: count % 2 === 1 ? 'odd' : 'even' }
      })} />
    <p>{step.snapshot.rule === 'single' ? 'Odd length: one letter is enough.' : step.snapshot.rule === 'pair' ? 'Even length: a repeated a plus one b.' : 'Choose the rule from the parity of n.'}</p>
  </>} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>A single letter repeated an odd number of times is valid when n is odd. When n is even, one odd count for a plus one b works because n - 1 is odd.</p>
  </>} />
}
