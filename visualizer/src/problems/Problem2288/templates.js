// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
const CODE = `def apply_discount(sentence, discount):
    out = []
    for w in sentence.split(' '):
        if w.startswith('$') and w[1:].isdigit():
            cents = int(w[1:]) * (100 - discount)
            out.append('$%d.%02d' % (cents // 100, cents % 100))
        else:
            out.append(w)
    return ' '.join(out)
`;

export const template = {
  category: "Strings",
  pattern: "Split, rewrite matching tokens, join",
  templateName: "token-rewrite",
  title: "Rewrite the tokens that match a rule",
  similarProblems: [
    { number: 2047, title: "Number of Valid Words in a Sentence", relation: "similar_to", pattern: "validate each token by character rules" },
    { number: 1816, title: "Truncate Sentence", relation: "similar_to", pattern: "split a sentence into words and rebuild it" },
  ],
  code: CODE,
  commonChanges: [
    { name: "Rounding", text: "The two-decimal format is fixed, so format with exactly two digits and no scientific notation." },
    { name: "Token rule", text: "Change the match test to allow a decimal point or a different sign if the rule changes." },
  ],
  patterns: [
    { name: "Split on spaces", text: "Process each token on its own, then join with single spaces." },
    { name: "Strict digits", text: "A token qualifies only if the character after the dollar sign is a digit and all remaining characters are digits." },
  ],
};
