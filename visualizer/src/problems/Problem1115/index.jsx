import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";

const definition = {
  number: "1115",
  phases: [
    { id: "setup", label: "Setup", description: "Create the two permits." },
    { id: "start", label: "Start", description: "Start both threads." },
    { id: "foo", label: "foo", description: "The foo thread waits for its permit, prints foo, and releases bar." },
    { id: "bar", label: "bar", description: "The bar thread waits for its permit, prints bar, and releases foo." },
    { id: "done", label: "Return", description: "Return the printed text." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON object with n, 1 to 1000 (e.g. {"n":2})',
  url: "https://leetcode.com/problems/print-foobar-alternately/",
  complexity: "O(n) time and O(1) extra space beyond the printed output: each thread prints n times.",
  question: "Make two threads print foo and bar alternately, n times each.",
  approaches: [
    { name: "Alternating locks", intuition: "Two signals hand control back and forth so each print waits for the other thread.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: "n = 3", input: '{"n":3}' },
    { label: "n = 4", input: '{"n":4}' },
    { label: "Smallest n", input: '{"n":1}' },
    { label: "Largest n", input: '{"n":1000}' },
    { label: "Long run: n = 200", input: '{"n":200}' },
  ],
};

export default function PrintFooBarVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => (
        <>
          <IndexedSequence
            label="Printed output"
            length={run.tokens.length}
            valueAt={(index) => (index < step.printedCount ? run.tokens[index] : "·")}
            active={step.printedCount}
          />
          <dl aria-label="Permits">
            <dt>fooPermit</dt>
            <dd>{step.fooPermit ? "available" : "taken"}</dd>
            <dt>barPermit</dt>
            <dd>{step.barPermit ? "available" : "taken"}</dd>
          </dl>
        </>
      )}
      renderReasoning={({ step }) => (
        <>
          <p>foo() may print only when its permit is available. Each print hands the permit to the other thread, so output strictly alternates foo, bar, foo, bar.</p>
          <p>Playback runs the threads in a fixed order for clarity; the semaphores keep the same output under any real scheduling.</p>
          <p>{step.message}</p>
        </>
      )}
    />
  );
}
