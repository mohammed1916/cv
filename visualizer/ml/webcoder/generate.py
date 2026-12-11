#!/usr/bin/env python3
"""Generates visualizers with a model and writes them as files (never into src/).

    python ml/webcoder/generate.py --model ml/webcoder/runs/apple-mps/final --prompts ml/webcoder/eval_prompts.jsonl --out ml/webcoder/eval/tuned
    python ml/webcoder/generate.py --model ml/webcoder/runs/apple-mps/final --name BubbleSortDemo --spec "a bubble sort visualizer ..." --out ml/webcoder/demo

Each case gets <out>/<name>/raw.txt (the model output), index.jsx (+ any other files it wrote) and gen.json.
"""
import argparse
import json
from pathlib import Path

from common import REPO, ChatTokenizer, generate, load_jsonl, load_model, model_dir, pick_device, split_response, task_prompt


def run(model_name, cases, out_dir, device_name="auto", max_new_tokens=1536, sample=False, seed=0):
    device = pick_device(device_name)
    directory = model_dir(model_name)
    tok = ChatTokenizer(directory)
    model = load_model(directory, device)
    out_dir = Path(out_dir)
    if not out_dir.is_absolute():
        out_dir = REPO / out_dir
    results = []
    for case in cases:
        prompt = task_prompt(case["spec"], case["name"])
        result = generate(model, tok, prompt, device, max_new_tokens=max_new_tokens, sample=sample, seed=seed)
        case_dir = out_dir / case["name"]
        case_dir.mkdir(parents=True, exist_ok=True)
        (case_dir / "raw.txt").write_text(result["text"], encoding="utf-8")
        files = split_response(result["text"])
        for name, content in files.items():
            (case_dir / name).write_text(content, encoding="utf-8")
        meta = {"model": str(model_name), "device": str(device), "prompt": prompt, "files": sorted(files), **{k: v for k, v in result.items() if k != "text"}}
        (case_dir / "gen.json").write_text(json.dumps(meta, indent=1), encoding="utf-8")
        results.append({"name": case["name"], **meta})
        print(f"{case['name']}: {result['new_tokens']} tokens in {result['seconds']}s, stopped={result['stopped']}", flush=True)
    del model
    return results


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--model", required=True, help="a run's final/ directory or a Hugging Face model id")
    parser.add_argument("--prompts", help="JSONL with name and spec per line")
    parser.add_argument("--name", help="folder name for a single generation (PascalCase)")
    parser.add_argument("--spec", help="natural-language description for a single generation")
    parser.add_argument("--out", required=True)
    parser.add_argument("--device", default="auto")
    parser.add_argument("--max_new_tokens", type=int, default=1536)
    parser.add_argument("--sample", action="store_true", help="sample instead of greedy decoding")
    parser.add_argument("--seed", type=int, default=0)
    args = parser.parse_args()
    if args.prompts:
        cases = load_jsonl(args.prompts)
    elif args.name and args.spec:
        cases = [{"name": args.name, "spec": args.spec}]
    else:
        parser.error("give --prompts, or --name and --spec")
    run(args.model, cases, args.out, args.device, args.max_new_tokens, args.sample, args.seed)


if __name__ == "__main__":
    main()
