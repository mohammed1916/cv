// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python as SOLUTION } from './algorithm';

export const template = {
  category: 'Database',
  pattern: "Nearest later bus lookup",
  templateName: 'approach-nearest-later-bus-lookup',
  title: 'The Number of Passengers in Each Bus I',
  similarProblems: [
    { number: 2153, title: "The Number of Passengers in Each Bus II", relation: "variation_of", pattern: "buses now have capacity and leftovers carry forward" },
    { number: 1280, title: "Students and Examinations", relation: "similar_to", pattern: "keep rows with a zero count by joining from the full list first" },
  ],
  code: SOLUTION,
  commonChanges: [
    { name: "Strict versus inclusive", text: "Switch the arrival comparison between less-than and less-or-equal to change whether a passenger arriving exactly at bus time boards." },
    { name: "Keep empty buses", text: "Start from the bus table with a left join so a bus nobody boards still shows a zero." },
  ],
  patterns: [
    { name: "First bus at or after", text: "Each passenger is assigned the earliest bus whose time is not before their arrival, so compare against the sorted bus times." },
    { name: "Count per bus", text: "Group by bus, count assigned passengers, and keep empty buses with a zero count." },
  ],
};
