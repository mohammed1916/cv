// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a lazy stack: the top item is expanded only when the next integer is needed, so the iterator never builds the whole flattened list.

const SIMILAR = [
  { number: 394, title: "Decode String", relation: 'similar_to', pattern: "a stack holds the state of each open nesting level" },
  { number: 173, title: "Binary Search Tree Iterator", relation: 'similar_to', pattern: "an iterator that keeps pending nodes on a stack" },
  { number: 339, title: "Nested List Weight Sum", relation: 'variation_of', pattern: "walk the nesting with a depth value for each item" },
];

const CODE = `class NestedIterator:
    def __init__(self, nestedList):
        self.stack = list(reversed(nestedList))

    def hasNext(self) -> bool:
        while self.stack and not self.stack[-1].isInteger():
            self.stack.extend(reversed(self.stack.pop().getList()))
        return bool(self.stack)

    def next(self) -> int:
        self.hasNext()
        return self.stack.pop().getInteger()
`;

export const template = {
  category: "Stack",
  pattern: "Lazy expansion of nested items on a stack",
  templateName: "lazy-stack-flatten",
  title: "Flatten nested list iterator",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Eager flattening", text: "Expand every list in the constructor into a plain list and walk it with an index." },
    { name: "Depth limit", text: "Stop expanding when a depth value reaches the limit and keep the list as one item." },
    { name: "Skip empty lists", text: "Expand a list only when it has items, so the top of the stack is always an integer." },
  ],
  patterns: [
    { name: "Expand on demand", text: "hasNext exposes the next integer by expanding only the lists on top of the stack." },
    { name: "Reverse once", text: "Pushing items in reverse order makes the stack pop them in left-to-right order." },
  ],
};
