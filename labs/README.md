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

## 처음 사용하는 교수자를 위한 안내

| 실습 | 수업에서 해볼 활동 | 확인할 결과물 |
| --- | --- | --- |
| AI 피드백 판단 | 같은 제안을 두 사람이 독립적으로 검토하고 최종 문장을 비교합니다. | CSV에서 개별 제안에 대한 판단과 근거를 읽습니다. 한 사례에 반복된 최종 문장은 한 번의 수정으로 해석합니다. |
| 대학원 학술 글쓰기 | 미라의 수정 사례를 읽고 방문자가 그 사례를 설명하는 연구 초록을 씁니다. | Markdown 기록에서 연구질문과 결과 문장이 사례 자료의 범위 안에서 연결되는지 확인합니다. |
| EMI 다언어 참여 | 두 사람이 같은 발화를 코딩한 뒤 각각 인용한 원문을 비교합니다. | 코드가 같아도 근거와 해석이 다른 지점을 토론합니다. 교수자 해설은 비교할 수 있는 하나의 해석입니다. |

학생이 결과를 제출해야 한다면 수업에서 사용하는 제출 경로를 별도로 안내하세요. 이 공개판의 사례와 자료는 수업을 위해 구성했습니다.
