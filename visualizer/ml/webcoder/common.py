"""Shared helpers: paths, tokenizer, chat format, model loading, generation and response parsing."""
import json
import re
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
BASE_MODEL = "caikybaldo999/webcoder-100m-html-css-js"
SYSTEM = ("You are WebCoder, an assistant that writes React, JavaScript and CSS for the Visualizer Pro "
          "algorithm visualizers, using its shared components.")
MAX_CONTEXT = 2048


def load_jsonl(path):
    with open(path, encoding="utf-8") as handle:
        return [json.loads(line) for line in handle if line.strip()]


def model_dir(name_or_path):
    """A local directory for a model: the path itself, or a Hugging Face snapshot."""
    path = Path(name_or_path)
    if not path.is_absolute():
        for base in (Path.cwd(), REPO):
            if (base / path).exists():
                return (base / path).resolve()
    if path.exists():
        return path.resolve()
    from huggingface_hub import snapshot_download
    return Path(snapshot_download(repo_id=str(name_or_path)))


class ChatTokenizer:
    """The model's own tokenizer.json, used directly so behaviour does not depend on transformers versions."""

    SPECIAL = ["<|pad|>", "<|bos|>", "<|eos|>", "<|system|>", "<|user|>", "<|assistant|>", "<|end|>"]

    def __init__(self, directory):
        from tokenizers import Tokenizer
        self.tok = Tokenizer.from_file(str(Path(directory) / "tokenizer.json"))
        # The shipped tokenizer.json truncates every encoding at 1,024 tokens.
        self.tok.no_truncation()
        self.tok.no_padding()
        ids = {token: self.tok.token_to_id(token) for token in self.SPECIAL}
        missing = [token for token, index in ids.items() if index is None]
        if missing:
            raise ValueError(f"tokenizer lacks special tokens {missing}")
        self.pad, self.bos, self.eos, self.end = ids["<|pad|>"], ids["<|bos|>"], ids["<|eos|>"], ids["<|end|>"]

    def encode(self, text):
        return self.tok.encode(text, add_special_tokens=False).ids

    def decode(self, ids):
        return self.tok.decode(ids, skip_special_tokens=True)

    def prompt_ids(self, user, system=SYSTEM):
        # Format from the model card: <|system|>\n…<|end|>\n<|user|>\n…<|end|>\n<|assistant|>\n
        return [self.bos] + self.encode(f"<|system|>\n{system}<|end|>\n<|user|>\n{user}<|end|>\n<|assistant|>\n")

    def chat_example(self, user, response, system=SYSTEM):
        """Token ids and labels; only the response (and its end markers) is supervised."""
        prompt = self.prompt_ids(user, system)
        answer = self.encode(response) + [self.end, self.eos]
        return prompt + answer, [-100] * len(prompt) + answer

    def document(self, text):
        return [self.bos] + self.encode(text) + [self.eos]


def pick_device(preference="auto"):
    import torch
    if preference not in ("auto", None):
        return torch.device(preference)
    if torch.cuda.is_available():
        return torch.device("cuda")
    if torch.backends.mps.is_available():
        return torch.device("mps")
    return torch.device("cpu")


def synchronize(device):
    import torch
    if device.type == "cuda":
        torch.cuda.synchronize()
    elif device.type == "mps":
        torch.mps.synchronize()


def load_model(path, device):
    import torch
    from transformers import AutoModelForCausalLM
    try:
        model = AutoModelForCausalLM.from_pretrained(str(path), dtype=torch.float32)
    except TypeError:  # transformers 4.x
        model = AutoModelForCausalLM.from_pretrained(str(path), torch_dtype=torch.float32)
    return model.to(device)


def task_prompt(spec, name):
    """The request used for every generated visualizer (evaluation and demo)."""
    return (f"Write src/problems/{name}/index.jsx: {spec}\n"
            "Use the shared visualizer components, imported from '../../components/shared/...'. "
            "The file default-exports the React component and contains the algorithm logic.")


def generate(model, tok, user, device, max_new_tokens=1536, sample=False, seed=0,
             temperature=0.7, top_p=0.92, repetition_penalty=1.05):
    import torch
    from transformers import GenerationConfig
    ids = tok.prompt_ids(user)
    room = MAX_CONTEXT - len(ids)
    if room <= 0:
        raise ValueError(f"prompt is {len(ids)} tokens; the context is {MAX_CONTEXT}")
    config = GenerationConfig(
        max_new_tokens=min(max_new_tokens, room), do_sample=sample, repetition_penalty=repetition_penalty,
        eos_token_id=[tok.end, tok.eos], pad_token_id=tok.pad, bos_token_id=tok.bos,
        **({"temperature": temperature, "top_p": top_p, "top_k": 50} if sample else {}))
    input_ids = torch.tensor([ids], device=device)
    torch.manual_seed(seed)
    model.eval()
    synchronize(device)
    start = time.perf_counter()
    with torch.no_grad():
        output = model.generate(input_ids=input_ids, attention_mask=torch.ones_like(input_ids), generation_config=config)
    synchronize(device)
    seconds = time.perf_counter() - start
    new = output[0, len(ids):].tolist()
    stopped = bool(new) and new[-1] in (tok.end, tok.eos)
    return {"text": tok.decode(new), "new_tokens": len(new), "prompt_tokens": len(ids),
            "seconds": round(seconds, 3), "tokens_per_second": round(len(new) / seconds, 1) if seconds else None,
            "stopped": stopped}


FILE_HEADER = re.compile(r"^[ \t]*(?://|/\*|<!--)[ \t]*File:[ \t]*(\S+?)[ \t]*(?:\*/|-->)?[ \t]*$", re.M)


def split_response(text):
    """{file name: code} from a response with `// File:` sections, fenced blocks, or plain code.
    The main file is always returned as index.jsx."""
    fences = re.findall(r"```[\w-]*\n(.*?)```", text, re.S)
    if fences:
        text = "\n".join(fences)
    parts = FILE_HEADER.split(text)
    files = {}
    if parts[0].strip():
        files["index.jsx"] = parts[0]
    for path, content in zip(parts[1::2], parts[2::2]):
        name = Path(path).name
        if name in files:
            continue
        files[name] = content
    if "index.jsx" not in files:
        main = next((n for n in files if n.endswith((".jsx", ".js"))), None)
        files["index.jsx"] = files.pop(main) if main else ""
    return {name: content.strip("\n") + "\n" for name, content in files.items()}
