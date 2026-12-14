// Template for the guided pipeline's Similar, Template and Patterns stages.
// The template starts from the main table, left-joins the events, counts the matching ones, and averages per key.
import { python } from './algorithm';

const SIMILAR = [
  { number: 1141, title: 'User Activity for the Past 30 Days I', relation: 'similar_to', pattern: 'a grouped count per user, filtered by a date window' },
  { number: 597, title: 'Friend Requests I: Overall Acceptance Rate', relation: 'variation_of', pattern: 'a rate built from two counts over distinct pairs' },
];

export const template = {
  category: 'SQL Aggregation',
  pattern: 'Left join from the base table, rate per key',
  templateName: 'left-join-rate',
  title: 'Rate per user with zero for none',
  similarProblems: SIMILAR,
  code: python,
  commonChanges: [
    { name: 'Different event', text: 'Count another action type in the conditional sum; the join and the average stay.' },
    { name: 'Rounding', text: 'Round the rate to a fixed number of decimals in the final select.' },
    { name: 'Return value', text: 'Return the count of confirmed and total requests as well as the rate.' },
  ],
  patterns: [
    { name: 'Base table decides the rows', text: 'Starting from the signups keeps every user, so a missing event becomes a zero rate, not a missing row.' },
    { name: 'Conditional count', text: 'The confirmed count adds one only for the confirmed action, so the total and the confirmed count come from one pass.' },
    { name: 'Guard the division', text: 'A user with no requests divides by zero, so the rate is defined as zero for that case.' },
  ],
};
