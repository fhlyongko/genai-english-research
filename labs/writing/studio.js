// Each pair contains the English interface text and its Korean translation.
const stages = [
  {
    name: ['Research question','연구질문'],
    title: ['A question the records can answer','기록으로 답할 수 있는 연구질문'],
    question: ['Which part of this question is observable in the available material?','현재 자료로 관찰할 수 있는 것은 질문의 어느 부분일까요?'],
    sources: [
      ['A','One fictional graduate writer, Mira, revised a seminar abstract after receiving three peer comments.','가상의 대학원생 미라는 동료 의견 세 개를 읽고 세미나 초록을 수정했다.'],
      ['B','The case file contains two drafts and a comment sheet. It contains no test scores, comparison group, or interview.','사례 자료는 초고와 수정본, 동료 의견지 한 장이다. 시험 점수, 비교 집단, 면담 기록은 없다.']
    ],
    draft:'Does peer feedback improve the academic writing skills of international graduate students?',
    feedback:['Identify the writer, the text and the comparison you can make. Changes between drafts can be traced; general improvement in proficiency requires other evidence.','대상 필자, 분석할 글, 가능한 비교를 정하세요. 초고와 수정본에서 변화는 추적할 수 있습니다. 전반적인 쓰기 능력이 향상됐는지 판단하려면 다른 근거가 필요합니다.'],
    prompt:['Write one answerable question in English.','자료로 답할 수 있는 연구질문 한 문장을 영어로 작성하세요.'],
    checks:[['My question names the case and writing task.','사례와 글쓰기 과제를 명시했다.'],['The question can be answered using both drafts and the comments.','두 원고와 의견지를 활용해 답할 수 있다.'],['Its wording avoids assuming that feedback was effective.','피드백의 효과를 미리 전제하지 않았다.']],
    model:'How did one graduate writer respond to three peer comments when revising a seminar abstract?',
    note:['“Respond” leaves room for a revision, an alternative change, or an unchanged passage.','‘대응하다(respond)’라는 표현은 제안 반영, 다른 방식의 수정, 원문 유지 가능성을 모두 열어 둡니다.']
  },
  {
    name:['Evidence','근거 연결'],title:['Connect one comment to one passage','동료 의견과 수정 대목 연결하기'],
    question:['Does a visible change establish the writer’s motive?','글에서 확인되는 변화로 필자의 의도까지 설명할 수 있을까요?'],
    sources:[
      ['C1','Peer: “Who wrote the reflections?” Draft 1: “Students wrote reflections.” Draft 2: “Eight seminar participants wrote reflections.”','동료가 성찰문 필자를 묻자 “Students”가 “Eight seminar participants”로 바뀌었다.'],
      ['C2','Peer: “How were the reflections examined?” Draft 1: “We studied their responses.” Draft 2: “We grouped responses by the type of difficulty reported.”','동료가 분석 절차를 묻자 “We studied their responses”가 보고된 어려움의 유형별로 응답을 분류했다는 문장으로 바뀌었다.'],
      ['C3','Peer: “Did the activity improve writing?” Both drafts: “Participants described difficulty organizing ideas.”','동료가 쓰기 향상 여부를 물었다. 두 원고 모두 참여자가 아이디어 구성의 어려움을 설명했다는 문장을 유지했다.']
    ],
    draft:'Mira agreed with the first two comments but disliked the third.',
    feedback:['The documents show changes to the text. A preference or intention would need a statement from Mira. The eight seminar participants belong to the study described inside her abstract; this writing case has one writer.','문서에서 확인할 수 있는 것은 글의 변화입니다. 선호나 의도를 설명하려면 미라의 진술이 필요합니다. 세미나 참여자 8명은 미라의 초록 안에 등장하며, 이 글쓰기 사례에서 분석하는 필자는 1명입니다.'],
    prompt:['Describe the change linked to C2 and identify one inference the record cannot support.','C2와 연결된 변화를 영어로 기술하고 이 기록으로 뒷받침할 수 없는 추론 한 가지를 밝히세요.'],
    checks:[['I identify the specific comment and passage.','해당 의견과 원고 대목을 특정했다.'],['I describe an observable textual change.','원고에서 관찰되는 변화를 기술했다.'],['I distinguish the change from Mira’s intentions.','글의 변화와 미라의 의도를 구분했다.']],
    model:'After the peer asked how the reflections had been examined (C2), Mira’s revised abstract specified that responses had been grouped by reported difficulty. The drafts do not establish why she chose this wording.',
    note:['This comparison identifies a sequence and a correspondence. It leaves the writer’s reasons open.','의견과 수정 사이의 순서와 내용상 대응을 밝히면서 필자의 이유는 열린 상태로 둡니다.']
  },
  {
    name:['Results','결과 서술'],title:['Choose the right denominator','분모를 정확히 정해 결과 쓰기'],
    question:['What does the number three count in this case?','이 사례에서 숫자 3의 분석 단위는 무엇일까요?'],
    sources:[
      ['C1','The revised passage adds the number and role of the seminar participants.','수정 대목에 세미나 참여자의 수와 역할이 추가됐다.'],
      ['C2','The revised passage describes how responses were grouped.','수정 대목에 응답 분류 방식이 명시됐다.'],
      ['C3','The passage about organizing ideas is unchanged. No writing-performance measure is available.','아이디어 구성에 관한 대목은 그대로이며, 쓰기 수행 측정 자료는 없다.']
    ],
    draft:'Two-thirds of graduate students improved their writing after peer feedback.',
    feedback:['There is one writer. The denominator is three comments. Use a count and tell readers what changed.','필자는 한 명입니다. 분모는 동료 의견 세 개입니다. 건수와 구체적인 수정 내용을 함께 제시하세요.'],
    prompt:['Write one or two results sentences, including the unchanged passage.','그대로 유지된 대목을 포함하여 결과를 영어 한두 문장으로 작성하세요.'],
    checks:[['The count refers to comments.','건수의 단위가 동료 의견이다.'],['I specify both observed revisions.','확인된 두 수정 내용을 명시했다.'],['I describe the outcome of the third comment without assigning a motive.','동기를 추정하지 않고 세 번째 의견에 대응하는 결과를 기술했다.']],
    model:'Two of the three comments corresponded to revisions: the writer specified who had provided the reflections and how the responses had been grouped. The passage addressed by the third comment was unchanged.',
    note:['A count keeps the unit visible. A percentage alone could obscure the fact that this case concerns three comments on a single text.','건수로 제시하면 단위가 드러납니다. 백분율만 제시하면 글 한 편에 달린 의견 세 개를 분석했다는 점이 흐려질 수 있습니다.']
  },
  {
    name:['Abstract','초록 완성'],title:['Bring the question, method and finding together','질문·방법·결과를 하나의 초록으로'],
    question:['How much can a reader conclude from this one case?','독자는 한 사례에서 어디까지 결론을 내릴 수 있을까요?'],
    sources:[
      ['Case','One writer; one seminar abstract; three peer comments; two versions of the abstract.','필자 1명, 세미나 초록 1편, 동료 의견 3개, 초고와 수정본 각 1개.'],
      ['Method','Match each comment to its target passage and compare the wording in the two versions.','각 의견을 대상 대목과 연결하고 두 원고의 표현을 비교한다.'],
      ['Finding','The revisions specified the participant group and analytic procedure. The third passage remained unchanged.','참여자 집단과 분석 절차가 구체화됐다. 세 번째 대목은 그대로였다.']
    ],
    draft:'Peer feedback improves graduate students’ academic writing. This study proves that all students should use it.',
    feedback:['A short abstract should tell readers what you examined, how you compared the documents, and what the comparison revealed. Keep the implication at the scale of the case.','무엇을 살펴봤고, 문서를 어떻게 비교했으며, 어떤 결과를 확인했는지 제시하세요. 시사점의 범위는 사례의 규모에 맞추세요.'],
    prompt:['Draft a four- or five-sentence abstract in English.','영어로 4~5문장 분량의 초록을 작성하세요.'],
    checks:[['I identify the single case and the question.','단일 사례와 연구질문을 제시했다.'],['I name the material and comparison procedure.','분석 자료와 비교 절차를 밝혔다.'],['My finding and implication follow from the recorded changes.','기록된 변화로 뒷받침할 수 있는 결과와 시사점을 제시했다.']],
    model:'This illustrative case examines how one graduate writer responded to peer comments on a seminar abstract. Three comments were matched to their target passages in an initial and a revised draft. Two comments corresponded to changes that clarified the participant group and the procedure used to analyze reflections. The passage targeted by the third comment remained unchanged. The comparison makes selective revision visible, although the documents alone cannot explain the writer’s decisions.',
    note:['The final sentence names what the comparison contributes and identifies the limit of the available material.','마지막 문장은 원고 비교로 확인한 점과 자료 해석의 한계를 함께 제시합니다.']
  }
];
const plan = [
  [['Question and scope','질문과 범위'],[
    ['Define the writing problem and audience.','글쓰기 문제와 독자를 정한다.'],['Map the topic to an observable question.','주제를 관찰 가능한 질문으로 좁힌다.'],['Compare candidate sources and keep a source log.','후보 문헌을 비교하고 출처 기록을 남긴다.'],['Submit a one-page question and scope memo.','연구질문과 범위를 1쪽 메모로 제출한다.']]],
  [['Evidence and method','근거와 방법'],[
    ['Define the case, documents and unit of comparison.','사례, 문서, 비교 단위를 정한다.'],['Document permissions, attribution and AI use.','자료 사용 권한, 출처, AI 사용을 기록한다.'],['Build a comment-to-passage evidence table.','의견과 원고 대목을 연결한 근거표를 만든다.'],['Review a methods paragraph at the midterm conference.','중간 상담에서 방법 문단을 검토한다.']]],
  [['Analysis and interpretation','분석과 해석'],[
    ['Align the first draft, comments and revision.','초고, 의견, 수정본을 대조한다.'],['Try the coding rules on contrasting cases.','대조되는 사례에 코딩 기준을 적용한다.'],['Write the results with counts and examples.','건수와 예시를 포함해 결과를 서술한다.'],['Explain the reach and limits of the interpretation.','해석의 적용 범위와 한계를 설명한다.']]],
  [['Revision and submission','수정과 제출'],[
    ['Draft the abstract and check its claims.','초록을 쓰고 주장을 점검한다.'],['Exchange peer reviews using the criteria.','기준을 적용해 동료 평가를 교환한다.'],['Revise and document responses to feedback.','수정하고 피드백 반영 내용을 기록한다.'],['Submit the short paper, abstract and revision memo.','소논문, 초록, 수정 설명서를 제출한다.']]]
];
const byId = id => document.getElementById(id);
let language = new URLSearchParams(location.search).get('lang') === 'ko' ? 1 : 0;
let active = 0;
const work = stages.map(() => ({draft:'', checks:[false,false,false], model:false}));
const t = pair => pair[language];
const section = (tag, text) => {
  const el = document.createElement(tag);
  el.textContent = text;
  return el;
};
const set = (id, en, ko) => {byId(id).textContent = t([en,ko]);};
function render() {
  document.documentElement.lang = language ? 'ko' : 'en';
  byId('course-portal').search = '?lang=' + (language ? 'ko' : 'en');
  set('course-portal','Open the signed-in lab to save and submit work','로그인형 실습으로 이동 · 기록 저장 및 제출');

  set('skip','Skip to workshop','실습으로 바로가기');
  set('home','← All projects','← 전체 프로젝트');
  byId('home').href = '../?lang=' + (language ? 'ko' : 'en');
  set('lang','한국어','English');
  byId('lang').lang = language ? 'en' : 'ko';
  set('topic','Academic writing · Graduate workshop','학술 영어 글쓰기 · 대학원 실습');
  set('title','Graduate Academic Writing Studio','대학원 학술 영어 글쓰기 스튜디오');
  document.title = byId('title').textContent;
  set('lead','Write a short case report about Mira, a fictional graduate writer. Trace her responses to peer feedback and turn your analysis into an English abstract.','가상의 대학원생 미라가 동료 피드백을 받고 글을 어떻게 수정했는지 분석합니다. 직접 연구질문을 만들고, 확인한 내용을 토대로 사례 연구의 영문 초록을 작성하세요.');
  byId('cover').setAttribute('aria-label', t(['Case file','사례 자료']));
  byId('cover').replaceChildren(section('small', t(['FICTIONAL TEACHING CASE','수업용 가상 사례'])),section('strong',t(['Mira’s seminar abstract','미라의 세미나 초록'])),section('p',t(['One writer · Two drafts · Three peer comments','필자 1명 · 원고 2종 · 동료 의견 3개'])));
  byId('stages').setAttribute('aria-label',t(['Writing stages','글쓰기 단계']));
  byId('stages').replaceChildren(...stages.map((stage,i)=>{
    const b=section('button',(i+1)+'. '+t(stage.name));
    b.type='button';
    if(i===active)b.setAttribute('aria-current','step');
    b.onclick=()=>changeStage(i);
    return b;
  }));
  const s=stages[active];
  set('stage-count','Workshop '+(active+1)+' / 4','실습 '+(active+1)+' / 4');
  byId('stage-title').textContent=t(s.title);
  byId('question').textContent=t(s.question);
  set('file-title','Read the case file','사례 자료');
  set('file-caption','Constructed for this workshop','이 실습을 위해 구성한 예시');
  byId('source').replaceChildren(...s.sources.map(row=>{
    const p=document.createElement('p');
    p.className='source';
    const labels={Case:'사례', Method:'방법', Finding:'결과'};
    p.append(section('b',language ? (labels[row[0]] || row[0]) : row[0]),section('span',row[language+1]));
    return p;
  }));
  set('draft-title','Case-report draft to revise','수정할 사례 연구 초고');
  byId('draft').textContent=s.draft;
  set('feedback-title','Supervisor’s feedback','지도교수 피드백');
  byId('feedback').textContent=t(s.feedback);
  set('edit-title','Your revision','직접 수정하기');
  set('earlier-title','Consult your earlier drafts','앞 단계에서 작성한 문장 보기');
  const previous = byId('earlier');
  previous.hidden = active === 0;
  byId('earlier-notes').replaceChildren(...stages.slice(0,active).map((earlier,i)=>{
    const item = document.createElement('div');
    const text = work[i].draft.trim();
    const paragraph = section('p',text || t(['No draft entered.','아직 작성한 문장이 없습니다.']));
    if(text) paragraph.lang='en';
    item.append(section('strong',t(earlier.name)),paragraph);
    return item;
  }));
  byId('prompt').textContent=t(s.prompt);
  byId('response').value=work[active].draft;
  set('rubric-title','Review your draft','자기 점검 기준');
  byId('rubric').replaceChildren(...s.checks.map((pair,i)=>{
    const label=document.createElement('label');
    label.className='check';
    const box=document.createElement('input');
    box.type='checkbox';
    box.checked=work[active].checks[i];
    box.onchange=()=>{work[active].checks[i]=box.checked;};
    label.append(box,section('span',t(pair)));
    return label;
  }));
  set('model-title','Compare with an annotated example','교수자 예시와 비교하기');
  byId('model-text').textContent=s.model;
  byId('model-note').textContent=t(s.note);
  byId('model').open=work[active].model;
  set('export','Download workshop notes (.md)','실습 기록 내려받기 (.md)');
  if(active<3)set('next','Next stage →','다음 단계 →');
  else set('next','Return to question ↺','연구질문으로 ↺');
  set('course-title','The 16-week teaching sequence','16주 수업 설계');
  set('course-note','An illustrative two-hour weekly seminar. Open each block to see how the case fits into a graduate short-paper project.','주당 2시간 세미나를 가정한 예시입니다. 아래 각 기간을 펼치면 실습에서 익힌 기술이 대학원 소논문 작성의 어느 단계에 해당하는지 확인할 수 있습니다.');
  const expandedWeeks = Array.from(byId('weeks').children, node => node.open);
  byId('weeks').replaceChildren(...plan.map(([title,weeks],i)=>{
    const d=document.createElement('details');
    d.open=Boolean(expandedWeeks[i]);
    const range=(i*4+1)+'–'+(i*4+4);
    const summary=section('summary',t(['Weeks '+range,range+'주'])+' · '+t(title));
    const l=document.createElement('ol');
    l.start=i*4+1;
    weeks.forEach(pair=>l.append(section('li',t(pair))));
    d.append(summary,l);
    return d;
  }));
  set('privacy','Your drafts stay in this tab. Download before closing or reloading.','작성 내용은 현재 탭에만 남습니다. 닫거나 새로고침하기 전 내려받으세요.');
}
function changeStage(i){
  work[active].model=byId('model').open;
  active=i;
  render();
  byId('stage-title').focus();
}
byId('lang').onclick=()=>{work[active].model=byId('model').open;language=1-language;render();};
byId('response').oninput=e=>{work[active].draft=e.target.value;};
byId('next').onclick=()=>changeStage((active+1)%stages.length);
byId('export').onclick=()=>{
  const lines=['# '+byId('title').textContent,'',t(['Fictional learning case · Personal workshop notes','가상 학습 사례 · 개인 실습 기록']),''];
  stages.forEach((s,i)=>{
    lines.push('## '+(i+1)+'. '+t(s.title),'',t(s.prompt),'',work[i].draft||t(['(No draft entered)','(미작성)']),'');
    s.checks.forEach((pair,j)=>lines.push('- ['+(work[i].checks[j]?'x':' ')+'] '+t(pair)));
    lines.push('');
  });
  const url=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/markdown;charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;
  a.download='graduate-writing-workshop-notes.md';
  document.body.append(a);
  a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
};
render();
