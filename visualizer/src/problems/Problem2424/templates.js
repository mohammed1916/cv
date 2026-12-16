// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps a set of uploaded numbers and a prefix pointer that advances while the next number is present.

const SIMILAR = [
  { number: 1472, title: 'Design Browser History', relation: 'similar_to', pattern: 'design class with state updated by each call' },
  { number: 705, title: 'Design HashSet', relation: 'similar_to', pattern: 'a set structure behind a small class' },
];

const CODE = `class LUPrefix {
  constructor(n) {
    this.uploaded = Array(n + 2).fill(false)
    this.prefix = 0
  }
  upload(video) {
    this.uploaded[video] = true
    while (this.uploaded[this.prefix + 1]) this.prefix++
  }
  longest() {
    return this.prefix
  }
}`;

export const template = {
  category: 'Design',
  pattern: 'Advance a prefix pointer on upload',
  templateName: 'prefix-pointer-upload',
  title: 'Longest uploaded prefix',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Repeated upload', text: 'Uploading the same video twice changes nothing, because the flag is already set.' },
    { name: 'Gaps', text: 'The prefix stops at the first missing video, even when later videos are uploaded.' },
    { name: 'Query time', text: 'longest() returns the stored pointer without scanning.' },
  ],
  patterns: [
    { name: 'Monotone pointer', text: 'The prefix never shrinks, so the pointer only moves forward.' },
    { name: 'Advance on upload', text: 'Each upload may extend the prefix through already-uploaded videos.' },
    { name: 'Amortised work', text: 'The pointer moves at most n times in total.' },
  ],
};
