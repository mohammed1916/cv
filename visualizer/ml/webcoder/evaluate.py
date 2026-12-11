#!/usr/bin/env python3
"""Before/after evaluation: generate with each model, check statically, render in a browser, report.

    python ml/webcoder/evaluate.py --models base=caikybaldo999/webcoder-100m-html-css-js tuned=ml/webcoder/runs/apple-mps/final
    python ml/webcoder/evaluate.py --models tuned=ml/webcoder/runs/apple-mps/final --out ml/webcoder/demo \
        --name BubbleSortDemo --spec "a bubble sort visualizer ..."

Writes <out>/<tag>/<case>/{raw.txt, index.jsx, gen.json, screenshot.png}, <out>/<tag>/{static.json, render.json}
and <out>/report.{json,md}. Two controls are rendered first: the hand-written skeleton must render and step,
and a component that throws must fail, so a broken harness cannot be mistaken for model failures.
"""
import argparse
import gc
import json
import statistics
import subprocess
from pathlib import Path

import generate as generator
from common import HERE, REPO, load_jsonl
from render import ViteServer, materialize, module_url, render_cases

THROWS = "export default function Throws() { throw new Error('deliberate render failure') }\n"


def pct(values):
    values = list(values)
    return round(100 * sum(1 for v in values if v) / len(values), 1) if values else None


def mean(values):
    values = [v for v in values if v is not None]
    return round(statistics.mean(values), 2) if values else None


def summarize_tag(tag_dir, names):
    gens = {n: json.loads((tag_dir / n / "gen.json").read_text(encoding="utf-8")) for n in names if (tag_dir / n / "gen.json").exists()}
    static = json.loads((tag_dir / "static.json").read_text(encoding="utf-8"))
    rendered = json.loads((tag_dir / "render.json").read_text(encoding="utf-8"))
    working = [static["cases"].get(n, {}).get("static_ok") and rendered.get(n, {}).get("renders") and rendered.get(n, {}).get("interactive")
               for n in names]
    return {
        "generation": {"cases": len(gens), "stopped_pct": pct(g["stopped"] for g in gens.values()),
                       "mean_new_tokens": mean(g["new_tokens"] for g in gens.values()),
                       "mean_seconds": mean(g["seconds"] for g in gens.values()),
                       "mean_tokens_per_second": mean(g["tokens_per_second"] for g in gens.values()),
                       "device": next(iter(gens.values()))["device"] if gens else None},
        "static": static["summary"],
        "render": {"renders_pct": pct(rendered.get(n, {}).get("renders") for n in names),
                   "interactive_pct": pct(rendered.get(n, {}).get("interactive") for n in names)},
        "working_visualizer_pct": pct(working),
    }


def report_markdown(report, out_dir):
    tags = list(report["tags"])
    rows = [
        ("Stopped by itself (not cut at the token limit)", lambda s: s["generation"]["stopped_pct"], "%"),
        ("Mean generated tokens", lambda s: s["generation"]["mean_new_tokens"], ""),
        ("Mean generation time (s)", lambda s: s["generation"]["mean_seconds"], ""),
        ("Mean tokens per second", lambda s: s["generation"]["mean_tokens_per_second"], ""),
        ("Parses as JSX", lambda s: s["static"]["parse_ok_pct"], "%"),
        ("Has a default export", lambda s: s["static"]["default_export_pct"], "%"),
        ("All imports resolve to real exports, no foreign dependencies", lambda s: s["static"]["static_ok_pct"], "%"),
        ("Imports at least one shared component", lambda s: s["static"]["uses_shared_pct"], "%"),
        ("Uses an expected shared view for the algorithm", lambda s: s["static"]["expected_component_pct"], "%"),
        ("Unresolved imports (total)", lambda s: s["static"]["unresolved_imports"], ""),
        ("Imported names the library does not export (total)", lambda s: s["static"]["missing_exports"], ""),
        ("Props unknown to the shared component", lambda s: s["static"]["unknown_prop_pct"], "%"),
        ("Algorithm keywords present", lambda s: s["static"]["keyword_coverage_pct"], "%"),
        ("Renders in Chrome without errors", lambda s: s["render"]["renders_pct"], "%"),
        ("Steps forward when Next is clicked", lambda s: s["render"]["interactive_pct"], "%"),
        ("Working visualizer (all checks, renders and steps)", lambda s: s["working_visualizer_pct"], "%"),
    ]
    fmt = lambda v, unit: "–" if v is None else f"{v}{unit}"
    lines = ["# WebCoder evaluation", "",
             f"Prompts: {report['cases']} held-out natural-language specifications; generation is greedy on "
             f"{report['tags'][tags[0]]['generation']['device']}.", "",
             f"Harness controls: skeleton renders and steps = {report['controls']['skeleton_ok']}, "
             f"throwing component fails = {report['controls']['throws_fails']}.", "",
             "| Metric | " + " | ".join(tags) + " |", "|---|" + "---|" * len(tags)]
    for label, getter, unit in rows:
        lines.append(f"| {label} | " + " | ".join(fmt(getter(report["tags"][t]), unit) for t in tags) + " |")
    lines += ["", "## Per prompt", "", "| Prompt | " + " | ".join(f"{t}: tokens / static / view / renders / steps" for t in tags) + " |",
              "|---|" + "---|" * len(tags)]
    for name, per_tag in report["per_case"].items():
        cells = []
        for t in tags:
            c = per_tag.get(t, {})
            mark = lambda v: "yes" if v else "no"
            cells.append(f"{c.get('new_tokens', '–')} / {mark(c.get('static_ok'))} / {mark(c.get('expected_used'))} / "
                         f"{mark(c.get('renders'))} / {mark(c.get('interactive'))}"
                         + (f" [shot]({c['screenshot']})" if c.get("screenshot") else ""))
        lines.append(f"| {name} | " + " | ".join(cells) + " |")
    lines += ["", "Screenshots and raw outputs are under each `<tag>/<prompt>/` folder. Functional correctness of the "
              "algorithm itself is not scored automatically: a visualizer that renders and steps can still compute wrong answers."]
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--models", nargs="+", required=True, help="tag=model pairs, e.g. base=<hf id> tuned=<run>/final")
    parser.add_argument("--prompts", default=str(HERE / "eval_prompts.jsonl"))
    parser.add_argument("--name")
    parser.add_argument("--spec")
    parser.add_argument("--out", default="ml/webcoder/eval")
    parser.add_argument("--device", default="auto")
    parser.add_argument("--max_new_tokens", type=int, default=1536)
    parser.add_argument("--skip_generate", action="store_true")
    parser.add_argument("--port", type=int, default=3099)
    args = parser.parse_args()

    out = Path(args.out) if Path(args.out).is_absolute() else REPO / args.out
    out.mkdir(parents=True, exist_ok=True)
    if args.name and args.spec:
        cases = [{"name": args.name, "spec": args.spec, "expected": [], "keywords": []}]
        prompts_path = out / "prompts.jsonl"
        prompts_path.write_text(json.dumps(cases[0]) + "\n", encoding="utf-8")
    else:
        prompts_path = Path(args.prompts)
        cases = load_jsonl(prompts_path)
    names = [c["name"] for c in cases]
    models = dict(m.split("=", 1) for m in args.models)

    if not args.skip_generate:
        for tag, model in models.items():
            print(f"== generating with {tag}", flush=True)
            generator.run(model, cases, out / tag, args.device, args.max_new_tokens)
            gc.collect()

    for tag in models:
        subprocess.run(["node", str(HERE / "check_generated.mjs"), str(out / tag), "--prompts", str(prompts_path)], check=True, cwd=REPO)

    controls = out / "_controls"
    for name, text in (("Skeleton", (HERE / "notes" / "workspace-skeleton.jsx").read_text(encoding="utf-8")), ("Throws", THROWS)):
        (controls / name).mkdir(parents=True, exist_ok=True)
        (controls / name / "index.jsx").write_text(text, encoding="utf-8")
    entries = [(f"_controls/{n}", module_url(materialize(controls / n)), controls / n / "screenshot.png") for n in ("Skeleton", "Throws")]
    for tag in models:
        for name in names:
            case_dir = out / tag / name
            if (case_dir / "index.jsx").exists():
                entries.append((f"{tag}/{name}", module_url(materialize(case_dir)), case_dir / "screenshot.png"))
    with ViteServer(args.port, log_path=str(out / "vite.log")):
        rendered = render_cases(entries, port=args.port)
    for tag in models:
        per = {key.split("/", 1)[1]: value for key, value in rendered.items() if key.startswith(f"{tag}/")}
        (out / tag / "render.json").write_text(json.dumps(per, indent=1), encoding="utf-8")

    report = {
        "cases": len(names), "models": models,
        "controls": {"skeleton_ok": bool(rendered["_controls/Skeleton"]["renders"] and rendered["_controls/Skeleton"]["interactive"]),
                     "throws_fails": not rendered["_controls/Throws"]["renders"]},
        "tags": {tag: summarize_tag(out / tag, names) for tag in models},
        "per_case": {},
    }
    for name in names:
        report["per_case"][name] = {}
        for tag in models:
            static = json.loads((out / tag / "static.json").read_text(encoding="utf-8"))["cases"].get(name, {})
            gen_file = out / tag / name / "gen.json"
            gen = json.loads(gen_file.read_text(encoding="utf-8")) if gen_file.exists() else {}
            shot = rendered.get(f"{tag}/{name}", {})
            report["per_case"][name][tag] = {
                "new_tokens": gen.get("new_tokens"), "seconds": gen.get("seconds"), "static_ok": static.get("static_ok"),
                "expected_used": static.get("expected_used"), "shared_components": static.get("shared_components"),
                "renders": shot.get("renders"), "interactive": shot.get("interactive"), "status": shot.get("status"),
                "screenshot": Path(shot["screenshot"]).relative_to(out.relative_to(REPO)).as_posix() if shot.get("screenshot") else None,
            }
    (out / "report.json").write_text(json.dumps(report, indent=1), encoding="utf-8")
    (out / "report.md").write_text(report_markdown(report, out), encoding="utf-8")
    print(report_markdown(report, out))


if __name__ == "__main__":
    main()
