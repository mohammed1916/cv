import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import OverviewVisual from './OverviewVisual'
import { code, python, parseInput, buildTrace } from "./algorithm";
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: "2849",
  phases: [
    { id: "distance", label: "Distances", description: "Compute the horizontal and vertical distances." },
    { id: "check", label: "Check", description: "Compare with the time." },
    { id: "result", label: "Result", description: "Report reachability." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "sx, sy, fx, fy, t (e.g. {\"sx\": 2, \"sy\": 4, \"fx\": 7, \"fy\": 7, \"t\": 6})",
  url: "https://leetcode.com/problems/determine-if-a-cell-is-reachable-at-a-given-time/",
  complexity: "O(1) time and O(1) space.",
  question: "Decide whether a grid cell can be reached from a start cell in exactly the given number of steps, where a step must move to a neighbouring cell.",
  approaches: [
    { name: "Distance and parity check", intuition: "Compute the Chebyshev distance; the cell is reachable when the time is at least that distance and the remaining steps can be spent without changing parity.", time: "O(1)", space: "O(1)" },
    { name: "Breadth-first search", intuition: "Search by steps from the start and check whether the cell appears at the target time.", time: "O(time * cells)", space: "O(cells)" },
  ],
  examples: [
    { label: "Example 1", input: "{\"sx\": 2, \"sy\": 4, \"fx\": 7, \"fy\": 7, \"t\": 6}" },
    { label: "Example 2", input: "{\"sx\": 3, \"sy\": 1, \"fx\": 7, \"fy\": 3, \"t\": 3}" },
    { label: "Zero time", input: "{\"sx\":1,\"sy\":1,\"fx\":1,\"fy\":1,\"t\":0}" },
    { label: "Same column", input: "{\"sx\":5,\"sy\":2,\"fx\":5,\"fy\":9,\"t\":7}" },
    { label: "Largest values", input: "{\"sx\":1000000000,\"sy\":1000000000,\"fx\":1,\"fy\":1,\"t\":1000000000}" },
    { label: "Long run: seeded coordinates", input: "{\"sx\":368327,\"sy\":688456,\"fx\":903989,\"fy\":682718,\"t\":132563}" },
  ],
};

const row = { display: "grid", gridTemplateColumns: "120px 1fr 56px", gap: 8, alignItems: "center", color: "var(--text)" };

// Bars are drawn on one scale: the larger of the needed steps and the time allowed.
function Bar({ label, value, scale, highlight = false }) {
  const pct = scale > 0 ? (value / scale) * 100 : 0;
  return <div style={row}>
    <span>{label}</span>
    <div style={{ background: "var(--surface2)", borderRadius: 6, height: 14, overflow: "hidden" }}>
      <div style={{ width: `${Math.min(100, pct)}%`, height: "100%", background: highlight ? "var(--primary)" : "var(--border, currentColor)" }} />
    </div>
    <strong>{value}</strong>
  </div>;
}

// One recorded frame, drawn by the trace stage and by the edge-case stage.
const renderStep = ({ run, step }) => {
        const { sx, sy, fx, fy, t } = run.input;
        const dx = Math.abs(fx - sx);
        const dy = Math.abs(fy - sy);
        const need = Math.max(dx, dy);
        const scale = Math.max(need, t, 1);
        const reached = step.phase === "result";
        const verdict = dx === 0 && dy === 0 ? t !== 1 : need <= t;
        return (
          <section aria-label="Distance against time" style={{ display: "grid", gap: 8 }}>
            <Bar label="horizontal |dx|" value={dx} scale={scale} highlight={step.active === 0} />
            <Bar label="vertical |dy|" value={dy} scale={scale} highlight={step.active === 1} />
            <Bar label="steps needed" value={need} scale={scale} highlight={reached} />
            <Bar label="time t" value={t} scale={scale} highlight={step.active === 2} />
            {reached && <output aria-label="Verdict" style={{ color: "var(--text)" }}>{`Reachable: ${verdict}`}</output>}
          </section>
        );
      }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
}

export default function Problem2849Visualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderStep}
      renderReasoning={({ step }) => <p>{step.detail}</p>}
    />
  );
}
