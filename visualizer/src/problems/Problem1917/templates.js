// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Self join with same-day song counts.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Self join with same-day song counts',
  templateName: 'leetcodify-friends-recommendations',
  title: 'Leetcodify Friends Recommendations',
  similarProblems: [
    { number: 1919, title: 'Leetcodify Similar Friends', relation: 'similar_to', pattern: 'same-day shared songs, with a friend check' },
    { number: 1264, title: 'Page Recommendations', relation: 'similar_to', pattern: 'recommend through friends and keep what they have not seen' },
  ],
  code: python,
  commonChanges: [
    { name: 'Threshold', text: 'Change the number of shared songs.' },
    { name: 'Exclude friends', text: 'The recommendation leaves out pairs that are already friends.' },
    { name: 'Both directions', text: 'Add the reverse pair if the result is directional.' },
  ],
  patterns: [
    { name: 'Shared songs per pair and day', text: 'Self-join the listens on day and song.' },
    { name: 'Distinct songs', text: 'A song listened to twice still counts once.' },
    { name: 'Exclude friends', text: 'Remove pairs that already appear in the friendship table.' },
  ],
};
