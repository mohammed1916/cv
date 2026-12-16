// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 1108, title: "Defanging an IP Address", relation: "general_pattern", pattern: "replace characters with a fixed rule" },
  { number: 1822, title: "Sign of the Product of an Array", relation: "general_pattern", pattern: "apply one rule to each element" },
];

const CODE = "def convert_temperature(celsius):\n    kelvin = celsius + 273.15\n    fahrenheit = celsius * 1.8 + 32\n    return [kelvin, fahrenheit]\n";

export const template = {
  category: "Math",
  pattern: "Unit conversion formula",
  templateName: "unit-formula-convert",
  title: "Convert the Temperature",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Two units", text: "Each unit gets its own formula from the same input." },
    { name: "Offset", text: "Kelvin adds a fixed offset; Fahrenheit scales and offsets." },
    { name: "Rounding", text: "Results keep the decimal places the statement asks for." },
  ],
  patterns: [
    { name: "Direct formula", text: "Plug the input into the formula." },
    { name: "No loop", text: "A single pass produces both outputs." },
    { name: "Floating point", text: "Floats are fine when the tolerance is given." },
  ],
};
