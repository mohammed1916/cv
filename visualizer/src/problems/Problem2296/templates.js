// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps the text as two stacks, one left of the cursor and one right of it, and moves characters between them.

const SIMILAR = [
  { number: 844, title: 'Backspace String Compare', relation: 'similar_to', pattern: 'a stack models typing with backspace' },
  { number: 1472, title: 'Design Browser History', relation: 'similar_to', pattern: 'design with two stacks or a cursor position' },
];

const CODE = `class TextEditor {
  constructor() {
    this.left = ''
    this.right = ''
  }
  addText(text) {
    this.left += text
  }
  deleteText(k) {
    const removed = Math.min(k, this.left.length)
    this.left = this.left.slice(0, this.left.length - removed)
    return removed
  }
  cursorLeft(k) {
    const moved = Math.min(k, this.left.length)
    this.right = this.left.slice(this.left.length - moved) + this.right
    this.left = this.left.slice(0, this.left.length - moved)
    return this.left.slice(-10)
  }
  cursorRight(k) {
    const moved = Math.min(k, this.right.length)
    this.left += this.right.slice(0, moved)
    this.right = this.right.slice(moved)
    return this.left.slice(-10)
  }
}`;

export const template = {
  category: 'Design',
  pattern: 'Two stacks around a cursor',
  templateName: 'two-stacks-cursor',
  title: 'Design a text editor',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cursor move', text: 'Moving left or right transfers characters between the two stacks, clipped to what exists.' },
    { name: 'Delete', text: 'Delete removes up to k characters just left of the cursor.' },
    { name: 'Return value', text: 'Operations return the visible text ending at the cursor, at most the last ten characters.' },
  ],
  patterns: [
    { name: 'Text left and right', text: 'Everything before the cursor lives in one stack, everything after in another.' },
    { name: 'Clip moves', text: 'Each operation is capped by the available characters, so nothing goes negative.' },
    { name: 'Amortised cost', text: 'Characters move between stacks only when the cursor moves over them.' },
  ],
};
