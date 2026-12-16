// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
import { python } from './algorithm';

const SIMILAR = [
  { number: 322, title: "Coin Change", relation: 'similar_to', pattern: "make an amount from denominations" },
  { number: 1561, title: "Maximum Number of Coins You Can Get", relation: 'similar_to', pattern: "greedy over sorted values" },
  { number: 2043, title: "Simple Bank System", relation: 'similar_to', pattern: "validate transactions before applying" },
];

export const template = {
  category: "Design",
  pattern: "Greedy by denomination",
  templateName: "design-an-atm-machine",
  title: "Design an ATM Machine",
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: "Rollback", text: "Compute the withdrawal on a copy so a failed attempt changes nothing." },
    { name: "Other notes", text: "Change the denomination list to change the greedy walk." },
  ],
  patterns: [
    { name: "Largest first", text: "Take as many of the largest note as fit." },
    { name: "All or nothing", text: "Apply only if the remaining amount reaches zero." },
  ],
};
