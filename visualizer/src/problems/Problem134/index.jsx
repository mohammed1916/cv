import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import { getExamples } from "../../config/examplesRegistry";
import GasStationStory from "./GasStationStory";
import { code, python, parseInput, buildTrace, pythonLineMap } from "./algorithm";
import "./GasStationVisualizer.css";

const definition = {
  phases: [
    { id: "init", label: "Setup", description: "Start at station 0 with an empty tank." },
    { id: "check", label: "Check", description: "Compare the total gas with the total cost." },
    { id: "travel", label: "Travel", description: "Drive from one station to the next." },
    { id: "drive", label: "Drive", description: "Fuel up and drive on." },
    { id: "deficit", label: "Deficit", description: "The tank ran dry, so the start moves past this station." },
    { id: "restart", label: "Restart", description: "Try a new candidate starting station." },
    { id: "done", label: "Result", description: "Report the starting station or -1." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: "Gas and cost (JSON object, e.g. {\"gas\": [2,5,1,3], \"cost\": [3,2,4,1]})",
  url: "https://leetcode.com/problems/gas-station/",
  complexity: "O(n) time and O(1) space for n stations. The visualization caps the trip at 40 stations.",
  question: "Find the starting gas station from which a full circuit is possible.",
  intuition: "We drive one lap around the circle and repeat until the last station is checked. A running tank shows which start can survive each leg.",
  approaches: [
    { name: "Greedy running balance", intuition: "If a station cannot be reached, every station before it cannot be the start either.", time: "O(n)", space: "O(1)" },
    { name: "Try each start", intuition: "Simulate the circuit from every station.", time: "O(n^2)", space: "O(1)" },
  ],
  examples: getExamples("gas-station").map(({ label, gas, cost }) => ({ label, input: JSON.stringify({ gas, cost }) })),
};

export default function GasStationVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => (
        <GasStationStory story={run} step={step} />
      )}
      renderReasoning={({ step }) => <p>{step.explanation ?? step.message}</p>}
    />
  );
}
