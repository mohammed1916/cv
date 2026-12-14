# Problem page checklist (for any AI or person adding or changing a problem)

Goal: a change costs the fewest tokens and touches the fewest files. Read this, then the problem's own files, then change only what is listed.

## Rules

1. **Build pages with the factory.** `src/components/shared/createProblemPage.jsx`. Do not write `StepModeWorkspace` or `GuidedProblemWorkspace` wiring by hand in `index.jsx`.
2. **Data, not wiring.** A problem's `index.jsx` holds only its `definition`, its visuals, and its `createProblemPage(...)` call. Shared behaviour lives in the shared components.
3. **Alternatives are data.** Each alternative is an entry in `alternatives` with a name, an intuition, its time and space, and its code. Never a new page.
4. **Languages are data.** Each solution goes under `solutions` by id: `python`, `javascript`, `java`, `c`, `cpp` (see `src/components/shared/solutionLanguages.js`). Python is required. A missing language is absent, not a copy of another language.
5. **Reuse before writing.** Look in `src/components/shared/` and `src/components/component_v2/` for a visual that fits before adding one. New visuals go into `component_v2` with a catalogue entry, not inline in a problem file.
6. **No new CSS unless no shared class fits.**
7. **Narration names the state and the code that caused it.** Every step gives its reason, the relevant line, and the effect.

## Before you finish a problem

- [ ] `index.jsx` uses `createProblemPage` and the workspace it returns.
- [ ] `definition.number` is set.
- [ ] `templates.js` exports `template`.
- [ ] Each alternative has its own intuition and its own cost.
- [ ] Each solution you add passes the same examples as the Python one.
- [ ] No build or test run was skipped without saying so in the reply.

## Do not

- Copy a page to make a variant. Add an entry to its data instead.
- Show finished code before the learner has built it (Alternatives shows the idea; Implement builds the code).
- Add a stage. Improve the content of an existing one.
