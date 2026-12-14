// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template is a direct simulation: a position and a heading change one command at a time, with a set for blocked cells.
import { python } from './algorithm';

const SIMILAR = [
  { number: 657, title: 'Robot Return to Origin', relation: 'similar_to', pattern: 'the same heading and step update, checked only for the final position' },
  { number: 1041, title: 'Robot Bounded In Circle', relation: 'similar_to', pattern: 'the same turn-and-move loop, run several times to see whether the robot cycles' },
  { number: 2069, title: 'Walking Robot Simulation II', relation: 'variation_of', pattern: 'a robot on a fixed rectangle, moved by steps with a heading that wraps at the walls' },
];

export const template = {
  category: 'Simulation',
  pattern: 'Step through commands with a heading and a blocked set',
  templateName: 'robot-step-simulation',
  title: 'Simulate a robot on a grid',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different turn encoding', text: 'Change the direction table or the turn codes; the heading update stays one index change.' },
    { name: 'Track more than the maximum', text: 'Record the trail, the visit count or the first repeat, updated at the same point in each step.' },
    { name: 'Stop rule', text: 'Stop the command at a blocked cell, or stop the whole run; the loop structure is the same.' },
  ],
  patterns: [
    { name: 'Heading is an index', text: 'Four directions in a list, turned by adding one or subtracting one modulo four.' },
    { name: 'Obstacles as a set', text: 'A set of blocked cells gives a constant-time test before each unit move.' },
    { name: 'Check every step', text: 'The farthest point can be passed through, so the maximum is updated on each unit step, not only at command ends.' },
  ],
};
