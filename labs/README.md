# English Education Labs

학생이 AI 첨삭을 받아들인 이유, 초록에서 주장할 수 있는 범위, 다언어 토론에서 해석의 근거가 되는 발화를 직접 살펴보는 한영 실습 세 편입니다. 수업용으로 집필한 가상 사례를 사용하며, 학생은 공개 모드로 체험하거나 [로그인형 학습 공간](https://english-education-labs.fhlyongko.chatgpt.site/?lang=ko)에서 작성물을 계정에 저장하고 제출할 수 있습니다.

**[대표 사례 바로 체험하기](https://fhlyongko.github.io/genai-english-research/labs/feedback/?case=mixed&lang=ko)** · [전체 실습 열기](https://fhlyongko.github.io/genai-english-research/labs/?lang=ko) · [English instructor guide](#english-instructor-guide)

## 수업에 사용할 실습 고르기

| 실습 | 학생이 할 일 | 내려받는 결과물 |
| --- | --- | --- |
| [AI 피드백 판단](https://fhlyongko.github.io/genai-english-research/labs/feedback/?lang=ko) | 6개 사례에서 AI가 제안한 수정 8개를 검토합니다. 제안별로 수용·수정·거절·보류를 정하고 이유와 최종 영문을 씁니다. | 판단 기록 CSV |
| [대학원 학술 글쓰기](https://fhlyongko.github.io/genai-english-research/labs/writing/?lang=ko) | 가상 대학원생 미라의 초록 수정 과정을 자료로 삼아, 그 사례를 설명하는 연구 초록을 4단계에 걸쳐 씁니다. | 초안과 자기 점검을 담은 Markdown 문서 |
| [EMI 다언어 참여](https://fhlyongko.github.io/genai-english-research/labs/emi/?lang=ko) | 영어매개수업의 다언어 발화 6개를 읽고 원문을 인용합니다. 코드를 고르고 해석을 작성한 뒤 교수자 해설과 비교합니다. | 발화 코딩 CSV |

## 첫 수업에서 활용하는 방법

대표 사례의 AI는 한 응답에서 세 가지 수정을 제안합니다. 그중 하나는 문법 교정이고, 하나는 관찰된 두 쌍의 행동을 참여자 전체로 확대하는 수정입니다. 어떤 제안에서 학생들의 판단이 갈리는지 토론해 보세요.

1. **개별 판단.** 학생들에게 위의 대표 사례 링크를 보내고, 근거 자료를 살펴본 뒤 세 제안에 각각 판단과 이유를 적도록 합니다.
2. **짝 토론.** 판단이 엇갈린 제안을 하나 고릅니다. “어느 단어나 관찰 기록이 그 판단을 뒷받침하나요?”라고 묻고, 각자 쓴 최종 문장을 비교합니다.
3. **결과 확인.** 실습 화면에서 해설을 열고 CSV를 내려받습니다. 제출이 필요하면 교수자가 지정한 LMS나 과제 제출 경로를 사용합니다. 입력한 기록을 보관하려면 화면을 떠나거나 새로고침하기 전에 내려받으세요.

**로그인형 실습 운영.** 교수자는 학습 공간에서 학생의 ChatGPT 로그인 이메일과 이름을 등록합니다. 학생은 그 계정으로 로그인한 뒤 실습에서 학습 기록을 저장하고 저장본을 제출할 수 있습니다. 학생은 본인 기록과 제출물을 열고 내려받을 수 있으며, 교수자는 수강생별로 저장 기록과 제출 이력을 확인할 수 있습니다.

**CSV를 읽을 때** 한 행은 AI의 개별 제안 하나입니다. 같은 사례의 최종 문장과 근거 자료 ID는 여러 행에 반복됩니다. 해당 문장을 학생이 여러 번 수정한 것으로 집계하면 수정 횟수가 부풀려집니다. 또한 자료를 열어 본 기록과 학생이 판단에 활용했다고 표시한 기록은 각각 별도 열에 담깁니다. [예제 CSV](feedback/examples/mixed-decisions.csv) · [기록 항목과 해석 안내](feedback/README.md)

## English instructor guide

[Try the featured case](https://fhlyongko.github.io/genai-english-research/labs/feedback/?case=mixed&lang=en) · [Open all three labs in English](https://fhlyongko.github.io/genai-english-research/labs/?lang=en)

| Open a lab | Classroom activity | Debrief question |
| --- | --- | --- |
| [AI Feedback Judgment Lab](https://fhlyongko.github.io/genai-english-research/labs/feedback/?lang=en) | Have learners judge each suggestion independently, then compare their reasons and final revisions. | Which edit changes what the evidence allows the writer to claim? |
| [Graduate Academic Writing Studio](https://fhlyongko.github.io/genai-english-research/labs/writing/?lang=en) | Have learners use Mira’s revisions as evidence for their own case-report abstract. | Where does the conclusion extend beyond the case evidence? |
| [Multilingual Participation in EMI](https://fhlyongko.github.io/genai-english-research/labs/emi/?lang=en) | Ask two readers to code the same turn and quote the words that support each reading. | How does the next speaker’s response affect your interpretation? |

Each lab uses fictional teaching materials. Instructor commentaries offer interpretations for discussion. For assessment, read the learner’s reasoning alongside the selected label. The exercises have not been validated as research measures. Open the [signed-in course dashboard](https://english-education-labs.fhlyongko.chatgpt.site/?lang=en) to save drafts and submit results. Students can review and download their own records. The instructor can register enrolled students and review their saved work and submissions. In open practice, download work before leaving or refreshing the page.

## 소스 파일과 실행 방법 · Source and local use

| 구성 | 내용과 수정 위치 |
| --- | --- |
| [실습 모음 첫 화면](index.html) · [화면 스타일](base.css) | 세 실습으로 연결하는 한영 안내와 언어 전환 |
| [AI 피드백 소스](feedback/) | [사례·근거·교수자 해설](feedback/cases.js) · [판단 기록 및 CSV 생성](feedback/lab.js) |
| [학술 글쓰기 소스](writing/) | [단계별 활동·자기 점검·16주 수업안](writing/studio.js) |
| [EMI 실습 소스](emi/) | [발화·코드 정의·해설·CSV 생성](emi/app.js) |
| [분석 예제](feedback/examples/) | [가상 응답 CSV](feedback/examples/mixed-decisions.csv) · [제안별 판단 집계 스크립트](feedback/examples/summarize.py) |

저장소를 내려받은 뒤 **저장소 최상위 폴더**에서 실행합니다. Python 3 표준 라이브러리만 사용합니다. From the repository root, run the following command and open [the local collection](http://localhost:8000/labs/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

같은 폴더에서 아래 명령을 실행하면 예제 CSV의 응답 1건에 포함된 제안 3개가 수용·거절·보류 각 1건으로 집계됩니다. To summarize a learner’s export, pass the path to one downloaded CSV as the script’s argument.

```sh
python3 labs/feedback/examples/summarize.py
```
