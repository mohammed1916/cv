import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from "../../components/shared/GuidedProblemWorkspace";
import IndexedSequence from "../../components/shared/IndexedSequence";
import { code, python, pythonLineMap, parseInput, buildTrace } from "./algorithm";

const METHOD_NAMES = ["first()", "second()", "third()"];

const definition = {
  intuition: "Each method waits for the word before it, prints its own word, and then releases the next waiting method, so the output is always first, second, third.",
  number: "1114",
  phases: [
    { id: "arrive", label: "Arrive", description: "A thread calls its method." },
    { id: "wait", label: "Wait", description: "The method waits for the previous word to print." },
    { id: "print", label: "Print", description: "The method prints its word and releases the next waiting method." },
    { id: "done", label: "Return", description: "Return the full printed text." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  pythonLineMap,
  inputLabel: 'JSON object with nums, a permutation of [1, 2, 3] (e.g. {"nums":[2,1,3]})',
  url: "https://leetcode.com/problems/print-in-order/",
  complexity: "Each method waits at most once. Real thread timing is unpredictable; the playback replays one deterministic arrival order.",
  question: "Make three threads print first, second and third in that order, whatever order they are called in.",
  approaches: [
    { name: "Two semaphores in sequence", intuition: "Each stage waits for a signal from the previous stage, prints, and then signals the next.", time: "O(1) per call", space: "O(1)" },
  ],
  examples: [
    { label: "nums = [2,1,3]", input: '{"nums":[2,1,3]}' },
    { label: "nums = [3,2,1]", input: '{"nums":[3,2,1]}' },
    { label: "Already sorted", input: '{"nums":[1,2,3]}' },
    { label: "Smallest value last", input: '{"nums":[2,3,1]}' },
    { label: "Largest value first", input: '{"nums":[3,1,2]}' },  ],
};

export default function PrintInOrderVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
      definition={definition}
      renderVisual={({ run, step }) => (
        <>
          <IndexedSequence
            label="Calls in arrival order"
            length={run.input.nums.length}
            valueAt={(index) => `${run.input.nums[index]} · ${METHOD_NAMES[run.input.nums[index] - 1]}`}
            roleAt={(index) => step.statuses[index]}
            active={step.current ?? -1}
          />
          <IndexedSequence
            label="Printed output"
            length={run.order.length}
            valueAt={(index) => (index < step.printedCount ? run.order[index] : "·")}
            active={step.printedCount}
          />
        </>
      )}
      renderReasoning={({ step }) => (
        <>
          <p>The three methods run on separate threads, so their start order is not guaranteed. Events make second() wait for first(), and third() wait for second().</p>
          <p>Playback replays a fixed arrival order so every step is visible. Whatever the arrival order, the printed text is always firstsecondthird.</p>
          <p>{step.message}</p>
        </>
      )}
    />
  );
}
