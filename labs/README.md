# English Education Labs

Three bilingual teaching demonstrations for English language educators, curated for the public research portfolio of Yong-Jik Lee, Changwon National University.

[Open the collection](https://fhlyongko.github.io/genai-english-research/labs/) · [AI Feedback Judgment Lab](./feedback/) · [Graduate Academic Writing Studio](./writing/) · [Multilingual Participation in EMI](./emi/)

## Teaching with the labs

| Lab | Suggested use | Debrief |
| --- | --- | --- |
| Feedback | Ask pairs to review the same suggestions independently before discussing their revisions. | Where did checking the evidence change a decision? |
| Writing | Trace how a question constrains the evidence a writer can use in an abstract. | Which claim still needs narrowing? |
| EMI | Code a classroom exchange independently, then compare the words each reader selected as evidence. | Which interpretation depends on what the next speaker did? |

All classroom cases and worked examples in these labs are fictional teaching materials. Instructor interpretations invite discussion. The activities do not provide validated research measurements. English sentences in the writing tasks are retained for direct analysis.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open `http://localhost:8000/labs/`. No installation or API key is required for the labs.

## Worked analysis example

Run `python3 labs/feedback/examples/summarize.py` from the repository root. The fictional example contains three suggestion-level decisions within one response. The [feedback guide](feedback/README.md) explains how to analyze an exported session.
