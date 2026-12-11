#!/usr/bin/env python3
"""Full fine-tuning of WebCoder-100M on the shared visualizer library (see README.md).

    python ml/webcoder/train.py --config ml/webcoder/configs/rtx4060.json
    python ml/webcoder/train.py --config ml/webcoder/configs/apple-mps.json --max_updates 3   # smoke test

Each epoch trains on the library files as causal-LM blocks plus the instruction pairs (loss on responses
only), then reports validation loss on pairs from held-out modules. The final model is saved to
<out_dir>/final with the base tokenizer, and run.json records the configuration, data hashes and losses.
"""
import argparse
import contextlib
import hashlib
import json
import math
import platform
import random
import shutil
import subprocess
import time
from pathlib import Path

import torch

import prepare
from common import REPO, ChatTokenizer, load_model, model_dir, pick_device, synchronize


def length_grouped_batches(examples, micro_batch, rng):
    """Shuffled batches of similar-length examples, so little compute goes on padding."""
    order = list(range(len(examples)))
    rng.shuffle(order)
    batches = []
    for start in range(0, len(order), micro_batch * 32):
        chunk = sorted(order[start:start + micro_batch * 32], key=lambda i: len(examples[i][0]))
        batches += [chunk[k:k + micro_batch] for k in range(0, len(chunk), micro_batch)]
    rng.shuffle(batches)
    return batches


def collate(examples, indices, pad_id, device):
    width = max(len(examples[i][0]) for i in indices)
    ids = torch.full((len(indices), width), pad_id, dtype=torch.long)
    labels = torch.full((len(indices), width), -100, dtype=torch.long)
    mask = torch.zeros((len(indices), width), dtype=torch.long)
    for row, i in enumerate(indices):
        seq, lab = examples[i]
        ids[row, :len(seq)] = torch.tensor(seq)
        labels[row, :len(lab)] = torch.tensor(lab)
        mask[row, :len(seq)] = 1
    return ids.to(device), mask.to(device), labels.to(device)


def supervised(labels):
    return int((labels[:, 1:] != -100).sum())


def autocast_context(device, mode):
    if mode == "bf16" and device.type in ("cuda", "mps"):
        return lambda: torch.autocast(device.type, dtype=torch.bfloat16)
    if mode == "fp16" and device.type == "cuda":
        return lambda: torch.autocast("cuda", dtype=torch.float16)
    return contextlib.nullcontext


@torch.no_grad()
def validation_loss(model, examples, micro_batch, pad_id, device, autocast):
    model.eval()
    total, tokens = 0.0, 0
    for start in range(0, len(examples), micro_batch):
        ids, mask, labels = collate(examples, list(range(start, min(start + micro_batch, len(examples)))), pad_id, device)
        with autocast():
            loss = model(input_ids=ids, attention_mask=mask, labels=labels).loss
        count = supervised(labels)
        total += float(loss) * count
        tokens += count
    model.train()
    return total / max(tokens, 1)


def sha256(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()[:16]


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--config", required=True)
    parser.add_argument("--max_updates", type=int, help="stop after this many optimizer updates (smoke tests)")
    parser.add_argument("--epochs", type=int)
    parser.add_argument("--out_dir")
    args = parser.parse_args()
    cfg = json.loads(Path(args.config).read_text(encoding="utf-8"))
    if args.epochs:
        cfg["epochs"] = args.epochs
    if args.out_dir:
        cfg["out_dir"] = args.out_dir

    random.seed(cfg["seed"])
    torch.manual_seed(cfg["seed"])
    device = pick_device(cfg.get("device", "auto"))
    base = model_dir(cfg["base_model"])
    tok = ChatTokenizer(base)
    data_dir = REPO / cfg["data_dir"]
    run_dir = REPO / cfg["out_dir"]
    run_dir.mkdir(parents=True, exist_ok=True)
    seq_len, micro, accum = cfg["seq_len"], cfg["micro_batch_size"], cfg["grad_accum_steps"]

    model = load_model(base, device)
    if cfg.get("gradient_checkpointing"):
        model.gradient_checkpointing_enable()
        model.config.use_cache = False
    model.train()
    autocast = autocast_context(device, cfg.get("autocast", "none"))
    scaler = torch.amp.GradScaler("cuda") if cfg.get("autocast") == "fp16" and device.type == "cuda" else None

    decay = [p for p in model.parameters() if p.ndim >= 2]
    no_decay = [p for p in model.parameters() if p.ndim < 2]
    optimizer = torch.optim.AdamW([{"params": decay, "weight_decay": cfg["weight_decay"]},
                                   {"params": no_decay, "weight_decay": 0.0}],
                                  lr=cfg["lr"], betas=(0.9, 0.95), eps=1e-8)

    val = prepare.val_examples(tok, data_dir, seq_len)
    first_epoch = prepare.train_examples(tok, data_dir, seq_len, cfg["seed"])
    updates_per_epoch = math.ceil(math.ceil(len(first_epoch) / micro) / accum)
    total_updates = updates_per_epoch * cfg["epochs"]
    if args.max_updates:
        total_updates = min(total_updates, args.max_updates)
    warmup = max(1, int(total_updates * cfg["warmup_ratio"]))

    def lr_at(update):
        if update < warmup:
            return cfg["lr"] * (update + 1) / warmup
        progress = (update - warmup) / max(1, total_updates - warmup)
        floor = cfg["lr"] * cfg["min_lr_ratio"]
        return floor + (cfg["lr"] - floor) * 0.5 * (1 + math.cos(math.pi * progress))

    log_path = run_dir / "log.jsonl"
    log_path.write_text("", encoding="utf-8")

    def log(entry):
        print(json.dumps(entry), flush=True)
        with log_path.open("a", encoding="utf-8") as handle:
            handle.write(json.dumps(entry) + "\n")

    log({"event": "start", "device": str(device), "examples_per_epoch": len(first_epoch), "val_examples": len(val),
         "updates_per_epoch": updates_per_epoch, "total_updates": total_updates})
    initial_val = validation_loss(model, val, micro, tok.pad, device, autocast)
    log({"event": "val", "epoch": 0, "val_loss": round(initial_val, 4)})

    update, tokens_seen, history = 0, 0, []
    started = time.perf_counter()
    window_loss, window_tokens = 0.0, 0
    for epoch in range(cfg["epochs"]):
        if update >= total_updates:
            break
        examples = first_epoch if epoch == 0 else prepare.train_examples(tok, data_dir, seq_len, cfg["seed"] + epoch)
        batches = length_grouped_batches(examples, micro, random.Random(cfg["seed"] * 1000 + epoch))
        optimizer.zero_grad(set_to_none=True)
        for index, batch in enumerate(batches):
            ids, mask, labels = collate(examples, batch, tok.pad, device)
            with autocast():
                loss = model(input_ids=ids, attention_mask=mask, labels=labels).loss
            (scaler.scale(loss / accum) if scaler else loss / accum).backward()
            count = supervised(labels)
            window_loss += float(loss.detach()) * count
            window_tokens += count
            tokens_seen += int(mask.sum())
            if (index + 1) % accum and index + 1 != len(batches):
                continue
            for group in optimizer.param_groups:
                group["lr"] = lr_at(update)
            if scaler:
                scaler.unscale_(optimizer)
            grad_norm = float(torch.nn.utils.clip_grad_norm_(model.parameters(), cfg["grad_clip"]))
            if scaler:
                scaler.step(optimizer)
                scaler.update()
            else:
                optimizer.step()
            optimizer.zero_grad(set_to_none=True)
            update += 1
            if update % cfg.get("log_every", 10) == 0 or update == total_updates:
                synchronize(device)
                # tokens_per_second: average since training started, validation passes included.
                log({"event": "train", "update": update, "epoch": epoch + 1, "lr": round(lr_at(update - 1), 8),
                     "loss": round(window_loss / max(window_tokens, 1), 4), "grad_norm": round(grad_norm, 3),
                     "tokens_seen": tokens_seen, "tokens_per_second": round(tokens_seen / (time.perf_counter() - started))})
                window_loss, window_tokens = 0.0, 0
            if update >= total_updates:
                break
        val_loss = validation_loss(model, val, micro, tok.pad, device, autocast)
        history.append({"epoch": epoch + 1, "update": update, "val_loss": round(val_loss, 4)})
        log({"event": "val", **history[-1]})
        # Weights-only snapshot each epoch so a stalled or killed run still leaves a usable model.
        model.save_pretrained(run_dir / "last_epoch", safe_serialization=True)

    synchronize(device)
    seconds = time.perf_counter() - started
    final = run_dir / "final"
    model.config.use_cache = True
    model.save_pretrained(final, safe_serialization=True)
    for name in ("tokenizer.json", "tokenizer_config.json", "special_tokens_map.json"):
        if (base / name).exists():
            shutil.copy(base / name, final / name)

    def git(*command):
        try:
            return subprocess.run(["git", *command], cwd=REPO, capture_output=True, text=True).stdout.strip()
        except OSError:
            return None

    import transformers
    run = {
        "config": cfg, "base_model_dir": str(base), "device": str(device), "platform": platform.platform(),
        "torch": torch.__version__, "transformers": transformers.__version__,
        "gpu": torch.cuda.get_device_name(0) if device.type == "cuda" else None,
        "git_head": git("rev-parse", "HEAD"),
        "data": {name: sha256(data_dir / name) for name in ("corpus.jsonl", "sft_train.jsonl", "sft_val.jsonl")},
        "examples_per_epoch": len(first_epoch), "val_examples": len(val), "updates": update,
        "tokens_seen": tokens_seen, "seconds": round(seconds, 1), "initial_val_loss": round(initial_val, 4),
        "history": history, "final": str(final.relative_to(REPO)),
    }
    (run_dir / "run.json").write_text(json.dumps(run, indent=1), encoding="utf-8")
    log({"event": "done", "seconds": round(seconds, 1), "saved": str(final.relative_to(REPO))})


if __name__ == "__main__":
    main()
