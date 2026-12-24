import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Infect the start node at minute 0.' },
    { id: 'spread', label: 'Spread', description: 'Infect every uninfected neighbor one minute later.' },
    { id: 'done', label: 'Complete', description: 'Report the last minute that infected a node.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with root (level order) and start value (JSON)',
  url: 'https://leetcode.com/problems/amount-of-time-for-binary-tree-to-be-infected/',
  complexity: 'O(n) time and O(n) space for n nodes. The visualization caps the tree at 15 entries.',
  question: "Starting from one node in a binary tree, find how many minutes it takes for the infection to reach every node.",
  approaches: [
    { name: "Tree to graph BFS", intuition: "Turn the tree into an undirected graph and run a BFS from the starting node, reading the largest distance.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Nine nodes, start 3', input: '{"root":[5,3,8,1,null,6,9,null,2],"start":3}' },
    { label: 'Chain', input: '{"root":[1,2,null,3,null,4,null,5],"start":3}' },
    { label: 'Single node', input: '{"root":[1],"start":1}' },
    { label: 'Start at the root', input: '{"root":[1,2,3],"start":1}' },
    { label: 'Full tree of 15 nodes', input: '{"root":[100,90,80,70,60,50,40,30,20,10,95,85,75,65,55],"start":55}' },
    { label: 'Long run: 15-slot tree', input: '{"root":[50,30,70,20,40,null,80,null,null,35,45,null,null,null,null],"start":45}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    const tags = {}
    for (const [id, minute] of Object.entries(step.infected)) {
      roles[id] = 'visited'
      tags[id] = `t${minute}`
    }
    for (const id of step.newly) roles[id] = 'active'
    return <>
      <BinaryTreeLane title="Tree (infection minute)" root={run.root} roles={roles} tags={tags} />
      <output aria-label="Minute">{`Minute ${step.minute ?? 0}: ${Object.keys(step.infected).length} infected`}</output>
    </>
  };

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function InfectBinaryTree() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Infection moves along parent and child links, so the tree is treated as an undirected graph.</p>
    <p>Breadth-first search from the start visits nodes in order of their distance, which is the minute they are infected.</p>
  </>} />
}
