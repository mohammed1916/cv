import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import { getExamples } from "../../config/examplesRegistry";
import { Scanner } from "./AtoiVisualizer";
import { INT_MIN, INT_MAX, code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";
import "./AtoiVisualizer.css";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: "whitespace", label: "Spaces", description: "Skip leading spaces." },
    { id: "sign", label: "Sign", description: "Read an optional plus or minus sign." },
    { id: "digit", label: "Digits", description: "Accumulate digits into the number." },
    { id: "stop", label: "Stop", description: "Stop at the first non-digit or at the end." },
    { id: "clamp-min", label: "Clamp low", description: "Clamp a value below the 32-bit minimum." },
    { id: "clamp-max", label: "Clamp high", description: "Clamp a value above the 32-bit maximum." },
    { id: "final", label: "Result", description: "Return the clamped result." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'Input string (e.g. "  -0a9")',
  url: "https://leetcode.com/problems/string-to-integer-atoi/",
  complexity: "O(n) time and O(1) extra space for string length n. The visualization accepts strings up to 200 characters.",
  question: "Convert a string to a 32-bit signed integer by skipping leading spaces, reading an optional sign and digits, and clamping to the integer range.",
  approaches: [
    { name: "Phase-by-phase scan", intuition: "Read the string in order through the whitespace, sign, digit and stop phases, clamping as digits accumulate.", time: "O(n)", space: "O(1)" },
  ],
  examples: getExamples("string-to-integer-atoi").map(example => ({ label: example.label, input: example.s ?? example.value })),
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => (
        <>
          <Scanner input={run.input} step={step} />
          <div className="atoi-state-grid">
            <div className="atoi-card atoi-state-card">
              <div className="atoi-section-label">Parser State</div>
              <div className="atoi-kv-grid">
                <div className="atoi-kv"><span className="atoi-kv-key">Index</span><span className="mono atoi-kv-value">{step.index}</span></div>
                <div className="atoi-kv"><span className="atoi-kv-key">Current char</span><span className="mono atoi-kv-value">{step.currentChar == null ? "—" : step.currentChar === " " ? "␠" : step.currentChar}</span></div>
                <div className="atoi-kv"><span className="atoi-kv-key">Sign</span><span className="mono atoi-kv-value">{step.sign}</span></div>
                <div className="atoi-kv"><span className="atoi-kv-key">Digits read</span><span className="mono atoi-kv-value">{step.digits || "—"}</span></div>
                <div className="atoi-kv"><span className="atoi-kv-key">Unsigned value</span><span className="mono atoi-kv-value">{step.unsignedValue}</span></div>
                <div className="atoi-kv"><span className="atoi-kv-key">Clamped</span><span className="mono atoi-kv-value">{step.clamped || "no"}</span></div>
              </div>
            </div>
          </div>
          <p className="atoi-hint">Range [{INT_MIN}, {INT_MAX}]</p>
        </>
      )

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function StringToIntegerAtoiVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.explanation ?? step.message}</p>}
    />
  );
}
