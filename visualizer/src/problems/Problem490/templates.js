// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

export const template = {
  category: "BFS on grids",
  pattern: "Roll until blocked",
  templateName: "roll-until-blocked",
  title: "The Maze",
  similarProblems: [
    { number: 505, title: "The Maze II", relation: 'similar_to', pattern: "roll until blocked" },
    { number: 499, title: "The Maze III", relation: 'similar_to', pattern: "roll until blocked" },
    { number: 200, title: "Number of Islands", relation: 'similar_to', pattern: "roll until blocked" },
  ],
  code: python,
  commonChanges: [
    { name: "Distance", text: "Add a distance counter and use Dijkstra to get the shortest roll." },
    { name: "Stop condition", text: "The ball must stop at the destination, not just pass it." },
  ],
  patterns: [
    { name: "Roll loop", text: "Keep stepping in one direction until the next cell is a wall." },
    { name: "Visited stop points", text: "Mark each stop cell once to avoid repeated rolls." },
  ],
};
