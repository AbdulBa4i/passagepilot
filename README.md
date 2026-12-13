# RAG Q&A Chatbot

[Try the chatbot](https://abdulba4i.github.io/rag-qna-chatbot/)

An offline demo of the retrieval step in retrieval-augmented generation (RAG). BM25 finds matching passages and shows them directly, without an LLM. Ask how [BizGuard AI](https://github.com/AbdulBa4i/bizguard-ai-public) explains a prediction, what the packaging compliance tool checks, or which programming languages I use.

![RAG Q&A Chatbot showing a BizGuard AI question and its matching passage](preview.png)

## Try it locally

Open [docs/index.html](docs/index.html) in a browser. The portfolio runs offline without an account, API key or build step. Edit [profile.js](docs/profile.js) to change the answers, keywords and project links.

## Search a PDF

With Python 3.11 or later, run these commands in a virtual environment.

```sh
python -m pip install -r requirements.txt
python pdf_search.py path/to/resume.pdf
```

Open the resulting `resume.private.html` beside the PDF. It contains the extracted text, so keep it private. The tool refuses to overwrite an existing file. Scanned pages need OCR first.

## Design choices

The browser builds a BM25 index over the portfolio entries or PDF passages. Rare words carry more weight, and length normalization keeps long passages from winning just because they contain more words. PDF passages use 110 words with a 20-word overlap and stay within one page for precise references.

The top match appears first, with up to two more under **Other matches**. Every result comes directly from the source. A query with no matching terms returns a prompt to try different keywords. This approach can miss synonyms or retrieve a related passage that only answers part of a question. It doesn't use a generative model or remember previous questions.

## Tests

Run `node --test search.test.js` with Node 22 and `python -m unittest test_pdf` with the Python dependency installed. Tests cover question ranking, missing information, page boundaries and embedded HTML in source text.

## Attribution

Adapted from [Ranga Hande’s q-and-a-chatbot](https://github.com/ranga4all1/q-and-a-chatbot/tree/dafd3c581985726c2a1add39282d00b021f8699d) under the [MIT license](LICENSE). The original uses Streamlit, FAISS and AWS Bedrock for résumé Q&A. This version rewrites the retrieval and interface for offline use and adds the portfolio, local PDF export and tests.

## Retrieval evaluation

Run `node evaluate.js` to replay 19 hand-labeled profile questions and six questions outside the profile. The script reports the top result, top-three hits, mean reciprocal rank and incorrect matches for unsupported questions.

| Check | Before | After |
| --- | ---: | ---: |
| Expected passage ranked first | 19/19 | 19/19 |
| Unsupported questions returning no matches | 4/6 | 6/6 |

The original search matched "Where did you use Kubernetes?" on the word "use". Profile queries now ignore a small set of generic verbs. PDF searches keep those verbs and personal names. The examples are regression checks used during development. They do not estimate accuracy on unseen questions.
