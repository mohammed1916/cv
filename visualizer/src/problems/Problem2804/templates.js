// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Call a function once per element with its value and index, and return nothing.

const SIMILAR = [
  { number: 2634, title: "Filter Elements from Array", relation: "similar_to", pattern: "a callback over each element" },
  { number: 2635, title: "Apply Transform Over Each Element in Array", relation: "similar_to", pattern: "map with an index" },
  { number: 2803, title: "Factorial Generator", relation: "general_pattern", pattern: "a function applied in order" },
];

const CODE = `Array.prototype.myForEach = function (callback) {
  for (let i = 0; i < this.length; i++) {
    callback(this[i], i, this)
  }
}
`;

export const template = {
  category: "JavaScript",
  pattern: "Callback over each element with index",
  templateName: "foreach-callback-index",
  title: "Array prototype forEach",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Context", text: "Pass a context value when the callback needs one." },
    { name: "Holes", text: "Skip missing entries when sparse arrays must be handled." },
    { name: "Return value", text: "Return a value only when the statement asks for it." },
  ],
  patterns: [
    { name: "Callback per item", text: "The callback runs once for each element in order." },
    { name: "Value and index", text: "The callback receives the value and its position." },
    { name: "No result", text: "The method returns nothing." },
  ],
};
