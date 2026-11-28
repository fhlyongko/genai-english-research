# AI Feedback Judgment Lab

Six original fictional cases for judging proposed AI edits in English academic writing, with Korean and English guidance. Open `index.html` in a browser. Choose English at the top or open `?lang=en`. A language change keeps the current activity and entries.

## Activity

Read the draft and suggested edit. Open an evidence card, mark any evidence you used, record a decision and reason for each suggestion, and write a final revision. Completing a case unlocks an instructor interpretation and one possible revision. Revising a response reopens the activity. Cases have multiple defensible responses.

## Export and interpretation

The download includes one row per suggestion for each case with an interaction or entry. A partially completed case may contain empty fields. The export records evidence opened and evidence the learner marked as used separately. These are case-level fields repeated for all suggestions in that response. The final revision is also case-level. Opening a card cannot establish attentive reading, and marking it as used is self-report. Entries live only in the tab's memory until downloaded. No backend or credentials are required.

A fictional [CSV sample](examples/mixed-decisions.csv) covers three decisions in the same response. Run `python3 examples/summarize.py` to inspect the units: one case response, three suggestion rows, one accept, one reject, one defer. Pass a downloaded CSV path to inspect your own session. Run the script on one session file at a time.

## 수업 활용

문법 교정 사례와 근거 범위 사례를 비교한 뒤 복합 사례로 마무리할 수 있습니다. 학생은 근거를 확인한 이유와 수정 결과를 영어 또는 한국어로 설명하고, 최종 문장은 영어로 씁니다. 교수자는 선택한 판단, 제시한 근거, 최종 문장 사이의 일관성을 검토합니다. 수업용 가상 사례이며 학습 효과나 측정 타당도를 검증한 검사 도구로 제시하지 않습니다.
