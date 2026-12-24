import authoredExamples0 from '../../config/examples/collection--1822.js';
import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { renderSequenceVisual } from '../families/sequenceStories/SequenceStory';
import { definitions } from '../families/collectionStories/definitionGroups/continued.js';
import edgeCaseData from './edgeCaseData.json';

const definition = { ...definitions[1822], examples: authoredExamples0 };

// Edge cases whose example input parses with this folder's definition; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { definition.parse(item.inputExample); return true } catch { return false }
});
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderSequenceVisual(run.frames.at(-1), definition),
};

export default function Problem1822Visualizer() {
  return <SequenceGuidedWorkspace definition={definition} edgeCases={edgeCases} />;
}
