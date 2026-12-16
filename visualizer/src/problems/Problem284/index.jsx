import withProblemStory from '../../components/shared/withProblemStory';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/284.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import PeekingIteratorScene from './PeekingIteratorScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '284',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Values and operations as JSON, e.g. [[3, 7], ["peek", "next"]]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Each operation is O(1): one buffer holds the look-ahead value. Space is O(1) beyond the wrapped iterator.',
  question: 'Wrap an iterator so that, besides next and hasNext, it supports peek, which returns the upcoming value without consuming it.',
  intuition: 'We do each requested operation in turn and repeat until every call has run. The buffer always holds the next value, so peek reads it, next hands it out and refills it, and hasNext checks it.',
  approaches: [
    { name: 'One-element look-ahead buffer', intuition: 'Always keep the next value in a buffer. peek reads the buffer, next returns it and refills from the underlying iterator, and hasNext checks whether the buffer is empty.', time: 'O(1) per operation', space: 'O(1)' },
  ],
}

function PeekingIteratorVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <PeekingIteratorScene run={run} step={step} />} />
}

export default withProblemStory(PeekingIteratorVisualizer, storyGuide);
