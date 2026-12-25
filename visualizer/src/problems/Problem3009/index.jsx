import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import ChartCrossingView from "./ChartCrossingView";
import { code, python, parseInput, buildTrace } from "./algorithm.js";
import edgeCaseData from './edgeCaseData.json'

const phases = [
  { id: "start", label: "Heights", description: "List the distinct heights and candidate lines." },
  { id: "candidate", label: "Line", description: "Place the horizontal line at a candidate height." },
  { id: "point", label: "Point", description: "A chart point sits exactly on the line." },
  { id: "segment", label: "Segment", description: "A segment crosses the line inside its span." },
  { id: "best", label: "Compare", description: "Keep the largest count so far." },
  { id: "done", label: "Result", description: "Report the best line." },
];

const definition = {
  number: "3009",
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "Array y of 2 to 12 heights, adjacent values different (e.g. [2,5,1,4])",
  url: "https://leetcode.com/problems/maximum-number-of-intersections-on-the-chart/",
  complexity: "O(k * n) time for k distinct heights and n points, since each candidate line is checked against every point and segment; O(n) space. The visualization caps n at 12 points.",
  question: "Find the height that makes a horizontal line cross the most line segments in a chart.",
  approaches: [
    { name: "Candidate heights", intuition: "Test each distinct height and each midpoint between neighbouring heights, counting crossings.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: "Zigzag", input: "[2,5,1,4,3]" },
    { label: "Two points", input: "[7,4]" },
    { label: "Tall peaks", input: "[1,6,2,6,1]" },
    { label: "Two points at the extremes", input: '[0,30]' },
    { label: "Repeated peaks", input: '[3,0,3,0,3]' },
    { label: "Maximum zigzag, 12 points", input: '[0,30,0,30,0,30,0,30,0,30,0,30]' },
    { label: "Long run: 12 points", input: '[21,6,17,14,3,15,20,10,24,15,20,8]' },
  ],
};

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <ChartCrossingView run={run} step={step} />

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

export default function Problem3009Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={renderStep} edgeCases={edgeCases}
      renderReasoning={({ step }) => (
        <p>{step.message}</p>
      )}
    />
  );
}
