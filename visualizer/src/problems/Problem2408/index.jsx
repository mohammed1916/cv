import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import Problem2408Scene from './Problem2408Scene'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty table', description: 'Start with a table that has no rows.' },
    { id: 'insert', label: 'Insert', description: 'A new row takes the next id.' },
    { id: 'delete', label: 'Delete', description: 'A row is removed, and its id stays unused.' },
    { id: 'select', label: 'Select', description: 'Read one cell from the current table.' },
    { id: 'done', label: 'Result', description: 'Report every select output in order.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with columns (1 to 4) and ops (insert, delete, select lists, up to 12)',
  url: 'https://leetcode.com/problems/design-sql/',
  complexity: 'Each operation is a scan of the stored rows in this visualization, so it is O(rows) per operation. A hash map from id to row gives O(1) per operation, as the Python sketch does.',
  question: 'Support inserts, deletes and cell lookups on one table, where ids are never reused.',
  approaches: [
    { name: 'Rows in a map keyed by id', intuition: 'Keep each row under its id, so delete and select are direct lookups.', time: 'O(1) per operation', space: 'O(rows)' },
  ],
  examples: [
    { label: 'Insert and read back', input: '{"columns":2,"ops":[["insert",["ada","red"]],["select",1,2]]}' },
    { label: 'Delete then select', input: '{"columns":2,"ops":[["insert",["a","b"]],["insert",["c","d"]],["delete",1],["select",1,1],["select",2,1]]}' },
    { label: 'Ids keep counting', input: '{"columns":1,"ops":[["insert",["x"]],["delete",1],["insert",["y"]],["select",2,1]]}' },
    { label: 'Empty lookup', input: '{"columns":3,"ops":[["select",5,3]]}' },
    { label: 'Long run', input: '{"columns":3,"ops":[["insert",["p","q","r"]],["insert",["s","t","u"]],["insert",["v","w","x"]],["delete",2],["select",3,2],["select",2,3],["insert",["y","z","a"]],["delete",3],["select",4,1],["select",3,1],["select",1,3],["select",1,1]]}' },
  ],
}

export default function Problem2408Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <Problem2408Scene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Every operation changes or reads the table as it stands at that moment, so an earlier delete is visible to a later select.</p>
  </>} />
}
