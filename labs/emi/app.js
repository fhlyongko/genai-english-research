"use strict";
const ui = {
 en:{skip:"Skip to practicum",hub:"Project collection",kicker:"ENGLISH-MEDIUM INSTRUCTION",title:"Multilingual participation in EMI",lead:"Read a group discussion, annotate the language students draw on, and trace how a peer takes up an idea.",scene:"The classroom scene",context:"In a fictional university economics seminar taught in English, three peers discuss opportunity cost. The group must explain a student's decision to attend a free lecture instead of working a paid shift.",guide:"How to code this exchange",method:"Treat one speaker turn as the coding unit. Check as many codes as the turn supports, or choose “No focal code.” Copy an exact span from the original turn and explain your interpretation. Read adjacent turns for context. Coding a single exchange cannot establish learning gains.",privacy:"All dialogue and instructor notes were written for this practicum. Input stays in this tab and clears on reload. Download your coding record before leaving.",transcript:"Seminar transcript",instruction:"Select a turn to annotate. Original multilingual wording is preserved in both interface languages.",annotation:"Your annotation",codes:"Choose applicable codes",quote:"Exact quotation from the selected turn",memo:"Interpretation and limits of the evidence",save:"Save and compare",record:"Your coding record",export:"Download CSV",none:"No focal code",noneDesc:"None of the four definitions fits this turn.",reference:"Instructor interpretation",saved:"Saved. Compare your reasoning with the interpretation below.",invalid:"Select a code, copy an exact quotation from the turn, and enter a short interpretation.",draft:"Draft changes stay in this tab. Save to include them in your CSV.",notes:"Turn notes",gloss:"Reading aid",matches:"Overlap",yours:"Your codes",model:"Instructor codes",progress:"turns saved",speaker:"Speaker",prev:"Previous turn",next:"Next turn",navigate:"Navigate transcript turns",recordnote:"The CSV contains the last saved version of each annotation. Download it before closing or reloading this tab.",complete:"Saved"},
 ko:{skip:"코딩 실습으로 이동",hub:"프로젝트 모음",kicker:"영어 매개 전공 수업",title:"EMI 수업에서의 다언어 참여",lead:"소그룹 토론을 읽고, 학생들이 활용한 언어 자원과 동료의 생각을 이어 간 대목에 코드를 붙여 보세요.",scene:"수업 상황",context:"영어로 진행되는 가상의 대학 경제학 세미나입니다. 세 학생은 유급 근무 대신 무료 강연을 선택한 학생의 사례로 기회비용을 설명합니다.",guide:"실습 방법",method:"화자 한 명의 발언 한 차례를 코딩 단위로 삼습니다. 해당하는 코드를 모두 선택하거나 ‘해당 코드 없음’을 고르세요. 원문에서 근거 구절을 그대로 옮기고 해석을 적습니다. 앞뒤 발화도 함께 읽어 보세요. 이 짧은 대화만으로 학습 향상을 판단하기는 어렵습니다.",privacy:"모든 발화와 해설은 실습을 위해 창작했습니다. 입력 내용은 현재 탭에만 유지되며 새로고침하면 지워집니다. 종료 전 코딩 기록을 내려받으세요.",transcript:"세미나 대화",instruction:"코딩할 발화를 선택하세요. 화면 언어를 바꾸어도 원문의 다언어 표현은 그대로 유지됩니다.",annotation:"나의 코딩",codes:"해당하는 코드 선택",quote:"선택한 발화에서 그대로 옮긴 근거 구절",memo:"내 해석과 근거의 한계",save:"저장하고 해설 비교",record:"나의 코딩 기록",export:"CSV 내려받기",none:"해당 코드 없음",noneDesc:"네 코드의 정의에 해당하는 표현을 찾기 어렵습니다.",reference:"교수자의 해석 예시",saved:"저장했습니다. 아래 예시와 판단 근거를 비교해 보세요.",invalid:"코드를 선택하고, 원문의 근거 구절을 그대로 옮긴 뒤 짧은 해석을 적어 주세요.",draft:"현재 탭에 초안을 보관합니다. CSV에 포함하려면 저장하세요.",notes:"발화별 해설",gloss:"이해를 돕는 풀이",matches:"공통 코드",yours:"나의 코드",model:"해설의 코드",progress:"개 발화 저장",speaker:"화자",prev:"이전 발화",next:"다음 발화",navigate:"앞뒤 발화로 이동",recordnote:"CSV에는 발화별로 마지막으로 저장한 내용이 담깁니다. 탭을 닫거나 새로고침하기 전에 내려받으세요.",complete:"저장됨"}
};
const codes = [
 {id:"CON",en:["Concept explanation","Defines a concept or distinguishes it from a related idea."],ko:["개념 설명","개념을 정의하거나 관련 개념과 구별합니다."]},
 {id:"MLR",en:["Multilingual resource","Uses or explicitly relates expressions across languages to develop a disciplinary meaning."],ko:["다언어 자원 활용","서로 다른 언어의 표현을 사용하거나 연결해 전공 개념의 의미를 구성합니다."]},
 {id:"UPT",en:["Peer uptake","Reuses, extends, questions, or revises a specific idea in an earlier peer turn."],ko:["동료 발언 이어가기","앞선 동료의 구체적인 생각을 다시 쓰거나 확장·질문·수정합니다."]},
 {id:"APP",en:["Application to the case","Maps the concept to a concrete choice, alternative, or consequence in the case."],ko:["사례 적용","개념을 사례 속 선택, 대안 또는 결과에 연결합니다."]}
];
const turns = [
 {name:"Ari",text:"Let's start with the example on the slide. Who wants to go first?",refs:["NONE"],en:["Ari invites someone to begin.","This turn organizes participation. The invitation could matter for access to the floor, but none of the four focal definitions captures that function."],ko:["아리는 사례 토론을 시작할 사람을 찾습니다.","참여 순서를 조정하는 발화입니다. 발언권을 여는 기능은 있으나, 이 실습의 네 코드에는 해당하지 않습니다."]},
 {name:"Mina",text:"기회비용 … the thing we give up? For the free lecture, she gives up the pay from her shift.",refs:["MLR","APP"],en:["Mina pairs the Korean term for opportunity cost with a tentative English gloss.","The Korean term and tentative English gloss jointly frame the problem. Foregone pay applies it to the case. CON is also defensible if provisional definitions count in your protocol. The wording does not yet specify the next-best alternative."],ko:["미나는 한국어 경제학 용어 ‘기회비용’을 영어로 풀어 보려 합니다.","한국어 용어와 잠정적인 영어 풀이로 문제를 제시하고, 포기한 임금에 개념을 적용합니다. 잠정적 정의도 인정하는 코딩 규칙이라면 CON도 가능합니다. 이 발화는 아직 차선의 대안을 특정하지 않습니다."]},
 {name:"Lin",text:"你说的是放弃的那个选择？ You mean the option she gives up, Mina? If she could also study, do we count both the shift and studying?",refs:["MLR","UPT","APP"],en:["The Mandarin question asks whether Mina means the option given up.","Lin revoices Mina's proposal in Mandarin and English, then introduces studying as another option. The question exposes a boundary problem. It does not yet resolve how to select the relevant alternative."],ko:["중국어 질문은 미나가 포기한 선택지를 뜻하는지 확인합니다.","린은 미나의 생각을 중국어와 영어로 다시 말하고 공부라는 대안을 추가합니다. 질문으로 개념의 적용 범위를 드러내지만, 어떤 대안을 계산에 넣을지는 아직 해결하지 않습니다."]},
 {name:"Ari",text:"Not both. It's the value of the next-best alternative. If the shift was her next choice, use the value of that shift.",refs:["CON","UPT","APP"],en:["Ari responds to Lin's question about counting two alternatives.","“Not both” takes up Lin's question. The definition narrows the alternative set, and the conditional example maps it to the paid shift. The conditional matters because we do not know her preferences."],ko:["아리는 두 대안을 모두 포함할지 묻는 린의 질문에 답합니다.","‘Not both’가 린의 질문을 받습니다. 차선 대안의 가치라는 정의를 제시하고, 조건을 붙여 유급 근무 사례에 적용합니다. 학생의 선호를 모르기 때문에 이 조건이 중요합니다."]},
 {name:"Mina",text:"So 차선, the next-best one. If studying mattered more to her than the shift, then the pay wouldn't be the right measure.",refs:["MLR","UPT","APP"],en:["차선 refers here to the next-best option.","Mina links Ari's phrase with 차선 and tests it by changing the preference ordering. This shows a local contribution to reasoning. Whether Mina retains the concept later would require other evidence."],ko:["이 맥락에서 ‘차선’은 두 번째로 선호하는 선택지를 가리킵니다.","미나는 아리의 표현을 ‘차선’과 연결하고 선호 순서를 바꾸어 사례를 검토합니다. 이 순간의 추론은 관찰할 수 있지만 이후에도 개념을 기억하는지는 추가 자료가 필요합니다."]},
 {name:"Lin",text:"I'll write that as a condition: if the shift is the next-best option, foregone pay can represent its value in our example.",refs:["UPT","APP"],en:["Lin proposes wording for the group's example.","Lin incorporates the group's condition in a proposed written answer. The utterance supports a claim about planned wording. Seeing what was actually submitted would require the written artifact."],ko:["린은 모둠 답안에 넣을 조건문을 제안합니다.","앞서 논의한 조건을 사례 답안에 반영합니다. 이 발화는 무엇을 쓰려 했는지 보여줍니다. 실제 제출 문장을 확인하려면 별도의 산출물이 필요합니다."]}
];
let lang = new URLSearchParams(location.search).get("lang") === "ko" ? "ko" : "en";
let active = 0;
const entries = turns.map(() => ({codes:[],quote:"",memo:"",saved:null}));
const $ = id => document.getElementById(id);
const t = key => ui[lang][key];
function tag(el, value, cls) {
 const n = document.createElement(el);
 n.textContent = value;
 if (cls) n.className = cls;
 return n;
}
function setStatus(msg) {$("status").textContent = msg;}
function titleCode(id) {
 if (id === "NONE") return t("none");
 const code = codes.find(item => item.id === id);
 return code[lang][0];
}
function selectTurn(index) {
 active = index;
 render();
 $("turnid").setAttribute("tabindex", "-1");
 $("turnid").focus();
}
function originalUtterance(turn, element, cls) {
 const node = tag(element, "", cls);
 node.lang = "en";
 for (const part of turn.text.split(/([가-힣]+|[\u3400-\u9fff]+[？]?)/u)) {
  if (!part) continue;
  const span = tag("span", part);
  if (/^[가-힣]/u.test(part)) span.lang = "ko";
  if (/^[\u3400-\u9fff]/u.test(part)) span.lang = "zh-Hans";
  node.append(span);
 }
 return node;
}
function renderTurns() {
 const nodes = turns.map((turn, i) => {
  const b = tag("button", "", "turn");
  b.type = "button";
  b.setAttribute("aria-pressed", String(i === active));
  b.append(tag("span", "T" + (i+1) + " · " + turn.name + (entries[i].saved ? " · " + t("complete") : ""), "tag"), originalUtterance(turn, "span", "utter"));
  b.onclick = () => selectTurn(i);
  return b;
 });
 $("turns").replaceChildren(...nodes);
}
function renderComparison() {
 const entry = entries[active];
 const model = turns[active];
 const box = $("comparison");
 box.hidden = !entry.saved;
 if (box.hidden) return;
 const n = entry.saved;
 box.replaceChildren(tag("h3",t("reference")),tag("p",t("yours") + " · " + n.codes.map(titleCode).join(", ")),tag("p",t("model")+" · " +model.refs.map(titleCode).join(", ")),tag("p",model[lang][1]));
}
function touch() {
 $("comparison").hidden = true;
 setStatus(t("draft"));
}
function render() {
 document.documentElement.lang = lang;
 $('course-portal').search = '?lang=' + lang;
 $('course-portal').textContent = lang === 'ko' ? '로그인형 실습으로 이동 · 기록 저장 및 제출' : 'Open the signed-in lab to save and submit work';

 document.querySelectorAll("[data-t]").forEach(node => {node.textContent = t(node.dataset.t);});
 $("lang").textContent = lang === "en" ? "한국어" : "English";
 $("lang").lang = lang === "en" ? "ko" : "en";
 document.querySelectorAll('.back, footer a').forEach(link => {link.search = "?lang=" + lang;});
 document.querySelector(".turn-nav").setAttribute("aria-label", t("navigate"));
 $("prev").disabled = active === 0;
 $("next").disabled = active === turns.length - 1;
 const turn = turns[active], e = entries[active];
 $("amount").textContent = lang === "en" ? turns.length + " turns" : "발화 " + turns.length + "개";
 $("turnid").textContent = "T" + (active+1) + " · " + turn.name;
 $("current").replaceChildren(originalUtterance(turn, "p"),tag("p", t("gloss") + " · " + turn[lang][0], "gloss"));
 renderTurns();
 const opts = [...codes,{id:"NONE",[lang]:[t("none"), t("noneDesc")]}];
 $("opts").replaceChildren(...opts.map(code => {
  const lab = tag("label",""), box = document.createElement("input"), span = tag("span",code.id + " · " + code[lang][0]);
  box.type = "checkbox"; box.value = code.id; box.checked = e.codes.includes(code.id);
  box.onchange = () => {
   const prior = e.codes.filter(x => x !== code.id && !(box.checked && (code.id === "NONE" || x === "NONE")));
   e.codes = box.checked ? [...prior, code.id] : prior;
   $("opts").querySelectorAll("input").forEach(n => {n.checked = e.codes.includes(n.value);});
   touch();
  };
  span.append(tag("small",code[lang][1])); lab.append(box,span); return lab;
 }));
 $("quote").value = e.quote; $("memo").value = e.memo;
 const saved = entries.filter(item=>item.saved).length;
 $("count").textContent = lang === "en" ? saved + " of " + turns.length + " turns saved." : "전체 " + turns.length + "개 발화 중 " + saved + "개 저장";
 $("download").disabled = !saved;
 const dirty = e.saved && (e.saved.memo !== e.memo || e.saved.quote !== e.quote || e.codes.join(",") !== e.saved.codes.join(","));
 setStatus(dirty ? t("draft") : "");
 renderComparison();
 if (dirty) $("comparison").hidden = true;
}
$("prev").onclick = () => selectTurn(active - 1);
$("next").onclick = () => selectTurn(active + 1);
$("lang").onclick = () => {lang = lang === "en" ? "ko" : "en"; render();};
["quote","memo"].forEach(id => {$(id).oninput = () => {entries[active][id] = $(id).value; touch();};});
$("save").onclick = () => {
 const e = entries[active]; const quote = e.quote.trim();
 if (!e.codes.length || !quote || !turns[active].text.includes(quote) || !e.memo.trim()) {
  setStatus(t("invalid"));
  if (!e.codes.length) $("opts").querySelector("input").focus();
  else if (!quote || !turns[active].text.includes(quote)) $("quote").focus();
  else $("memo").focus();
  return;
 }
 e.quote = quote; e.memo = e.memo.trim(); e.saved = {codes:[...e.codes],quote:e.quote,memo:e.memo};
 render(); setStatus(t("saved"));
};
function csvCell(value) {
 const text = String(value);
 const safe = /^[\s]*[=+@-]/.test(text) ? "'" + text : text;
 return '"' + safe.replaceAll('"','""') + '"';
}
$("download").onclick = () => {
 const rows = [["material","turn","speaker","original_utterance","selected_codes","exact_evidence","analytic_memo","instructor_codes","instructor_note"]];
 entries.forEach((e,i) => {if (e.saved) rows.push(["fictional-practicum",i+1,turns[i].name,turns[i].text,e.saved.codes.join("|"),e.saved.quote,e.saved.memo,turns[i].refs.join("|"),turns[i][lang][1]]);});
 const blob = new Blob(["\uFEFF" + rows.map(r => r.map(csvCell).join(",")).join("\r\n")],{type:"text/csv;charset=utf-8"});
 const url = URL.createObjectURL(blob); const a = document.createElement("a");
 a.href = url; a.download = "emi-participation-coding.csv"; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
};
render();
