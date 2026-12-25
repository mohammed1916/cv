import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import edgeCaseData from './edgeCaseData.json'
import { template } from "./templates";
import IndexedSequence from "../../components/shared/IndexedSequence";
import PatternStrip from "./PatternStrip";
import { code, python, pythonLineMap, parseInput, buildTrace, sampleInputs } from "./algorithm";

const definition = {
  phases: [
    { id: "init", label: "Setup", description: "Read the pattern length and reset the count." },
    { id: "loop", label: "Window", description: "Pick the next window of m + 1 elements." },
    { id: "compare", label: "Compare", description: "Compare one adjacent pair with the pattern." },
    { id: "check", label: "Check", description: "Accept or reject the current window." },
    { id: "count", label: "Count", description: "Increase the count for a matching window." },
    { id: "done", label: "Result", description: "Return the number of matching subarrays." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON {"nums": [...], "pattern": [...]}',
  url: "https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/",
  complexity: "O(n * m) time and O(1) extra space. The visualization caps n at 100.",
  question: "Count subarrays that match a pattern of up, down, and equal steps.",
  approaches: [
    { name: "Window compare", intuition: "Compare each window of differences with the pattern.", time: "O(n\u00b7m)", space: "O(1)" },
  ],
  examples: sampleInputs.map(({ label, input }) => ({ label, input: JSON.stringify(input) })),
};

const renderVisualStep = ({ run, step }) => (
        <div className="algorithm-visual">
          <IndexedSequence
            label="nums"
            length={run.input.nums.length}
            active={step.start >= 0 ? step.start + (step.k >= 0 ? step.k : 0) : -1}
            valueAt={(i) => run.input.nums[i]}
            roleAt={(i) => {
              if (step.start < 0) return ""
              if (i === step.start) return "l"
              if (i === step.start + run.input.pattern.length) return "r"
              return i > step.start && i < step.start + run.input.pattern.length ? "window" : ""
            }}
          />
          <PatternStrip nums={run.input.nums} pattern={run.input.pattern} start={step.start} k={step.k} />
          <p>pattern: [{run.input.pattern.join(", ")}] &nbsp; count: {step.count}</p>
        </div>
      )

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function NumberOfSubarraysPatternVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => <p>{step.explanation}</p>}
    />
  );
}
