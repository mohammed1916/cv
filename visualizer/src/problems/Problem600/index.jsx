import authoredExamples0 from '../../config/examples/collection--600.js';

import SequenceGuidedWorkspace from '../families/sequenceStories/SequenceGuidedWorkspace';
import { definitions } from '../families/collectionStories/definitionGroups/bitsAndTextBatch.js';
import { buildTrace, phases, code, python } from './visualAlgorithm';

const definition = { ...definitions[600], examples: authoredExamples0, build: buildTrace, phases, code, python, pythonStages: undefined };
function Visualizer() { return <SequenceGuidedWorkspace definition={definition} />; }
export default Visualizer;
