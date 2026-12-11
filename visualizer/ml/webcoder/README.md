# WebCoder-100M fine-tuned on the shared visualizer library

This folder fine-tunes [WebCoder-100M](https://huggingface.co/caikybaldo999/webcoder-100m-html-css-js) so that it
writes visualizers that use Visualizer Pro's shared components (`src/components/shared`).

**Training rule:** the model is trained only on the shared library. Nothing under `src/problems` is read for
training, so every visualizer it writes for a problem is zero-shot. The evaluation renders a few real problem
visualizers only to check that the browser harness works; they are never used as training data.

Data, checkpoints, generated code and screenshots stay local (`data/`, `runs/`, `eval/` and `demo/` are
git-ignored). The base model states no license, so do not publish the checkpoint until that is settled.

## Files

| File | Purpose |
|---|---|
| `build_dataset.mjs` | Collects the library, applies the exclusion rules and writes `data/` (corpus, instruction pairs, API index, manifest). |
| `lib/api.mjs` | Static analysis of the library with Babel: exports, props, `definition` fields read, real JSX usages, shims. |
| `api_notes.json`, `notes/workspace-skeleton.jsx` | Two hand-written notes: the workspace contract, and a minimal working skeleton (also used as a render control). Leave them out with `--no-notes`. |
| `prepare.py` | Tokenizes the data with the model's own tokenizer and writes `data/stats.{json,md}`. |
| `train.py`, `configs/*.json` | Full fine-tuning (seeded; logs, data hashes and losses go to `runs/<name>/run.json`). |
| `generate.py` | Generates visualizers from prompts into a folder you choose, never into `src/`. |
| `check_generated.mjs` | Static checks of generated code against the real library. |
| `harness/`, `render.py` | Mounts a generated module inside the app's providers and styles through Vite, then drives it with Playwright. |
| `evaluate.py` | Before/after comparison: generation, static checks, browser render, report. |
| `eval_prompts.jsonl` | 16 held-out specifications written for this evaluation (not catalogue text). |

## Training data

`build_dataset.mjs` starts from every file in `src/components/shared` and follows relative imports into
`src/components/**` and `src/hooks/**`. That brings in the real implementations behind the shared shims (for example
`shared/IndexedSequence.jsx` re-exports `component_v2/adopted/IndexedSequence.jsx`). It does not follow imports into
app code (`access/`, `analytics/`, `context/`, `playground/`) or into `src/problems`. A file is excluded when it:

- imports code from `src/problems` (seven tests do),
- holds per-problem data keyed by problem number (`catalogEdgeCases.js`, `catalogStoryOverrides.js`, the adapter registries), or
- is a story built for particular catalogue problems (Pascal, next pointers, tree reconstruction, sorted tree).

`data/manifest.json` lists every kept and excluded file with its reason and a content hash. `--exclude A,B` drops more
modules by base name. These kept modules are each used by exactly one problem today; they are views (no solving
logic), but you may prefer to drop them: `CartesianExpansion, HistogramBars, InducedGraph, PrefixChain, SearchWindow,
SingleCpuScheduleView, StaircaseScene, StateTransitionDiagram, SubsequencePath, TaskSchedulingView, TreeOutline,
TreeWalkView, storyKit, hashmapModel`.

The model learns from two views of the same library:

1. **Corpus:** every kept file with a `// File: src/...` header, packed into 2,048-token blocks.
2. **Instruction pairs** (loss on the answer only), in the model's chat format:
   - `api_card`: "How do I use HeapView…?" / "Which shared component should I use for: <purpose>?" → import line, props
     with defaults, `definition` fields read, and a real usage from the library.
   - `implement_file`: "Write src/components/shared/X.jsx — <purpose>." → the file.
   - `jsx_usage`: "Render X with props a, b" → a real JSX usage taken from another library file.
   - `doc`: paragraphs of `ALGORITHM_WORKSPACES.md` that describe components (problem-specific paragraphs are dropped).
   - `note`: the two hand-written notes.

Pairs are split into train and validation by module, so a module's cards and file never straddle the split. Current
numbers are in `data/stats.md` after `prepare.py`.

## Model facts that shaped the setup

- Llama architecture, 99.9M parameters, 11 layers, vocabulary 28,672, context 2,048. It was pretrained on 1,024-token
  sequences only, so training here uses 2,048-token sequences to teach the longer positions.
- The shipped `tokenizer.json` truncates every encoding at 1,024 tokens. The scripts use the `tokenizers` library
  directly with truncation off; `AutoTokenizer` with defaults would silently cut long files.
- Prompt format (model card): `<|system|>\n…<|end|>\n<|user|>\n…<|end|>\n<|assistant|>\n`. Answers end with
  `<|end|><|eos|>`, and generation stops at either.
- Full fine-tuning fits easily (about 1.6 GB for weights, gradients and AdamW state); LoRA is not needed at this size.

## Running it

From the repository root, with Node and Python 3.10+ (transformers 5 needs 3.10; on macOS a bare `python3` may be
the system 3.9, so name the interpreter). On an exFAT drive, create the environment on an internal disk instead.

```sh
python3.10 -m venv .venv-webcoder
.venv-webcoder/bin/pip install -r ml/webcoder/requirements.txt   # Windows: .venv-webcoder\Scripts\pip
# NVIDIA GPU: install a CUDA build of torch first, e.g. pip install torch --index-url https://download.pytorch.org/whl/cu124
node ml/webcoder/build_dataset.mjs
.venv-webcoder/bin/python ml/webcoder/prepare.py --config ml/webcoder/configs/rtx4060.json
.venv-webcoder/bin/python ml/webcoder/train.py --config ml/webcoder/configs/rtx4060.json
.venv-webcoder/bin/python ml/webcoder/evaluate.py \
  --models base=caikybaldo999/webcoder-100m-html-css-js tuned=ml/webcoder/runs/rtx4060/final
```

`configs/rtx4060.json` uses bf16 autocast, micro-batch 4 × accumulation 4, gradient checkpointing, 5 epochs at a
peak learning rate of 8e-5 with cosine decay. `configs/apple-mps.json` is the same schedule (micro-batch 2 ×
accumulation 8) for Apple GPUs. On Apple GPUs, keep gradient checkpointing on: without it a 16 GB M1 slowed from about
620 to 144 tokens/s. Add `--max_updates 2` to `train.py` for a quick smoke test.

`evaluate.py` starts its own Vite server on port 3099 with `node node_modules/vite/bin/vite.js`, not
`npm run dev` (whose `predev` step regenerates files in `src/`). It uses installed Google Chrome, or Playwright's
Chromium after `playwright install chromium`.

To generate one visualizer from your own description and render it:

```sh
.venv-webcoder/bin/python ml/webcoder/evaluate.py --models tuned=ml/webcoder/runs/rtx4060/final \
  --out ml/webcoder/demo --name BubbleSortDemo --spec "a bubble sort visualizer that ..."
```

The output goes to `ml/webcoder/demo/tuned/BubbleSortDemo/` (code, raw output, screenshot, checks). Nothing is copied
into `src/problems`; move a result there by hand after review.

## What the evaluation measures

For each prompt and model: whether generation stopped by itself, tokens and time; whether the code parses, has a
default export, imports only names the library really exports, adds no dependencies outside `package.json`, passes
props the shared components accept, and uses a shared view suited to the algorithm; whether it renders in Chrome
inside the app's providers without errors; and whether clicking Next changes what is shown. Two controls run first:
the skeleton must render and step, and a component that throws must fail.

It does not score whether the algorithm computes correct answers. A visualizer that renders and steps can still be wrong.

## Results (first run, Apple M1 16 GB, 2026-12-09)

Training: 5 epochs, 310 updates, about 4.5 h (most of it stalled on swap; close browsers before training on a 16 GB Mac).
Validation loss on held-out modules: 3.85 → 2.38 → 2.09 → 1.95 → 1.90 → 1.88.

Evaluation on the 16 held-out prompts (greedy, mps). Both harness controls behaved correctly.

| Metric | base | tuned |
|---|---|---|
| Parses as JSX | 43.8% | 68.8% |
| All imports resolve, no foreign dependencies | 6.3% | 0% |
| Imports a shared component | 0% | 0% |
| Renders in Chrome | 0% | 0% |
| Working visualizer | 0% | 0% |

**Outcome: the fine-tuned model does not produce working visualizers.** The base model writes unrelated
web code (for example Angular imports). The tuned model learned the library's file style, but almost every
answer is a one-line "compatibility entry" re-export to an invented path
(`export { default } from '../component_v2/adopted/…'`), often repeated until the token limit. Why:

- The corpus has 44 such re-export shims, and they are the shortest, most uniform files the model saw.
- Only 63 `jsx_usage` pairs and 5 notes show a complete workspace definition; 290 `implement_file` pairs
  reproduce library internals, which is not the task the evaluation asks for.
- Loss 1.88 at 100M parameters is far from the precision a runnable 150-line definition needs.

Next steps, in order of expected value: drop re-export-only files from `implement_file`; generate many
synthetic `defineWorkspaceAlgorithm` examples (spec → full working definition, verified in the harness)
for generic algorithms rather than repository problems; then consider a larger base model.

The evaluator bug found during this run (re-export sources were not resolved, so invented paths counted
as valid) is fixed in `check_generated.mjs`; the numbers above use the fixed checker.
