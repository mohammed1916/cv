"""Unit tests for response parsing and the chat format.  Run: python ml/webcoder/test_common.py
The tokenizer tests download the base model's tokenizer on first use."""
import unittest

from common import BASE_MODEL, ChatTokenizer, model_dir, split_response

CODE = "export default function A() {\n  return <div />\n}\n"


class SplitResponse(unittest.TestCase):
    def test_plain_code_is_the_index_file(self):
        self.assertEqual(split_response(CODE), {"index.jsx": CODE})

    def test_fenced_block_drops_the_prose(self):
        text = f"Here is the component:\n```jsx\n{CODE}```\nIt renders a div."
        self.assertEqual(split_response(text), {"index.jsx": CODE})

    def test_file_header_is_removed(self):
        self.assertEqual(split_response(f"// File: src/problems/A/index.jsx\n{CODE}"), {"index.jsx": CODE})

    def test_several_files(self):
        text = (f"// File: src/problems/A/index.jsx\n{CODE}"
                "// File: src/problems/A/algorithm.js\nexport const x = 1\n"
                "/* File: src/problems/A/A.css */\n.a { color: red; }\n")
        self.assertEqual(split_response(text), {"index.jsx": CODE, "algorithm.js": "export const x = 1\n", "A.css": ".a { color: red; }\n"})

    def test_first_script_becomes_index_when_none_is_named(self):
        self.assertEqual(split_response(f"// File: src/problems/A/View.jsx\n{CODE}"), {"index.jsx": CODE})

    def test_empty_output(self):
        self.assertEqual(split_response("").get("index.jsx", "").strip(), "")


class ChatFormat(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.tok = ChatTokenizer(model_dir(BASE_MODEL))

    def test_only_the_answer_is_supervised(self):
        ids, labels = self.tok.chat_example("Write a div.", CODE)
        prompt = self.tok.prompt_ids("Write a div.")
        self.assertEqual(ids[:len(prompt)], prompt)
        self.assertTrue(all(label == -100 for label in labels[:len(prompt)]))
        self.assertEqual(labels[len(prompt):], ids[len(prompt):])
        self.assertEqual(ids[-2:], [self.tok.end, self.tok.eos])
        self.assertEqual(self.tok.decode(ids[len(prompt):-2]), CODE)

    def test_prompt_uses_the_model_card_markers(self):
        text = self.tok.tok.decode(self.tok.prompt_ids("Hi"), skip_special_tokens=False)
        self.assertIn("<|system|>", text)
        self.assertTrue(text.rstrip("\n").endswith("<|assistant|>"))

    def test_truncation_is_off(self):
        self.assertGreater(len(self.tok.encode("const value = 1;\n" * 2000)), 1024)


if __name__ == "__main__":
    unittest.main(verbosity=2)
