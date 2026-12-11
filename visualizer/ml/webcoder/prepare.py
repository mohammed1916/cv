#!/usr/bin/env python3
"""Turns ml/webcoder/data into token sequences, and reports dataset statistics.

    python ml/webcoder/prepare.py --config ml/webcoder/configs/rtx4060.json

writes data/stats.json and data/stats.md (token counts with the model's own tokenizer).
"""
import argparse
import json
import random
import statistics
from pathlib import Path

from common import REPO, ChatTokenizer, load_jsonl, model_dir


def clm_blocks(tok, corpus, seq_len, seed):
    """Every corpus file joined into one stream (shuffled per epoch) and cut into seq_len blocks."""
    docs = corpus[:]
    random.Random(seed).shuffle(docs)
    stream = []
    for doc in docs:
        stream += tok.document(doc["text"])
    blocks = [stream[i:i + seq_len] for i in range(0, len(stream), seq_len)]
    return [(block, block[:]) for block in blocks if len(block) >= 64]


def sft_examples(tok, rows, seq_len):
    kept, skipped = [], []
    for row in rows:
        ids, labels = tok.chat_example(row["prompt"], row["response"])
        if len(ids) <= seq_len:
            kept.append((ids, labels))
        else:
            skipped.append(row["id"])
    return kept, skipped


def train_examples(tok, data_dir, seq_len, seed):
    corpus = load_jsonl(Path(data_dir) / "corpus.jsonl")
    sft, _ = sft_examples(tok, load_jsonl(Path(data_dir) / "sft_train.jsonl"), seq_len)
    return clm_blocks(tok, corpus, seq_len, seed) + sft


def val_examples(tok, data_dir, seq_len):
    examples, _ = sft_examples(tok, load_jsonl(Path(data_dir) / "sft_val.jsonl"), seq_len)
    return examples


def _summary(values):
    if not values:
        return {"n": 0}
    ordered = sorted(values)
    return {"n": len(values), "total": sum(values), "p50": int(statistics.median(ordered)),
            "p90": ordered[min(len(ordered) - 1, int(len(ordered) * 0.9))], "max": ordered[-1]}


def dataset_stats(tok, data_dir, seq_len):
    data_dir = Path(data_dir)
    corpus = load_jsonl(data_dir / "corpus.jsonl")
    stats = {"seq_len": seq_len, "corpus": {}, "sft": {}}
    by_kind = {}
    for doc in corpus:
        by_kind.setdefault(doc["kind"], []).append(len(tok.encode(doc["text"])))
    stats["corpus"] = {kind: _summary(v) for kind, v in sorted(by_kind.items())}
    stats["corpus_total_tokens"] = sum(sum(v) for v in by_kind.values())
    for split in ("train", "val"):
        rows = load_jsonl(data_dir / f"sft_{split}.jsonl")
        kinds = {}
        for row in rows:
            ids, labels = tok.chat_example(row["prompt"], row["response"])
            entry = kinds.setdefault(row["kind"], {"lengths": [], "supervised": 0, "kept_tokens": 0, "too_long": 0})
            entry["lengths"].append(len(ids))
            if len(ids) > seq_len:
                entry["too_long"] += 1
            else:
                entry["kept_tokens"] += len(ids)
                entry["supervised"] += sum(1 for label in labels if label != -100)
        stats["sft"][split] = {kind: {**_summary(e["lengths"]), "too_long": e["too_long"], "kept_tokens": e["kept_tokens"],
                                      "supervised_tokens": e["supervised"]} for kind, e in sorted(kinds.items())}
    blocks = clm_blocks(tok, corpus, seq_len, 0)
    stats["clm_blocks_per_epoch"] = len(blocks)
    stats["train_tokens_per_epoch"] = sum(len(b[0]) for b in blocks) + sum(s["kept_tokens"] for s in stats["sft"]["train"].values())
    return stats


def stats_markdown(stats, manifest):
    lines = ["# WebCoder dataset statistics", "",
             f"Source: {manifest['source']} at git `{(manifest.get('git_head') or '?')[:12]}`"
             f"{' (src/components has uncommitted changes)' if manifest.get('git_dirty_components') else ''}.",
             f"Files: {manifest['counts']['included']} kept, {manifest['counts']['excluded']} excluded, "
             f"{manifest['counts']['outside']} imports outside the library not followed. Nothing under src/problems is read.",
             "", "## Corpus (causal language modelling)", "", "| Kind | Files | Tokens | p50 | p90 | Max |", "|---|---|---|---|---|---|"]
    for kind, s in stats["corpus"].items():
        lines.append(f"| {kind} | {s['n']} | {s['total']:,} | {s['p50']:,} | {s['p90']:,} | {s['max']:,} |")
    lines += ["", f"Total corpus tokens: {stats['corpus_total_tokens']:,}; {stats['clm_blocks_per_epoch']} blocks of "
              f"{stats['seq_len']} tokens per epoch.", ""]
    for split in ("train", "val"):
        lines += [f"## Instruction pairs: {split}", "", "| Kind | Pairs | p50 | p90 | Max | Over context (dropped) | Supervised tokens |",
                  "|---|---|---|---|---|---|---|"]
        for kind, s in stats["sft"][split].items():
            lines.append(f"| {kind} | {s['n']} | {s['p50']:,} | {s['p90']:,} | {s['max']:,} | {s['too_long']} | {s['supervised_tokens']:,} |")
        lines.append("")
    lines += [f"Training tokens per epoch (corpus blocks + pairs that fit the context): {stats['train_tokens_per_epoch']:,}.", "",
              "## Excluded files", ""]
    lines += [f"- `{e['path']}`: {e['reason']}" for e in manifest["excluded"]]
    return "\n".join(lines) + "\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--config", required=True)
    args = parser.parse_args()
    cfg = json.loads(Path(args.config).read_text(encoding="utf-8"))
    data_dir = REPO / cfg["data_dir"]
    tok = ChatTokenizer(model_dir(cfg["base_model"]))
    stats = dataset_stats(tok, data_dir, cfg["seq_len"])
    manifest = json.loads((data_dir / "manifest.json").read_text(encoding="utf-8"))
    (data_dir / "stats.json").write_text(json.dumps(stats, indent=1), encoding="utf-8")
    (data_dir / "stats.md").write_text(stats_markdown(stats, manifest), encoding="utf-8")
    print(stats_markdown(stats, manifest))


if __name__ == "__main__":
    main()
