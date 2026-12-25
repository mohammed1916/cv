import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Whole range', description: 'The answer index can be anywhere.' },
    { id: 'right', label: 'Go right', description: 'The middle letter is not greater: search the right half.' },
    { id: 'keep', label: 'Keep left', description: 'The middle letter is greater: it is a candidate.' },
    { id: 'done', label: 'Complete', description: 'Return the letter at lo, wrapping if needed.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'letters and target (JSON object)',
  url: 'https://leetcode.com/problems/find-smallest-letter-greater-than-target/',
  complexity: 'O(log n) time and O(1) extra space.',
  question: "Find the first letter alphabetically after a target letter, wrapping around if needed.",
  intuition: "Binary search on the sorted letters: each test rules out half of the range until the first greater letter is pinned down.",
  approaches: [
    { name: "Binary search with wrap", intuition: "Binary search for the first letter above the target and wrap to the first letter if none exists.", time: "O(log n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Middle', input: '{"letters":["c","f","j","m","q"],"target":"k"}' },
    { label: 'Wrap', input: '{"letters":["b","d","e"],"target":"f"}' },
    { label: 'Repeat', input: '{"letters":["a","a","c","c"],"target":"a"}' },
    { label: 'Target equals a letter', input: '{"letters":["a","c","c","f"],"target":"c"}' },
    { label: 'Wraps around', input: '{"letters":["a","z"],"target":"z"}' },
    { label: 'Two letters', input: '{"letters":["x","y"],"target":"a"}' },
    { label: 'Long run: 40 letters', input: '{"letters":["a","a","b","b","d","f","g","g","g","g","h","h","i","i","j","j","k","k","k","k","l","n","n","n","n","o","p","q","q","r","s","t","t","w","w","x","x","z","z","z"],"target":"m"}' },
  ],
}

export default function NextGreatestLetter() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label={`Letters (target ${run.input.target})`} length={run.input.letters.length} active={step.mid ?? -1}
      valueAt={i => run.input.letters[i]}
      roleAt={i => (i === step.lo && i === step.hi - 1 ? 'lo, hi' : i === step.lo ? 'lo' : i === step.hi ? 'hi' : i === step.mid ? 'mid' : i > step.lo && i < step.hi ? 'range' : '')} />
    <p><strong>Range:</strong> lo = {step.lo}, hi = {step.hi}{step.mid !== null ? `, mid = ${step.mid}` : ''}</p>
    <output aria-label="Step">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>The search interval is half-open: lo is the first index that could be the answer, and hi is one past the last candidate. Each test halves it.</p>
    <p>When no letter is greater, lo runs past the end and the answer wraps to the first letter.</p>
  </>} />
}
