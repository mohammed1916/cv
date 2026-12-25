import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: "setup", label: "Setup", description: "Start with count 0 and the vowel set." },
    { id: "start", label: "Start", description: "Fix the start index of the substring." },
    { id: "extend", label: "Extend", description: "Extend the substring to the end index j." },
    { id: "measure", label: "Count", description: "Count vowels and consonants in s[i..j]." },
    { id: "check", label: "Check", description: "Test the equal-count and divisibility rule." },
    { id: "record", label: "Record", description: "Add a beautiful substring to the total." },
    { id: "done", label: "Result", description: "Return the total count." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object: {"s": "abba", "k": 1}',
  url: "https://leetcode.com/problems/count-beautiful-substrings-i/",
  complexity: "O(n^2) time and O(1) extra space for string length n. The visualization caps s at 50 letters.",
  question: "Count the substrings whose vowel and consonant counts are equal and whose product is divisible by k.",
  approaches: [
    { name: "Enumerate substrings", intuition: "For each start, extend the end and track vowel and consonant counts.", time: "O(n^2)", space: "O(1)" },
    { name: "Prefix balance counting", intuition: "Count pairs of prefixes with the same balance and position condition.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Five letters, k of three', input: '{"s":"zzyyx","k":3}' },
    { label: 'Six letters, k of seven', input: '{"s":"hmnopq","k":7}' },
    { label: 'Single letter', input: '{"s":"a","k":1}' },
    { label: 'Repeated vowel', input: '{"s":"aaaa","k":2}' },
    { label: 'Upper length', input: '{"s":"aeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiouaeiou","k":1000}' },
    { label: 'Long run: 50 letters', input: '{"s":"owcquqjpwsiqbqjtdpwcueniuyrmqrlnosxlwxxgerxwkseivr","k":7}' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => (
        <>
          <IndexedSequence
            label="s"
            length={run.input.s.length}
            valueAt={(index) => run.input.s[index]}
            active={step.j}
            roleAt={(index) => (step.i >= 0 && index === step.i ? "l" : step.i >= 0 && index === step.j ? "r" : step.i >= 0 && index > step.i && index < step.j ? "window" : "")}
          />
          <p>
            k = {run.input.k} · window s[{step.i}..{step.j}] · count so far: {step.count}
          </p>
        </>
      )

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

export default function CountBeautifulSubstringsVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => <p>{step.message}</p>}
    />
  );
}
