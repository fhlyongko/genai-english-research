'use strict';
const get=id=>document.getElementById(id);
let english=new URLSearchParams(location.search).get('lang')==='en';
const requestedCase = new URLSearchParams(location.search).get('case');
let current = Math.max(0, cases.findIndex(item => item.id === requestedCase));
const records=new Map();
const decisions=['accept','modify','reject','defer'];
const labels=[['수용','Accept'],['수정 후 수용','Modify'],['거절','Reject'],['보류','Defer']];
const t=(ko,en)=>english?en:ko;
const tr=pair=>pair[english?1:0];
const record=()=>{const c=cases[current];if(!records.has(c.id))records.set(c.id,{choices:{},notes:{},seen:[],used:[],revision:'',review:false});return records.get(c.id)};
function el(tag,attrs={},...children){const node=document.createElement(tag);for(const [key,value] of Object.entries(attrs))if(key==='class')node.className=value;else node.setAttribute(key,value);node.append(...children);return node}
function put(id,txt){get(id).textContent=txt}
function shell(){
 document.documentElement.lang=t('ko','en');
 get('back').href=english?'../?lang=en':'../';
 const portal = get('course-portal');
 const portalQuery = new URLSearchParams({lang:t('ko','en'), case:cases[current].id});
 portal.search = portalQuery;
 portal.textContent = t('로그인형 실습으로 이동 · 기록 저장 및 제출','Open the signed-in lab to save and submit work');

 put('export-status','');put('skip',t('실습으로 이동','Skip to activity'));put('back',t('← 프로젝트 홈','← Project home'));put('lang',t('English','한국어'));get('lang').lang=t('en','ko');
 put('title',t('AI가 고친 문장, 그대로 제출할까요?','Would you submit this revision?'));
 put('intro',t('영어 초안과 AI의 제안을 읽고 근거를 확인하세요. 여섯 개의 가상 사례에서 제안별로 판단을 내리고 최종 문장을 직접 씁니다.','Read the English draft and proposed AI edits. Inspect the evidence, judge each suggestion, and write your own final sentence across six fictional cases.'));
 put('caseHeading',t('실습 사례','Casebook'));put('export',t('내 기록 CSV 받기','Download my CSV'));put('privacy',t('작성 내용은 현재 탭에서만 유지됩니다. 창을 닫거나 새로고침하기 전에 내려받으세요.','Your entries stay in this tab. Download them before refreshing or closing it.'));
 const nav=get('nav');nav.replaceChildren();cases.forEach((c,i)=>{const b=el('button',{'aria-current':String(i===current)},tr(c.name));b.onclick=()=>{current=i;shell();get('work').focus()};nav.append(b)});render();
}
function card(...children){return el('section',{class:'card'},...children)}
function render(){
 const c=cases[current],r=record(),a=get('work');a.replaceChildren(el('h2',{},tr(c.name)));
 a.append(card(el('p',{class:'label'},t('학습자 초안','LEARNER DRAFT')),el('blockquote',{lang:'en'},c.draft)));
 const edits=card(el('h3',{},t('AI의 수정 제안','Proposed AI feedback')));edits.classList.add('suggest');c.suggestions.forEach(([id,txt],i)=>{if(c.suggestions.length>1)edits.append(el('p',{class:'label'},t('제안 ','Suggestion ')+(i+1)));edits.append(el('blockquote',{lang:'en'},txt))});a.append(edits);
 const ev=card(el('h3',{},t('근거 자료','Evidence file')),el('p',{class:'compact'},t('자료를 열어 읽은 후 판단에 사용한 자료를 표시하세요.','Open the cards and mark the evidence you used.')));
 c.evidence.forEach(([id,ko,en,body])=>{const check=el('input',{type:'checkbox'});check.checked=r.used.includes(id);const detail=el('details',{},el('summary',{},t(ko,en)),el('p',{lang:'en',class:'evi'},body),el('label',{class:'check'},check,' '+t('판단에 사용함','Used for my judgment')));detail.ontoggle=()=>{if(detail.open&&!r.seen.includes(id))r.seen.push(id)};check.onchange=()=>{if(!r.seen.includes(id))r.seen.push(id);r.used=r.used.filter(v=>v!==id);if(check.checked)r.used.push(id);invalidate()};ev.append(detail)});a.append(ev);
 const form=card(el('h3',{},t('나의 판단과 수정','My judgment and revision')));a.append(form);
 const fields=[];c.suggestions.forEach(([id],i)=>{const sel=el('select',{id:'choice-'+id},el('option',{value:''},t('선택하세요','Choose a decision')));decisions.forEach((d,j)=>sel.append(el('option',{value:d},tr(labels[j]))));sel.value=r.choices[id]||'';sel.onchange=()=>{r.choices[id]=sel.value;invalidate()};const why=el('textarea',{id:'why-'+id,rows:'2'});why.value=r.notes[id]||'';why.oninput=()=>{r.notes[id]=why.value;invalidate()};fields.push(sel,why);form.append(el('div',{class:'row'},el('label',{for:sel.id},(c.suggestions.length>1?t('제안 ','Suggestion ')+(i+1)+' · ':'')+t('판단','Decision')),sel,el('label',{for:why.id},(c.suggestions.length>1?t('제안 ','Suggestion ')+(i+1)+' · ':'')+t('근거와 판단 이유','Evidence and reasoning')),why))});
 const rev=el('textarea',{id:'revision',lang:'en',rows:'3'});rev.value=r.revision;rev.oninput=()=>{r.revision=rev.value;invalidate()};fields.push(rev);form.append(el('div',{class:'row'},el('label',{for:'revision'},t('나의 최종 영어 문장','My final English revision')),rev));
 const b=el('button',{class:'primary'},t('판단 마치고 해설 보기','Finish and view commentary'));const msg=el('span',{id:'feedback',role:'status'});form.append(el('div',{class:'actions'},b,msg));
 function invalidate(){for(const field of fields){field.removeAttribute('aria-invalid');field.removeAttribute('aria-describedby')}r.review=false;const old=get('teacher');if(old)old.remove();msg.textContent=''}
 b.onclick=()=>{const missing=fields.find(f=>!f.value.trim());if(missing){missing.setAttribute('aria-invalid','true');missing.setAttribute('aria-describedby','feedback');msg.textContent=t('판단, 이유, 최종 문장을 모두 작성해 주세요.','Complete each decision, explanation, and final revision.');missing.focus();return}r.review=true;showNote(true)};
 function showNote(focus){if(get('teacher'))return;const box=card(el('h3',{},t('교수자 해설','Instructor commentary')),el('p',{},tr(c.note)),el('p',{class:'label'},t('가능한 수정 예시','ONE POSSIBLE REVISION')),el('p',{class:'model',lang:'en'},c.model));box.id='teacher';box.tabIndex=-1;box.classList.add('note');a.append(box);if(focus)box.focus()}
 if(r.review)showNote(false)
}
function csv(){const rows=[['case_id','suggestion_id','proposed_edit','decision','rationale','opened_evidence_ids','used_evidence_ids','final_revision','commentary_unlocked']];for(const c of cases){const r=records.get(c.id);if(!r)continue;const active=r.seen.length||r.used.length||r.revision||Object.values(r.choices).some(Boolean)||Object.values(r.notes).some(Boolean);if(!active)continue;for(const [id,s] of c.suggestions)rows.push([c.id,id,s,r.choices[id]||'',r.notes[id]||'',r.seen.join('|'),r.used.join('|'),r.revision,r.review?'yes':'no'])}if(rows.length===1){put('export-status',t('근거 자료를 열거나 판단을 작성하면 기록을 내려받을 수 있습니다.','Open an evidence card or enter a response before downloading your record.'));return}put('export-status',t('CSV 파일을 준비했습니다.','Your CSV is ready.'));const quote=x=>{let v=String(x);if(/^[\s]*[=+@-]/.test(v))v="'"+v;return '"'+v.replaceAll('"','""')+'"'};const file=new Blob(['\uFEFF',rows.map(row=>row.map(quote).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'});const u=URL.createObjectURL(file);const link=el('a',{href:u,download:'feedback-judgments.csv'});document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
get('lang').onclick=()=>{english=!english;shell()};get('export').onclick=csv;shell();
