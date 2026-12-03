"use strict";
const official = {
  blueprint: "https://lor2.gadoe.org/gadoe/file/4feebd77-4a21-4788-a3ba-b6f50a71c876/1/GM_US_History_Blueprint.pdf",
  standards: "https://inspire.gadoe.org/user-files/08f5ac09-e19e-4f0d-bdb1-f9dbf9272b2a.pdf",
  guide: "https://files-backend.assets.thrillshare.com/documents/asset/uploaded_file/4638/Cch/dde91cae-802f-4a97-8ce3-6614a480e5a4/GM_USHist_StudyGuide.pdf?disposition=inline",
  testing: "https://www.gaexperienceonline.com/"
};
const eras = [
  ["Founding America","Colonization through the Constitution",1,5,16,"Colonial life, revolution and the rules of a new government."],
  ["A Nation Divided","New Republic through Reconstruction",6,10,20,"Expansion, slavery, Civil War and the fight over freedom."],
  ["Rapid Change","Industrialization, Reform, and Imperialism",11,14,16,"Railroads, industrial work, reform and overseas expansion."],
  ["A World Power","Establishment as a World Power",15,19,24,"Two world wars, the Great Depression and the New Deal."],
  ["Modern America","Post-World War II to the Present",20,23,24,"Cold War decisions, civil rights and a changing United States."]
];
const media = window.HISTORY_MEDIA || {};
const cases = window.HISTORY_CASES.sort((a,b)=>a.id-b.id);
const find = id => cases.find(c=>c.id===Number(id));
const stageLabels = ["Briefing","Investigate","Cite and write","EOC check"];
const root = document.querySelector("main");
const key = "history-evidence-v1";
const initial = () => ({cases:{},forms:{},retry:{}});
let storageAvailable = true;
let saved;
try { saved = JSON.parse(localStorage.getItem(key)) || initial(); } catch { saved=initial(); storageAvailable=false; }
let flash = null;
let examPage = 0;
function persist(){
  try {localStorage.setItem(key,JSON.stringify(saved));}
  catch {storageAvailable=false;document.querySelector(".footer span").textContent="This browser could not save your progress.";}
}
const checkRevision="classroom-v1";
const ticketRevision=id=>Number(id)===4?"yorktown-v2":checkRevision;
const previous=window.HISTORY_PREVIOUS_CHECKS;
function record(id){
  const state=saved.cases[id] ?? (saved.cases[id]={stage:0});
  if(!state.first&&state.exitRevision!==checkRevision)delete state.exitChoice;
  return state;
}
function individualTicket(id){
  const tickets=saved.tickets??={};
  const state=tickets[id]??(tickets[id]={});
  if(!state.first&&state.revision!==ticketRevision(id)){
    delete state.answer;
    delete state.reason;
    state.revision=ticketRevision(id);
  }
  return state;
}
function escapeHtml(value=""){return String(value).replace(/[&<>"']/g,x=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[x]));}
const e = escapeHtml;
function external(url,title){return `<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(title)}</a>`;}
function link(route,text,style=""){return `<a class="btn ${style}" href="#${route}">${e(text)}</a>`;}
const panel = html => `<section class="panel">${html}</section>`;
const head = (eyebrow,title,lead="",back="")=>`<div class="pagehead"><div class="wrap">${back}<p class="eyebrow">${e(eyebrow)}</p><h1>${e(title)}</h1>${lead?`<p class="lead">${e(lead)}</p>`:""}</div></div>`;
const section = html => `<div class="wrap section">${html}</div>`;
const routeCase = (id,stage=record(id).stage)=>`case/${id}/${stage}`;
const completed = ()=>cases.filter(c=>record(c.id).first).length;
const progress = (count,total,label)=>`<label>${e(label)}<progress class="progress" value="${count}" max="${total}"></progress></label>`;
function go(route){flash=null;if(location.hash===`#${route}`)render({focus:true});else location.hash=route;}
function announce(kind,message){flash={kind,message};}
function note(message,kind=""){return `<div class="note ${kind}" role="status">${message}</div>`;}
const eraArt=window.HISTORY_ERA_ART||[];
const visuals=window.HISTORY_VISUALS||{};
const caseImages=window.HISTORY_SOURCE_IMAGES||{};
const illustration=art=>`media/illustrated-${art.image}.webp`;
function overview(){
  const next=cases.find(c=>record(c.id).stage>0&&!record(c.id).first)||cases.find(c=>!record(c.id).first);
  const group=groupNext();
  return `<div class="hero history-hero"><div class="wrap"><p class="eyebrow">Georgia Milestones U.S. History EOC review</p><h1>History leaves evidence.</h1><p>Follow the clues in real maps, photographs, speeches and letters. Then try a fresh EOC-style question on your own.</p><div class="actions">${link(group?`group/${group.id}`:"groups",group?"Resume group session":"Start a group session")}${next?link(routeCase(next.id),record(next.id).stage?"Resume solo review":"Start solo review","alt"):""}${link("exam/diagnostic","Take the quick diagnostic","alt")}</div></div></div>`+section(`<div class="section-head"><div><h2>Choose an era</h2><p>The percentages show how Georgia weights each era on the EOC.</p></div></div><div class="grid era-grid">${eras.map((era,i)=>{
    const art=eraArt[i],done=cases.filter(c=>c.id>=era[2]&&c.id<=era[3]&&record(c.id).first).length,total=era[3]-era[2]+1;
    return `<a class="card era-card" data-theme="${art.accent}" href="#era/${i}"><div class="card-picture"><img src="${illustration(art)}" alt="" ${i>1?'loading="lazy"':''} width="820" height="547"><span class="era-dates">${e(art.dates)}</span></div><div class="info"><div class="era-card-meta"><span>${e(art.lens)}</span><span aria-label="${era[4]} percent of EOC points">${era[4]}%</span></div><h3>${era[0]}</h3><p>${era[5]}</p><div class="line">${done} of ${total} checks completed</div></div></a>`;
  }).join("")}</div>`);
}
function eraPage(index){
  const era=eras[index]; if(!era)return missing();
  const art=eraArt[index],list=cases.filter(c=>c.id>=era[2]&&c.id<=era[3]),first=list.find(c=>!record(c.id).first);
  const banner=`<div class="era-banner" data-theme="${art.accent}"><div class="wrap era-banner-grid"><div><a class="breadcrumb" href="#home">All eras</a><div class="eyebrow">${era[4]}% of EOC points · ${e(art.dates)}</div><h1>${era[0]}</h1><p>${era[1]}</p></div><img src="${illustration(art)}" alt="" width="820" height="547"></div></div>`;
  return banner+section(`<section class="era-orientation" data-theme="${art.accent}"><h2>What to look for in this era</h2><ol>${art.guide.map((line,i)=>`<li><span aria-hidden="true">${i+1}</span>${e(line)}</li>`).join("")}</ol></section><div class="layout"><div>${panel(`<h2>Investigations</h2><ul class="rows">${list.map(c=>`<li class="row"><div><a href="#${routeCase(c.id)}">${e(c.title)}</a><br><small class="muted">SSUSH${c.id} · ${e(c.question)}</small></div><span class="tag">${record(c.id).first?"Check complete":record(c.id).stage?"In progress":"Ready to start"}</span><a href="#group/${c.id}">Run as a group</a></li>`).join("")}</ul>`)}</div><aside>${panel(`<h3>Era progress</h3>${progress(list.filter(c=>record(c.id).first).length,list.length,"Checks completed")}${first?`<div class="actions">${link(routeCase(first.id),"Next investigation")}</div>`:""}`)}</aside></div>`);
}
function groupNext(){
  const entry=Object.entries(saved.groups||{}).find(([,state])=>!state.complete&&(state.stage||state.prediction));
  return entry?find(entry[0]):null;
}
function blackboard(c,{mode="teach",clue="",selected,wrong="",open=false,vote,discussed=false}={}){
  const visual=visuals[c.id],prompt=window.HISTORY_BOARD_PROMPTS?.[c.id];
  if(!visual||!prompt)return "";
  const [think,option1,option2,explanation,lookFor]=prompt;
  const study=`<div class="chalk-steps ${visual.kind}" role="group" aria-label="Explore the visual one idea at a time">${visual.steps.map(([title],i)=>`<button type="button" data-chalk-step="${i}" aria-pressed="${i===0}"><span aria-hidden="true">${visual.kind==="sequence"?i+1:"ABC"[i]}</span>${e(title)}</button>`).join("")}</div>
  ${visual.steps.map(([title,copy],i)=>`<div class="chalk-detail" data-chalk-detail="${i}" ${i!==0?"hidden":""}><strong>${e(title)}</strong><p>${e(copy)}</p></div>`).join("")}`;
  const writing=mode==="cite";
  const group=mode==="discussion";
  const lesson=mode==="teach";
  const voted=Number.isInteger(vote);
  const reasoning=`<details class="chalk-reveal" ${group&&!discussed?"hidden":""}><summary>Reveal the reasoning</summary><p>${e(explanation)}</p></details>`;
  const how=`<p class="chalk-question">${e(think)}</p>`;
  const title=writing?"Connect the claim to a line":group?"Compare the explanations":visual.title;
  const pair=c.id%2?[option2,option1]:[option1,option2];
  const discussion=`<p>Read both interpretations now. After hearing the evidence for A and B, choose which one the source supports better.</p>${how}<div class="chalk-debate" role="group" aria-label="Choose an explanation">${pair.map((claim,i)=>`<button type="button" id="debate-${i}" data-chalk-pick="${i}" data-chalk-case="${c.id}" aria-pressed="${vote===i}"><span aria-hidden="true">${"AB"[i]}</span>${e(claim)}</button>`).join("")}</div><p class="chalk-picked" ${voted?"":"hidden"}>Record your evidence and the strongest argument for the other side. You can compare your reasoning after the discussion checkpoint.</p>${reasoning}`;
  const example=c.writing.evidence[0];
  const evidence=`<div class="chalk-evidence"><div><b>${Number.isInteger(selected)?`You chose Line ${selected+1}`:"Choose a line to cite"}</b><p>${e(Number.isInteger(selected)?c.source.lines[selected]:"Read the numbered lines and pick one detail that supports your point.")}</p></div><div><b>What your explanation needs</b><p>${e(lookFor)}</p></div></div><p class="chalk-question">Say why the detail matters in your own words. Then check your revised response.</p><details class="chalk-reveal"><summary>See a worked citation</summary><p><b>Claim.</b> ${e(c.writing.claim)}</p><p><b>Line ${example+1}.</b> ${e(c.source.lines[example])}</p><p><b>Reasoning.</b> ${e(c.writing.reason)}</p></details><button type="button" class="btn alt compact chalk-return" data-chalk-source>Back to source lines</button>`;
  const body=group?discussion:writing?evidence:`${wrong?`<p class="chalk-miss"><b>Your choice</b> ${e(wrong)}</p>`:""}${clue?`<p class="chalk-miss"><b>What to reconsider</b> ${e(clue)}</p>`:""}${study}${how}${reasoning}`;
  const content=`<div class="chalk-surface"><h3>${e(title)}</h3>${body}</div>`;
  if(lesson)return `<section class="history-board visual-brief" aria-label="Teaching blackboard">${content}</section>`;
  return `<details class="history-board chalk-fold ${group?"chalk-group":""}" ${open||voted?"open":""}><summary>${writing?"Blackboard · How to cite this source":group?"Blackboard · Get everyone talking":"Show me why · Blackboard"}</summary>${content}</details>`;
}
function sourceImage(c){
  const image=caseImages[c.id];if(!image)return "";
  return `<figure class="original-source"><img src="media/${e(image.file)}" alt="${e(image.alt)}" loading="lazy"><figcaption>${e(image.caption)} ${external(image.url,"Open a larger view")}</figcaption></figure>`;
}
function casePage(id,request){
  const c=find(id); if(!c)return missing();
  const r=record(id);
  const unlocked=Math.min(r.stage,r.first||writingCurrent(r)?3:2);
  const stage=Math.max(0,Math.min(Number.isFinite(request)?request:unlocked,unlocked));
  const index=eras.findIndex(era=>c.id>=era[2]&&c.id<=era[3]);
  const rail=`<nav class="stage-nav" aria-label="Investigation steps">${stageLabels.map((label,i)=>i===stage?`<span aria-current="step">${i+1}. ${label}</span>`:i<=unlocked?`<a href="#${routeCase(c.id,i)}">${i+1}. ${label}</a>`:`<span>${i+1}. ${label}</span>`).join("")}</nav>`;
  if(stage===3&&!r.first)return head(`Independent practice · SSUSH${id}`,"Apply it on your own","Use only the new information in this question.",'<a class="breadcrumb" href="#home">Investigations</a>')+section(`<div class="reading">${exitCheck(c,r)}</div>`);
  return head(`Investigation · SSUSH${id}`,c.title,c.question,`<a class="breadcrumb" href="#era/${index}">${eras[index][0]}</a>`)+section(`${rail}<div class="layout"><div>${[briefing,investigate,writing,exitCheck][stage](c,r)}</div><aside>${panel(`<h3>Investigation question</h3><p>${e(c.question)}</p><p class="muted">Keep this question in mind as you read and write.</p>`)}${panel(`<h3>Source and standards</h3><p>${external(c.source.url,c.source.title)}</p><details><summary>What this standard covers</summary><ul>${c.elements.map(([letter,copy])=>`<li><b>SSUSH${c.id}${e(letter)}</b> ${e(copy)}</li>`).join("")}</ul></details>`)}</aside></div>`);
}
function caseBrief(c,{group=false,practice=true}={}){
  const brief=window.HISTORY_CASE_BRIEFS[c.id];
  return `<details class="context-brief"><summary>${group?"Context Connector: Open Case File Brief":"Open Case File Brief"}</summary>
    <p><b>This investigation.</b> ${e(brief.focus)}</p>
    <ul>${brief.connections.map(point=>`<li><b>${e(point.label)}.</b> ${e(point.text)}</li>`).join("")}</ul>
    ${practice?`<p><b>Optional EOC practice after this case.</b> These are online tests you can take after finishing the case.</p>
    <ul><li><a href="#exam/a">Open Form A</a> · ${e(brief.practiceTargets[0])}</li><li><a href="#exam/b">Open Form B</a> · ${e(brief.practiceTargets[1])}</li></ul>`:""}</details>`;
}
function briefing(c,r){
  const asset=media[c.id];
  let player="";
  if(asset?.video)player=mediaFigure(asset);
  else if(asset?.audio)player=`<div><p><b>Listen to the briefing</b></p><audio controls preload="metadata" aria-label="Listen to the briefing" src="${e(asset.audio)}"></audio></div>`;
  const teachingVisual=asset?.video?player+blackboard(c):sourceImage(c)+blackboard(c)+player;
  return panel(`<h2>Get the story</h2><p><b>${e(c.hook)}</b></p>${teachingVisual}${caseBrief(c)}${c.media?`<p>${external(c.media.url,c.media.title)} <span class="muted">· ${e(c.media.kind==="video"?"Archive video":c.media.kind==="audio"?"Archive audio":"Archive source")}</span></p>`:""}<div class="note"><h3>What you need to know</h3>${c.teach.map(x=>`<p>${e(x)}</p>`).join("")}</div><details><summary>Review the key facts for SSUSH${c.id}</summary><ul>${c.elements.map(([,v])=>`<li>${e(v)}</li>`).join("")}</ul></details><div class="actions"><button class="btn" data-act="advance" data-id="${c.id}" data-stage="1">Investigate the source</button></div>`);
}
function mediaFigure(asset){
  const chapters=asset.chapters?.length?`<details class="film-chapters"><summary>Jump to a film chapter</summary><div class="actions">${asset.chapters.map(({title,start})=>`<button class="btn alt compact" type="button" data-film-time="${start}">${e(title)}</button>`).join("")}</div><p class="muted" role="status" hidden></p></details>`:"";
  return `<figure class="media"><video controls playsinline preload="metadata" poster="${e(asset.poster)}" aria-label="${e(asset.title)}"><source src="${e(asset.video)}" type="video/mp4"><track kind="captions" srclang="en" label="English" src="${e(asset.captions)}" default></video><figcaption>${e(asset.title)} · ${e(asset.credit||"Original narrated animation")}</figcaption>${chapters}<details><summary>Read the film transcript</summary>${asset.script.map(line=>`<p>${e(line)}</p>`).join("")}</details></figure>`;
}
function sourceLines(c,selected=null,interactive=false){
  return `<div class="evidence-box"><h3>${e(c.source.title)}</h3><p class="muted">${e(c.source.label)}</p><div class="choices">${c.source.lines.map((line,i)=>interactive?`<button class="source-line" type="button" id="sentence-${i}" data-act="cite" data-id="${c.id}" data-index="${i}" aria-pressed="${selected===i}"><b>Line ${i+1}</b><span>${selected===i?`<mark>${e(line)}</mark>`:e(line)}</span></button>`:`<div class="source-line"><b>Line ${i+1}</b><span>${e(line)}</span></div>`).join("")}</div></div>`;
}
function choices(q,id,action,selected=null){
  return `<div class="choices">${q.choices.map((x,i)=>`<button id="choice-${i}" type="button" class="choice" data-act="${action}" data-id="${id}" data-index="${i}" aria-pressed="${selected===i}"><b>${"ABCD"[i]}</b><span>${e(x)}</span></button>`).join("")}</div>`;
}
function feedbackAudio(path){return path?`<audio controls preload="none" aria-label="Listen to the feedback" src="${e(path)}"></audio>`:"";}
function investigate(c,r){
  const q=c.check;
  const done=r.guided===q.answer;
  const feedback=done?note(`<strong>Correct.</strong> ${e(q.why)}${feedbackAudio(media[c.id]?.guided?.[q.answer])}`,"good"):Number.isInteger(r.guided)?note(`<strong>Try again.</strong> ${e(q.hints[r.guided])}${feedbackAudio(media[c.id]?.guided?.[r.guided])}`,"bad"):"";
  const help=Number.isInteger(r.guided)&&!done?blackboard(c,{mode:"feedback",wrong:q.choices[r.guided],clue:q.hints[r.guided],open:r.guideMisses>=2}):"";
  return panel(`<h2>Investigate the source</h2><p>${e(c.hook)}</p>${sourceImage(c)}${sourceLines(c)}<h3>${e(q.stem)}</h3>${choices(q,c.id,"guide",r.guided)}${feedback}${help}${done?`<div class="actions"><button class="btn" data-act="advance" data-id="${c.id}" data-stage="2">Cite and write</button></div>`:""}`);
}
function norm(x){return String(x).toLowerCase().normalize("NFKD").replace(/[‘’]/g,"'").replace(/[^a-z0-9\s'-]/g," ").replace(/\s+/g," ").trim();}
function evaluateWriting(c,draft,citation,reason){
  const prose=norm(draft);
  const reference=Number.isInteger(citation)&&new RegExp("\\b(?:line|sentence)\\s+"+(citation+1)+"\\b","i").test(draft);
  const terms=c.writing.terms.every(group=>group.some(term=>prose.includes(norm(term))));
  const explanation=norm(reason);
  return {length:prose.split(" ").filter(Boolean).length>=24,citation:c.writing.evidence.includes(citation),reference,terms,reason:explanation.split(" ").filter(Boolean).length>=6&&prose.includes(explanation),cue:/\b(because|so|therefore|shows?|meant|meant that|supports?|led|allowed|prevented|helped|made|enabled|contributed|resulted)\b/i.test(reason)};
}
function writingCurrent(r){
  return !!r.writing?.passed&&r.writing.paragraph===(r.draft||"").trim()&&r.writing.reason===(r.reason||"").trim()&&r.writing.source?.index===r.citation;
}
function writing(c,r){
  const w=c.writing;
  const result=r.writing;
  const revised=result?.passed&&!writingCurrent(r);
  return panel(`<h2>Make your case</h2><p><strong>${e(w.prompt)}</strong></p><p>Tap a source line to cite it. Refer to it as <b>Line 1</b>, <b>Line 2</b>, and so on. Explain how the evidence supports your claim.</p>
  <form id="writing-form" data-id="${c.id}"><label class="form-label" for="draft">Your paragraph</label><textarea id="draft" name="draft" maxlength="4000" spellcheck="true" placeholder="State your claim, cite a line and explain the link.">${e(r.draft||"")}</textarea>
  <label class="form-label" for="reason">Which sentence in your paragraph explains the link?</label><input id="reason" class="select" maxlength="800" name="reason" aria-describedby="reason-help" value="${e(r.reason||"")}" placeholder="Paste or type that sentence here."><p id="reason-help" class="muted">Copy one sentence from your paragraph. Keep the wording the same so the check can find it.</p>
  ${Number.isInteger(r.citation)?`<div class="note"><strong>Citing Line ${r.citation+1}.</strong> ${e(c.source.lines[r.citation])} <button type="button" class="btn alt compact" data-act="uncite" data-id="${c.id}">Remove citation</button></div>`:`<p class="note">Choose a line below to add your citation.</p>`}
  ${sourceLines(c,r.citation,true)}<button class="btn" type="submit">Check my paragraph</button></form>
  ${result?`<div id="writing-feedback" class="note ${result.passed&&!revised?"good":"bad"}" role="status"><strong>${revised?"Draft changed. Check your paragraph again.":result.passed?"Paragraph submitted.":(result.checks&&!result.checks.citation)?"Check your citation.":"Revise your paragraph."}</strong><p>These checks flag evidence selection, source references and explanation cues. Use the rubric to judge whether the argument holds up.</p><ul>${result.comments.map(x=>`<li>${e(x)}</li>`).join("")}</ul></div><details><summary>Read the model response and rubric</summary><p>${e(w.claim)} Line ${w.evidence[0]+1} gives evidence for this claim. ${e(w.reason)}</p><p><b>Check the reasoning.</b> Is your claim specific? Does your chosen line actually support it? Does your last sentence explain the connection?</p></details>`:""}
  ${blackboard(c,{mode:"cite",selected:r.citation,open:!!result&&!result.passed&&r.citationMisses>=2})}
  ${writingCurrent(r)||r.first?`<div class="actions"><button class="btn" data-act="advance" data-id="${c.id}" data-stage="3">${r.first?"View your independent EOC check":"Try the independent EOC check"}</button></div>`:""}`);
}
function exitCheck(c,r){
  const q=r.first&&!r.first.revision?(previous?.exit[c.id]||exitItems[c.id]):exitItems[c.id];
  if(!q)return panel(`<h2>Independent check</h2><p>This check is unavailable.</p>`);
  const next=cases.find(x=>x.id>c.id&&!record(x.id).first)||cases.find(x=>!record(x.id).first);
  if(r.first){
    return panel(`<h2>Independent check</h2><p>${e(q.stem)}</p>${note(`<strong>${r.first.correct?"Correct.":"Your first answer missed this skill."}</strong> ${e(q.why)}`,r.first.correct?"good":"bad")}${!r.first.correct?blackboard(c,{mode:"feedback",wrong:q.choices[r.first.answer],clue:q.hints?.[r.first.answer]||q.why}):""}<div class="actions">${!r.first.correct?link(`retry/${c.id}`,"Practice this skill"):""}${next?link(routeCase(next.id),"Next investigation",r.first.correct?"":"alt"):link("practice","Go to mixed practice")}${link("progress","My progress","alt")}</div>`);
  }
  return panel(`<h2>Independent check</h2><p>${e(q.stem)}</p>${choices(q,c.id,"exit-choice",r.exitChoice)}<button class="btn" data-act="exit-submit" data-id="${c.id}" ${Number.isInteger(r.exitChoice)?"":"disabled"}>Submit answer</button>`);
}
function retryPage(id){
  const c=find(id); if(!c)return missing();
  const state=saved.retry[id]||{};
  const q=retryItems[id];
  return head(`Revisit · SSUSH${id}`,"Practice this skill",c.question,`<a class="breadcrumb" href="#progress">My progress</a>`)+section(`<div class="reading">${panel(`<h2>Try a new example</h2><p>${e(q.stem)}</p>${choices(q,id,"retry-choice",state.answer)}${Number.isInteger(state.answer)?note(`<strong>${state.answer===q.answer?"Correct.":"Try again."}</strong> ${e(state.answer===q.answer?q.why:q.hints?.[state.answer]||"Compare your choice with the specific event and effect in the question.")}`,state.answer===q.answer?"good":"bad"):""}${Number.isInteger(state.answer)&&state.answer!==q.answer?blackboard(c,{mode:"feedback",wrong:q.choices[state.answer],clue:q.hints?.[state.answer]||q.why,open:state.misses>=2}):""}${state.mastered?`<div class="actions">${link("practice","Return to practice")}${link("progress","View progress","alt")}</div>`:""}`)}</div>`);
}
const exitItems=window.HISTORY_EXTRAS.exit;
const retryItems=window.HISTORY_EXTRAS.retry;
const makeBase=i=>cases.map(c=>({...c.practice[i],id:`${i?"b":"a"}${c.id}`,skill:c.id,type:"single",points:1}));
function formItems(base,extras){
  return [...base,...extras].sort((a,b)=>a.skill-b.skill);
}
const forms={
  diagnostic:{title:"Quick diagnostic",items:window.HISTORY_EXTRAS.diagnostic},
  a:{title:"Independent practice · Form A",items:formItems(makeBase(0),window.HISTORY_EXTRAS.a)},
  b:{title:"Independent practice · Form B",items:formItems(makeBase(1),window.HISTORY_EXTRAS.b)}
};
function mixedPage(){
  return head("Georgia Milestones preparation","Practice for the EOC","Start with the diagnostic or take a full practice form.")+section(`<div class="grid">${Object.entries(forms).map(([id,form])=>panel(`<h2>${e(form.title)}</h2><p>${form.items.length} questions · ${form.items.reduce((n,q)=>n+q.points,0)} points</p><p>${id==="diagnostic"?"A short set covering all five categories. Use your results to choose an investigation.":"A blueprint-weighted practice form with new source and scenario questions."}</p><div class="actions">${link(`exam/${id}`,saved.forms[id]?.result?"View results":saved.forms[id]?"Resume practice":"Start practice")}</div>`)).join("")}</div>`);
}
const filled=(q,a)=>{
  if(q.type==="single")return Number.isInteger(a);
  if(q.type==="multi")return Array.isArray(a)&&a.length===q.answer.length;
  return Array.isArray(a)&&q.parts.every((_,i)=>Number.isInteger(a[i]));
};
function credit(q,a){
  if(q.type==="single")return Number(a===q.answer);
  if(!Array.isArray(a))return 0;
  if(q.type==="multi")return Math.max(0,a.filter(x=>q.answer.includes(x)).length-(q.answer.length-q.points));
  return q.answer.reduce((sum,x,i)=>sum+Number(x===a[i]),0);
}
function responseText(q,a){
  if(q.type==="single")return q.choices[a];
  if(q.type==="multi")return a.map(i=>q.choices[i]).join(" · ");
  return q.parts.map((p,i)=>p.choices[a[i]]).join(" · ");
}
function examControl(q,a){
  if(q.type==="single"||q.type==="multi"){
    const multi=q.type==="multi";
    return `<fieldset><legend>${multi?`Choose ${q.answer.length} answers.`:"Choose one answer."}</legend><div class="choices">${q.choices.map((v,i)=>`<button type="button" id="exam-choice-${i}" class="choice" data-act="exam-choice" data-index="${i}" aria-pressed="${multi?!!a?.includes(i):a===i}"><span>${e(v)}</span></button>`).join("")}</div></fieldset>`;
  }
  const drag=q.type==="dropdown";
  return (drag?'<p class="drag-instruction muted">Drag an answer into a box or use the menu.</p>':"")+q.parts.map((p,i)=>`<div class="${drag?"match-item":""}"><label class="form-label" for="part-${i}">${q.type==="pair"?`Part ${i+1}. `:""}${e(p.stem)}</label><select class="select" id="part-${i}" data-part="${i}"><option value="">Select an answer</option>${p.choices.map((v,j)=>`<option value="${j}" ${a?.[i]===j?"selected":""}>${e(v)}</option>`).join("")}</select>${drag?`<div class="drag-bank" aria-hidden="true">${p.choices.map((v,j)=>`<span draggable="true" data-drag-part="${i}" data-drag-value="${j}">${e(v)}</span>`).join("")}</div>`:""}</div>`).join("");
}
function examPageHtml(id){
  const f=forms[id]; if(!f)return missing();
  const state=saved.forms[id]??{answers:{},index:0};
  if(state.result)return examResults(id,f,state);
  examPage=Math.min(state.index??0,f.items.length-1);
  const q=f.items[examPage];
  const answered=f.items.filter(item=>filled(item,state.answers[item.id])).length;
  return head("EOC practice",f.title,"Work independently. Feedback appears after you submit the set.",`<a class="breadcrumb" href="#practice">All practice</a>`)+section(`<div class="layout"><div>${panel(`<div class="topline"><span class="tag">Question ${examPage+1} of ${f.items.length}</span><span class="muted">${q.points} ${q.points===1?"point":"points"}</span></div><h2>Use what you know</h2><p>${e(q.stem)}</p>${examControl(q,state.answers[q.id])}<div class="actions">${examPage>0?`<button type="button" class="btn alt" data-act="exam-page" data-index="${examPage-1}">Previous question</button>`:""}${examPage<f.items.length-1?`<button type="button" class="btn" data-act="exam-page" data-index="${examPage+1}">Next question</button>`:""}<button type="button" class="btn ${examPage<f.items.length-1?"alt":""}" data-act="exam-submit">${state.confirm?"Confirm submission":"Submit practice"}</button></div>${state.confirm?note(`${f.items.length-answered} unfinished ${f.items.length-answered===1?"question":"questions"} have blank responses. Blanks earn zero points. You can go back before confirming.`,"bad"):""}${flash?note(flash.message,flash.kind):""}`)}</div><aside>${panel(`<h3>Question navigator</h3>${progress(answered,f.items.length,`${answered} of ${f.items.length} answered`)}<div class="exam-jump">${f.items.map((item,i)=>`<button type="button" ${i===examPage?'aria-current="step"':""} class="${filled(item,state.answers[item.id])?"answered":""}" aria-label="Question ${i+1}${filled(item,state.answers[item.id])?", answered":""}" data-act="exam-page" data-index="${i}">${i+1}</button>`).join("")}</div>`)}</aside></div>`);
}
function examResults(id,f,state){
  const total=f.items.reduce((n,q)=>n+q.points,0);
  return head("First submission saved",`${state.result.points} of ${total} points`,f.title,`<a class="breadcrumb" href="#practice">All practice</a>`)+section(`<div class="layout"><div>${panel(`<h2>Understand your results</h2><ul class="rows">${f.items.map((q,i)=>{
    const a=state.answers[q.id];
    const got=state.result.byItem[i];
    return `<li><details><summary>Question ${i+1} · ${got} of ${q.points} points</summary><p>${e(q.stem)}</p><p><b>Your answer.</b> ${filled(q,a)?e(responseText(q,a)):"Unanswered or incomplete"}</p><p><b>Expected response.</b> ${e(responseText(q,q.answer))}</p><p>${e(q.why)}</p>${got<q.points?link(routeCase(q.skill,0),"Review the case file context","alt"):""}</details></li>`;
  }).join("")}</ul>`)}</div><aside>${panel(`<h3>By test category</h3>${eras.map(([title,,from,to])=>{
    const entries=f.items.map((q,i)=>[q,i]).filter(([q])=>q.skill>=from&&q.skill<=to);
    return `<p>${title}<br><b>${entries.reduce((n,[,i])=>n+state.result.byItem[i],0)} of ${entries.reduce((n,[q])=>n+q.points,0)} points</b></p>`;
  }).join("")}${link("progress","My progress","alt")}`)}</aside></div>`);
}
function progressPage(){
  const missed=new Set(cases.filter(c=>record(c.id).first?.correct===false).map(c=>c.id));
  const missedContext=new Set();
  for(const [id,state] of Object.entries(saved.forms)){
    if(state.result&&forms[id])forms[id].items.forEach((q,i)=>{if(state.result.byItem[i]<q.points)missedContext.add(q.skill);});
  }
  for(const [id,ticket] of Object.entries(saved.tickets||{})){
    if(ticket.first?.correct===false)missed.add(Number(id));
  }
  const retry=[...missed].filter(id=>!saved.retry[id]?.mastered);
  const next=cases.find(c=>record(c.id).stage>0&&!record(c.id).first)||cases.find(c=>!record(c.id).first);
  const group=groupNext();
  const nextLink=retry.length?link(`retry/${retry[0]}`,"Revisit a missed standard"):next?link(routeCase(next.id),record(next.id).stage?"Resume an investigation":"Start the next investigation"):link("practice","Take an independent form");
  const guidance=`<section class="progress-guide" aria-labelledby="progress-next"><div><h2 id="progress-next">What to do next</h2><p>Work is saved in this browser. You can print this page to share your progress.</p></div><div class="actions">${nextLink}${group?link(`group/${group.id}`,"Resume group session","alt"):""}<button class="btn alt" data-act="print">Print progress</button></div></section>`;
  const reset=`<section class="reset-progress">
    <h2>Shared device</h2><p>For a new class, clear this review’s saved work on this device.</p>
    <button type="button" id="reset-progress" class="btn alt" data-reset-progress="open">Reset Progress</button>
    <p id="reset-progress-status" role="status">${e(resetStatus)}</p>
    <dialog id="reset-progress-dialog" aria-labelledby="reset-progress-title" aria-describedby="reset-progress-description">
      <h2 id="reset-progress-title">Reset all progress?</h2>
      <p id="reset-progress-description">This clears saved investigations, drafts, practice scores, confidence signals, and group and private tickets for this review in this browser.</p>
      <div class="actions"><button type="button" class="btn alt" data-reset-progress="cancel" autofocus>Cancel</button><button type="button" class="btn reset-confirm" data-reset-progress="confirm">Clear this review’s progress</button></div>
    </dialog></section>`;
  return head("Student tracker","My progress","Your saved work, first scores and follow-up practice.")+section(guidance+reset+`<div class="layout"><div>${panel(`<h2>Investigations</h2>${progress(completed(),cases.length,`${completed()} of ${cases.length} independent checks completed`)}<ul class="rows">${cases.map(c=>{const r=record(c.id);return `<li class="row"><div><a href="#${routeCase(c.id)}">${e(c.title)}</a><br><span class="muted">SSUSH${c.id} · ${r.first?(r.first.correct?"Correct on first check":"Missed on first check"):r.stage?stageLabels[r.stage]:"Ready to start"}</span>${saved.retry[c.id]?.mastered?` · <span class="tag">Follow-up correct</span>`:""}</div>${missed.has(c.id)?link(`retry/${c.id}`,"Revisit this skill","alt"):""}${missedContext.has(c.id)?link(routeCase(c.id,0),"Review case context","alt"):""}</li>`;}).join("")}</ul>`)}</div><aside>${panel(`<h3>Group and solo tickets</h3><p>${Object.values(saved.groups||{}).filter(s=>s.complete).length} group sessions completed in this browser.</p><p>${Object.values(saved.tickets||{}).filter(s=>s.first).length} private exit tickets submitted in this browser.</p>${link("groups","Group sessions","alt")}`)}${panel(`<h3>Practice scores</h3>${Object.entries(forms).map(([id,f])=>`<p><a href="#exam/${id}">${e(f.title)}</a><br>${saved.forms[id]?.result?`${saved.forms[id].result.points} of ${f.items.reduce((n,q)=>n+q.points,0)} points`:saved.forms[id]?"In progress":"Ready to start"}</p>`).join("")}`)}</aside></div>`);
}
const teacherPlaybook=window.HISTORY_TEACHER_PLAYBOOK;
const teacherPlan=length=>teacherPlaybook.plans[length]||teacherPlaybook.plans[45];
function teacherSchedule(length){
  return `<table class="teacher-schedule"><caption>${length}-minute class</caption><thead><tr><th scope="col">Elapsed minutes</th><th scope="col">Student phase</th><th scope="col">What you do</th></tr></thead>
    <tbody>${teacherPlan(length).map(([minutes,step,action])=>`<tr${step==="Private exit ticket"?' class="teacher-ticket-row"':""}><td>${e(minutes)}</td><th scope="row">${e(step)}</th><td>${e(action)}</td></tr>`).join("")}</tbody></table>`;
}
function teachers(){
  const launch=panel(`<h2>Two-minute first-day launch</h2><p>Read this aloud once students can see their seat numbers.</p><ol class="teacher-launch">
    ${teacherPlaybook.launch.map(([time,words])=>`<li><b>${e(time)}</b> ${e(words)}</li>`).join("")}</ol>`);
  const pacing=panel(`<h2>Pacing and circulation</h2><p>Start the private exit ticket at <b>minute 31</b> in a 45-minute period and <b>minute 44</b> in a 90-minute block. Use Step 4 on the group screen or the day sheet’s direct ticket link to start on time if a table is still writing.</p><p>Table signals are visible on each group’s own screen. Ask students to clear a signal after a visit and raise a hand if they need you again. On a shared device, students answer privately on paper. Use Start a new group to clear the draft and digital ticket for that case, or <a href="#progress">My progress → Reset Progress</a> to clear the entire review before a new class.</p>
    ${teacherSchedule(45)}${teacherSchedule(90)}<p>${e(teacherPlaybook.practiceNote)}</p>`);
  const printing=panel(`<h2>Teacher print views</h2><p>Use the one-page day sheet while circulating. The master reference covers all 23 standards and the diagnostic and practice-form keys.</p>
    <form id="teacher-day-form" class="teacher-picker">
      <label for="teacher-case">Investigation</label><select id="teacher-case" name="case">${cases.map(c=>`<option value="${c.id}"${c.id===groupAnchors[0]?" selected":""}>SSUSH${c.id} · ${e(c.title)}</option>`).join("")}</select>
      <label for="teacher-period">Class length</label><select id="teacher-period" name="period"><option value="45">45 minutes</option><option value="90">90 minutes</option></select>
      <button class="btn" type="submit">Open one-page day sheet</button>
    </form><div class="actions">${link("teacher-reference","Open master reference","alt")}</div>`);
  const week=panel(`<h2>Five-day group review plan</h2><ol>${eras.map(([title,,from,to,weight],i)=>`<li><a href="#group/${groupAnchors[i]}">${e(title)} group session</a> · ${weight}% of exam points, SSUSH${from} through SSUSH${to}.</li>`).join("")}</ol><p>Use the diagnostic to target the other standards in each era and assign full practice forms in separate sessions.</p><div class="actions">${link("exam/diagnostic","Open diagnostic","alt")}${link("groups","Open all group sessions","alt")}</div>`);
  const rubric=panel(`<h2>Writing rubric</h2><ol><li><b>Claim.</b> Answers the investigation question and names the relevant historical relationship.</li><li><b>Evidence.</b> Cites a specific, accurate source line that supports it.</li><li><b>Reasoning.</b> Explains the connection within what the source can establish.</li></ol><p>The group writing check verifies length and citation. Use this rubric and a read-back to judge the strength of the reasoning.</p>`);
  const assignment=panel(`<h2>Standards and assignment links</h2><p>Each investigation teaches and assesses a selected reasoning target within its standard.</p>${cases.map(c=>`<details><summary>SSUSH${c.id} · ${e(c.title)}</summary><p>${link(routeCase(c.id,0),"Open investigation","alt")}</p><ul>${c.elements.map(([letter,copy])=>`<li><b>SSUSH${c.id}${e(letter)}</b> ${e(copy)}</li>`).join("")}</ul></details>`).join("")}`);
  return head("Classroom playbook","Teach with The Evidence Files","Launch the case, circulate with a purpose, and protect time for the independent exit ticket.")+
    section(`<div class="teacher-guide">${launch}${pacing}${printing}${week}${rubric}${assignment}${panel(`<h2>Official materials</h2>${officialLinks()}`)}</div>`);
}
function teacherPrintActions(label){
  return `<div class="actions teacher-print-actions">${link("teachers","Back to Teacher Guide","alt")}<button class="btn" type="button" data-act="print">${e(label)}</button></div>`;
}
const teacherLetter=index=>"ABCDEFGHIJKLMNOPQRSTUVWXYZ"[index];
function teacherDay(id,period){
  const c=find(id);
  if(!c)return missing();
  const length=period==="90"?90:45;
  const q=groupTicket(id), brief=window.HISTORY_CASE_BRIEFS[id], evidence=c.writing.evidence[0];
  const tools=`<div class="actions teacher-print-actions">${link(`group/${id}`,"Open group case","alt")}${link(`solo/${id}`,"Open direct private ticket","alt")}</div>`;
  return section(`<article class="teacher-sheet teacher-day">
    <header><p class="eyebrow">Classroom day sheet · ${length} minutes · SSUSH${id}</p><h1>${e(c.title)}</h1><p>${e(c.question)}</p></header>
    ${teacherPrintActions("Print day sheet")}${tools}
    <p><b>Launch.</b> Number seats 1 to 4. With three students, seat 3 also scribes. Rotate once before writing. Use one screen per table or individual devices for the ticket.</p>
    ${teacherSchedule(length)}
    <h2>At the table</h2><p><b>Ask.</b> ${e(checkpointPrompt(c))}</p><p><b>Add if needed.</b> ${e(brief.teacherCue)}</p>
    <p><b>Look for.</b> ${e(c.writing.claim)} Line ${evidence+1}. ${e(c.source.lines[evidence])}</p>
    <h2>Collect the private ticket</h2><p><b>Key.</b> ${teacherLetter(q.answer)}. ${e(q.choices[q.answer])} ${e(q.why)}</p>
    <p>${e(teacherPlaybook.practiceNote)}</p>
  </article>`);
}
function teacherReference(){
  const entries=cases.map(c=>{
    const id=c.id, brief=window.HISTORY_CASE_BRIEFS[id];
    const keys=[["Guided",c.check],["Independent",exitItems[id]],["Group ticket",groupTicket(id)],["Retry",retryItems[id]]];
    return `<tr data-teacher-standard="${id}"><th scope="row">SSUSH${id}<br>${e(c.title)}</th>
      <td><b>Ask.</b> ${e(checkpointPrompt(c))}<br><b>Context.</b> ${e(brief.teacherCue)}</td>
      <td><b>Form A.</b> ${e(brief.practiceTargets[0])}<br><b>Form B.</b> ${e(brief.practiceTargets[1])}</td>
      <td>${keys.map(([label,q])=>`<span>${label} <b>${teacherLetter(q.answer)}</b></span>`).join("")}</td></tr>`;
  }).join("");
  const formKeys=Object.values(forms).map(form=>`<section class="teacher-form-key"><h3>${e(form.title)}</h3><ol>${form.items.map(q=>{
    const answers=Array.isArray(q.answer)?q.answer:[q.answer];
    return `<li>${answers.map(teacherLetter).join(q.type==="multi"?" + ":" / ")}</li>`;
  }).join("")}</ol></section>`).join("");
  return section(`<article class="teacher-sheet teacher-reference"><header><p class="eyebrow">Teacher copy</p><h1>Master classroom reference</h1>
    <p>Use this with the Teacher Guide. Keep answer keys with the teacher until students have submitted.</p></header>${teacherPrintActions("Print master reference")}
    <div class="teacher-reference-scroll" role="region" aria-label="All 23 standards" tabindex="0"><table><caption>Checkpoint prompts, Form A and B topics, and case keys</caption>
    <thead><tr><th scope="col">Standard and case</th><th scope="col">Teacher drop-in</th><th scope="col">Study topics</th><th scope="col">Answer keys</th></tr></thead><tbody>${entries}</tbody></table></div>
    <h2>Diagnostic and full practice-form keys</h2><p>Letters are option positions from the top. A plus sign lists all options for a multiple-select answer. A slash lists multipart answers in part order.</p>
    <div class="teacher-form-keys">${formKeys}</div></article>`);
}
function officialLinks(){return `<ul><li>${external(official.blueprint,"GaDOE assessment blueprint")}</li><li>${external(official.standards,"Georgia U.S. History standards")}</li><li>${external(official.guide,"GaDOE study guide and sample questions")}</li><li>${external(official.testing,"Georgia online testing practice")}</li></ul>`;}
function sources(){
  return head("Reference desk","Sources and media","Read the original records and find the materials used in each investigation.")+section(`<div class="reading">${panel(`<h2>Exam alignment</h2>${officialLinks()}`)}${panel(`<h2>Images and films</h2><ul>${(window.HISTORY_ART||[]).map(([url,name])=>`<li>${external(url,name)}</li>`).join("")}</ul><p>The landing illustrations were AI-generated for this review. Instructional graphics show timelines and comparisons. Historical photographs, maps and documents have their own credits and dates.</p>`)}${panel(`<h2>Investigation sources</h2><ul>${cases.map(c=>`<li><a href="#${routeCase(c.id)}">SSUSH${c.id} · ${e(c.title)}</a> · ${external(c.source.url,c.source.title)} ${c.media?`· ${external(c.media.url,c.media.title)}`:""}</li>`).join("")}</ul>`)}</div>`);
}
function missing(){return head("The Evidence Files","Page unavailable")+section(link("home","Back to investigations"));}
const groupAnchors=[4,8,12,18,20];
const groupStages=window.HISTORY_CLASSROOM_DIRECTIONS;
const roles=window.HISTORY_GROUP_ROLES;
const confidenceLabels={
  red:"Red · We need help with the evidence.",
  yellow:"Yellow · We have a claim but want a quick check.",
  green:"Green · We can explain how our evidence supports the claim."
};
function tableRoles(state,stage,id){
  const small=state.size===3;
  const assignments=small?[roles[0],roles[1],[roles[2][0]+" and "+roles[3][0],roles[2][1]+" "+roles[3][1]]]:roles;
  const seatOffset=stage===2?1:0;
  return `<aside class="table-roles"><h3>${seatOffset?"Rotate roles before writing":"Assign roles by seat"}</h3>
    ${stage===0?`<div class="actions" role="group" aria-label="Group size">${[3,4].map(size=>`<button type="button" class="btn alt compact" id="size-${size}" data-group="size" data-id="${id}" data-size="${size}" aria-pressed="${size===(small?3:4)}">${size} students</button>`).join("")}</div>`:""}
    ${seatOffset?"<p>Each job moves to the next seat. The last job wraps to Seat 1.</p>":""}<ol>${assignments.map((_,i)=>assignments[(i-seatOffset+assignments.length)%assignments.length]).map(([role,duty],i)=>`<li><b>Seat ${i+1} · ${e(role)}</b><br>${e(duty)}</li>`).join("")}</ol></aside>`;
}
function tableConfidence(id,state){
  return `<section class="table-signal" aria-label="Table confidence"><h3>Signal your confidence</h3>
    <p>Show this signal on your table’s screen. Raise a hand if you need a visit. Clear the signal after your check-in. Each step starts with a blank signal.</p>
    <p class="confidence-light" role="status" data-color="${e(state.confidence||"")}"><strong>${state.confidence?e(state.confidence.toUpperCase()):"Choose a signal"}</strong>${state.confidence?`<span>${e(confidenceLabels[state.confidence].split(" · ")[1])}</span>`:""}</p>
    <div class="signal-choices" role="group" aria-label="Choose a confidence signal">${Object.entries(confidenceLabels).map(([color,label])=>`<button type="button" id="signal-${color}" data-group="confidence" data-id="${id}" data-color="${color}" aria-pressed="${state.confidence===color}">${e(label)}</button>`).join("")}</div>
    <div class="actions"><button type="button" class="btn alt compact" id="clear-confidence" data-group="clear-confidence" data-id="${id}" ${state.confidence?"":"disabled"}>Clear signal</button></div></section>`;
}
function checkpointNeeds(state){
  return [
    !Number.isInteger(state.debate)&&"Choose the interpretation your table is defending.",
    !Number.isInteger(state.citation)&&"Select a source line to cite.",
    !state.discussion?.trim()&&"Record the evidence for your position.",
    !state.counterpoint?.trim()&&"Record the strongest evidence for the other position."
  ].filter(Boolean);
}
function groupCheckpoint(c,state,question){
  const context=window.HISTORY_CASE_BRIEFS?.[c.id]?.teacherCue;
  return `<section class="table-stop" aria-label="Teacher checkpoint"><h3>Checkpoint · Flag your teacher</h3>
    <p><b>When your teacher stops by, be ready to discuss:</b> ${e(question)}</p>
    ${context?`<details><summary>Context to add after students explain</summary><p>${e(context)}</p></details>`:""}
    <p>Raise a hand once both sides have been heard if you want a visit. When the teacher reaches your table, give a 30-second explanation. If the teacher is helping another table, have someone other than the scribe ask the prompt and record the group check.</p>
    <div class="actions">${[['teacher','Teacher checked in'],['peer','We checked as a group']].map(([value,label])=>`<button type="button" id="checkpoint-${value}" class="btn alt compact" data-group="checkpoint" data-id="${c.id}" data-kind="${value}" aria-pressed="${state.checkpoint===value}">${label}</button>`).join("")}</div></section>`;
}
const checkpointPrompt=c=>window.HISTORY_CHECKPOINT_PROMPTS[c.id];
const groupTicket=id=>window.HISTORY_GROUP_TICKETS?.[id]||window.HISTORY_EXTRAS.exit[id];
let resetGroup=null;
let resetStatus="";
const groupStore=()=>saved.groups??(saved.groups={});
const groupState=id=>groupStore()[id]??(groupStore()[id]={stage:0});
function groupLanding(){
  const mapCases=[1,14,15,17];
  return `<div class="groups-banner"><div class="wrap"><p class="eyebrow">Teacher setup · Student-led review</p><h1>Small-group review</h1><p>One screen per group. Set aside 35 minutes in a 45-minute period or 50 minutes in a 90-minute block and give everyone a way to write a private exit answer.</p><ol class="session-process"><li>Watch and notice</li><li>Discuss the source</li><li>Write together</li><li>Answer on your own</li></ol></div></div>`+section(`<div class="layout"><div><h2>Choose a session</h2><div class="group-grid">${groupAnchors.map((id,i)=>{const c=find(id),s=groupStore()[id];return `<a class="card" href="#group/${id}"><img src="${e(illustration(eraArt[i]))}" alt="" width="720" height="360"><div class="info"><small>${eras[i][0]} · ${eras[i][4]}% of EOC points</small><h3>${e(c.title)}</h3><p>${e(c.question)}</p><div class="line">${s?.complete?"Completed · Open response":s?.stage||s?.prediction||s?.lastStep?"Open saved session":"Open session"}</div></div></a>`;}).join("")}</div><section class="section"><h2>Investigations with animated maps</h2><div class="group-grid">${mapCases.map(id=>{const c=find(id);const asset=media[id];return `<a class="card" href="#group/${id}"><img src="${e(asset.poster)}" alt="" width="720" height="360" loading="lazy"><div class="info"><small>SSUSH${id}</small><h3>${e(c.title)}</h3><p>${e(c.question)}</p><div class="line">Open group investigation</div></div></a>`;}).join("")}</div></section><p class="note">Want a different standard? Open any era and choose <b>Run as a group</b> beside its investigation.</p></div><aside>${panel(`<h3>Before students start</h3><ol><li>Seat groups of 3–4 and open one session per table.</li><li>Assign the on-screen roles by seat. Three-person groups combine Context Connector and Lead Scribe. Rotate seats’ roles before writing.</li><li>Visit red tables first, then yellow. Use the on-screen checkpoint after discussion and collect the independent exit tickets.</li></ol><p>Transitions wait for the group. Each step has written directions. The case briefings include their original media and transcripts.</p>`)}</aside></div>`);
}
function ticketMap(q){
  if(!q?.routes)return "";
  return `<figure class="ticket-map" aria-label="Model campaign map showing three routes to a fortified town"><figcaption>Model campaign map · routes to the fortified town</figcaption><ul>${q.routes.map(([route,status])=>`<li><span><b>${e(route)}</b><br>${e(status)}</span><span aria-hidden="true">→</span></li>`).join("")}</ul><strong>Fortified town</strong></figure>`;
}
function groupPage(id,requested){
  const c=find(id);if(!c)return missing();
  const s=groupState(id);
  const unlocked=Math.min(s.stage,2);
  const lastStep=s.lastStep===3||s.stage===3?3:
    Number.isInteger(s.lastStep)?Math.max(0,Math.min(s.lastStep,unlocked)):unlocked;
  const savedTicket=saved.tickets?.[id];
  if (!Number.isInteger(requested)&&(s.stage||s.lastStep||s.prediction||s.complete||savedTicket?.first||savedTicket?.reason||Number.isInteger(savedTicket?.answer))){
    return head(`Small-group review · SSUSH${id}`,c.title,c.question,`<a class="breadcrumb" href="#groups">All group sessions</a>`)+
      section(`<div class="reading">${panel(`<h2>Which group is using this device?</h2>
      <p>This case has saved work on this device. Continue with the same group or start from Step 1 for a new group.</p>
      <div class="actions">${link("group/"+id+"/"+lastStep,"Resume saved session")}
      <button type="button" class="btn alt" data-group="reset" data-id="${id}" id="group-reset">${resetGroup===id?"Confirm new group":"Start a new group"}</button>
      ${resetGroup===id?`<button type="button" class="btn alt" data-group="cancel-reset" data-id="${id}">Keep this work</button>`:""}
      </div>${resetGroup===id?'<p role="status">Starting a new group clears the group work and saved digital exit ticket for this case in this browser.</p>':""}`)}</div>`);
  }
  const stage=requested===3?3:Math.max(0,Math.min(Number.isInteger(requested)?requested:0,unlocked));
  if (s.lastStep!==stage) {
    if (s.signalStep!==stage) delete s.confidence;
    s.lastStep=stage;
    if (s.stage===3) s.stage=2;
    persist();
  }
  const instructions=groupStages[stage];
  const q=groupTicket(id);
  const anchorQuestion=checkpointPrompt(c);
  const schedule=window.HISTORY_TEACHER_PLAYBOOK.plans;
  const timing=[45,90].map(period=>{
    const range=schedule[period][stage+1][0];
    const [start,end]=range.split("–").map(Number);
    return (end-start)+" min in a "+period+"-minute class";
  }).join(" · ");
  const cues=`<div class="note"><h3>Table directions</h3><p>${e(instructions.voice)}</p></div>`;
  const buttons=`<nav class="stage-nav" aria-label="Group session steps">${groupStages.map((part,i)=>i===stage?`<span aria-current="step">${i+1}. ${part.title}</span>`:i===3||i<=unlocked?`<a href="#group/${id}/${i}">${i+1}. ${part.title}</a>`:`<span>${i+1}. ${part.title}</span>`).join("")}</nav>`;
  const action=(step,label)=>`<button class="btn" data-group="advance" data-id="${id}" data-step="${step}">${label}</button>`;
  const field=(id,label,placeholder,value)=>`<label class="form-label" for="${id}">${label}</label><textarea id="${id}" maxlength="4000" data-group-field="${id}" placeholder="${placeholder}">${e(value||"")}</textarea>`;
  const citation=Number.isInteger(s.citation)?`<div class="note"><b>Citing Line ${s.citation+1}.</b> ${e(c.source.lines[s.citation])}</div>`:"";
  const readers=s.size===3?3:4;
  const lines=c.source.lines.length;
  const readingTurns=lines>=readers?Array.from({length:readers},(_,seat)=>{
    const first=Math.floor(seat*lines/readers)+1;
    const last=Math.floor((seat+1)*lines/readers);
    return `Seat ${seat+1}: ${first===last?`line ${first}`:`lines ${first} to ${last}`}`;
  }).join(" · "):"Go in seat order. If there are fewer lines than readers, split a longer line at a sentence or phrase so everyone reads.";
  const groupSource=`<div class="choices">${c.source.lines.map((v,i)=>`<button type="button" id="g-line-${i}" data-group="cite" data-id="${id}" data-index="${i}" class="source-line" aria-pressed="${s.citation===i}"><b>Line ${i+1}</b><span>${s.citation===i?`<mark>${e(v)}</mark>`:e(v)}</span></button>`).join("")}</div>`;
  const feedback=flash?note(flash.message,flash.kind):"";
  const restart=`<div class="actions group-session-controls">${stage>0?link("group/"+id+"/"+(stage===3?unlocked:stage-1),"Previous step","alt"):""}<button class="btn alt" data-group="reset" data-id="${id}" id="group-reset">${resetGroup===id?"Confirm start over":"Start over"}</button>${resetGroup===id?'<button class="btn alt" data-group="cancel-reset" data-id="'+id+'">Keep this work</button>':""}</div>${resetGroup===id?'<p role="status">Starting over clears the group work and saved digital exit ticket for this case in this browser.</p>':""}`;
  const responses=[
    ()=>`${media[c.id]?.video?mediaFigure(media[c.id]):sourceImage(c)+(media[c.id]?.audio?feedbackAudio(media[c.id].audio):"")}${media[c.id]?.video&&!media[c.id].audio?"":`<p><b>${e(c.hook)}</b></p>`}${c.media?`<p>${external(c.media.url,c.media.title)}</p>`:""}${media[c.id]?.video&&!media[c.id].audio?"":`<details open><summary>Read the historical briefing</summary>${c.teach.map(line=>`<p>${e(line)}</p>`).join("")}</details>`}${caseBrief(c,{group:true})}${field("prediction","Our first guess","We think… because we noticed…",s.prediction)}${feedback}<div class="actions">${action(1,"Discuss the source")}</div>`,
    ()=>`<section aria-labelledby="source-purpose"><h3 id="source-purpose">Read to compare two interpretations</h3>
      <p><b>Question:</b> ${e(c.question)} Use the source to decide which interpretation has stronger evidence and what the source leaves open.</p>
      ${blackboard(c,{mode:"discussion",vote:s.debate,open:true,discussed:!!s.checkpoint})}
      <ol class="source-discussion-steps">${window.HISTORY_SOURCE_DISCUSSION.map(([time,step,direction])=>`<li><b>${e(time)} min · ${e(step)}</b><br>${e(direction)}</li>`).join("")}</ol>
      <p class="muted">In a 90-minute class, use up to six extra minutes to compare the map or Case File Brief with what the source can establish.</p>${caseBrief(c,{group:true,practice:false})}</section>
      ${s.prediction?note("<b>Our first guess.</b> "+e(s.prediction)):""}<h3>${e(c.source.title)}</h3><p class="muted">${e(c.source.label)} · ${external(c.source.url,"Open the original source")}</p>${sourceImage(c)} ${id===14?'<figure class="original-source"><img src="media/panama-shortcut.jpg" alt="Model map showing where Panama lies between the Atlantic and Pacific, with Cape Horn marked at the southern tip of South America." loading="lazy"><figcaption>Model map. Locate Panama and Cape Horn, then compare what the map and Roosevelt’s message can establish.</figcaption></figure>':""}<p class="reading-turns"><strong>Reading turns:</strong> ${e(readingTurns)}. Read all lines aloud in order. Select a line to cite after you decide which interpretation to defend.</p>${groupSource}${citation}
      ${field("discussion","Lead Scribe notes: evidence for our chosen position","Interpretation ___ is supported by line(s) or detail(s) ___ because…",s.discussion)}
      ${field("counterpoint","Lead Scribe notes: evidence for the other position","Interpretation ___ can point to ___, but the source leaves ___ uncertain.",s.counterpoint)}
      ${groupCheckpoint(c,s,anchorQuestion)}${feedback}<div class="actions">${action(2,"Write the group response")}</div>`,
    ()=>`<p><strong>${e(c.writing.prompt)}</strong></p><p>Use your own words to explain what the selected line shows. Put <b>Line ${Number.isInteger(s.citation)?s.citation+1:"#"} </b>in your paragraph.</p>${citation}
      ${field("paragraph","Our shared paragraph","Our claim is… Line … shows… This matters because…",s.paragraph)}<p class="muted">The check verifies length, the selected source line, and whether the paragraph names it. Read the reasoning together to check that it connects the evidence to the claim.</p>
      <details ${s.sourceOpen?"open":""}><summary>Open all source lines</summary>${groupSource}</details>
      ${feedback}<div id="group-writing-feedback" tabindex="-1">${s.lastCheck?note(e(s.lastCheck.message),s.lastCheck.passed?"good":"bad"):""}</div>
      ${blackboard(c,{mode:"cite",selected:s.citation,open:!!s.lastCheck&&!s.lastCheck.passed&&s.citationMisses>=2})}
      <p>Keep working on your draft or open the independent exit ticket when your teacher calls time. Your paragraph stays saved for later.</p><div class="actions"><button class="btn" id="group-check" data-group="check" data-id="${id}">Check the response</button>${action(3,"Open the independent exit ticket").replace("data-group","id=\"group-final\" data-group")}<button class="btn alt" data-group="download" data-id="${id}">Download paragraph (.txt)</button><button class="btn alt" data-group="print-response" data-id="${id}">Print group response</button></div>`,
    ()=>`<h3>Private EOC exit ticket</h3>${!s.lastCheck?.passed?'<p class="note">You can take the ticket now. If your group wants to finish its earlier work later, use Previous step.</p>':""}<p>Close your notes. Use the new information below and work independently.</p>${ticketMap(q)}<p>${e(q?.stem)}</p>
      <ol type="A">${q?.choices.map(x=>`<li>${e(x)}</li>`).join("")||""}</ol>
      <div class="note"><b>Shared laptop: write privately on paper.</b> Each person records a letter and one reason. Lead Scribe, mark the session complete when everyone has finished writing.</div>
      <div class="actions"><button class="btn" data-group="complete" data-id="${id}" ${s.complete?"disabled":""}>${s.complete?"Group session completed":"Mark group session complete"}</button></div>
      <details><summary>Using your own device?</summary><p>Open the digital ticket in your own browser. It saves one answer per case in that browser.</p>${link(`solo/${id}`,"Open the digital ticket on your own device","alt")}</details>
      ${s.complete?note('Group response saved. '+link("groups","Return to group sessions","alt"),"good"):""}`
  ];
  if(stage===3)return head(`Small-group review · SSUSH${id}`,"Answer on your own","Set aside the group discussion and use only this new question.",'<a class="breadcrumb" href="#groups">All group sessions</a>')+section(`${buttons}${restart}<div class="reading">${panel(`<span class="tag">${timing}</span>`+cues+responses[stage]())}</div>`);
  return head(`Small-group review · SSUSH${id}`,c.title,c.question,`<a class="breadcrumb" href="#groups">All group sessions</a>`)+section(`${buttons}${restart}${stage===1||stage===2?tableConfidence(id,s):""}<div class="layout"><div>${panel(`<span class="tag">${timing}</span><h2>${instructions.title}</h2>${stage===0?tableRoles(s,stage,id):""}${cues}${responses[stage]()}`)}</div><aside>${panel(`<h3>Teacher at this table</h3><p>${stage===0?"Listen for a first guess tied to a clue. Ask quiet students what they noticed before the group settles on an explanation.":stage===1?"Ask the Evidence Hunter to defend the selected line. Ask the Skeptic to describe the alternative the group considered.":stage===2?"Ask the Lead Scribe to underline the reasoning sentence. If the response only restates a quote, ask, ‘What does that prove about your claim?’":e(anchorQuestion)}</p><p class="muted">Group responses save in this browser. Download or print the paragraph from Step 3 to collect a copy.</p>`)}${stage>0?panel(tableRoles(s,stage,id)):""}</aside></div>`);
}
function soloPage(id){
  const c=find(id);if(!c)return missing();
  const r=individualTicket(id);
  const q=r.first?.revision==="classroom-v1"&&Number(id)===4?window.HISTORY_YORKTOWN_PREVIOUS_TICKET:
    r.first&&!r.first.revision?(previous?.ticket[id]||previous?.exit[id]||groupTicket(id)):groupTicket(id);
  const content=r.first?note(`<b>${r.first.correct?"Correct.":"Try another example."}</b> ${e(q.why)}`,r.first.correct?"good":"bad")+`<p><b>Your written reason.</b> ${e(r.first.reason)}</p>`+(!r.first.correct?blackboard(c,{mode:"feedback",wrong:q.choices[r.answer],clue:q.hints?.[r.answer]||q.why})+link(`retry/${id}`,"Practice this standard","alt"):""):`${choices(q,id,"ticket-choice",r.answer)}<label class="form-label" for="ticket-reason">In one sentence, explain your choice.</label><textarea id="ticket-reason" maxlength="1000">${e(r.reason||"")}</textarea><div class="actions"><button class="btn" data-act="ticket-submit" data-id="${id}" ${Number.isInteger(r.answer)?"":"disabled"}>Submit private answer</button></div>${flash?note(flash.message,flash.kind):""}`;
  return head(`Private exit ticket · SSUSH${id}`,"Independent exit ticket","Use only this new question. Your first submission saves in this browser.",`<a class="breadcrumb" href="#groups">Group review</a>`)+section(`<div class="reading">${panel(`<h2>Answer on your own</h2>${ticketMap(q)}<p>${e(q.stem)}</p>${content}`)}</div>`);
}
function handleGroup(button){
  const id=Number(button.dataset.id),c=find(id),s=groupState(id);
  if(button.dataset.group!=="reset")resetGroup=null;
  switch(button.dataset.group){
    case "reset":
      if(resetGroup===id){
        delete groupStore()[id];
        if(saved.tickets)delete saved.tickets[id];
        resetGroup=null;persist();go(`group/${id}/0`);return;
      }
      resetGroup=id;render({element:"group-reset"});return;
    case "cancel-reset":
      render({element:"group-reset"});return;
    case "print-response":{
      if(!s.paragraph?.trim()){announce("bad","Write your group paragraph before printing it.");break;}
      const sheet=document.createElement("article");
      sheet.className="group-print-copy";
      const line=Number.isInteger(s.citation)?'<p><b>Cited line '+(s.citation+1)+'</b> '+e(c.source.lines[s.citation])+'</p>':"";
      sheet.innerHTML='<h1>'+e(c.title)+'</h1><p>SSUSH'+id+' · Group paragraph</p><div class="printed-paragraph">'+e(s.paragraph.trim())+'</div>'+line;
      root.append(sheet);
      document.body.classList.add("printing-group-paragraph");
      window.addEventListener("afterprint",()=>{
        document.body.classList.remove("printing-group-paragraph");
        sheet.remove();
      },{once:true});
      window.print();
      return;
    }
    case "download":{
      if(!s.paragraph?.trim()){announce("bad","Write your group paragraph before downloading it.");break;}
      const citation=Number.isInteger(s.citation)?`\n\n${c.source.title}\nLine ${s.citation+1}: ${c.source.lines[s.citation]}`:"";
      const url=URL.createObjectURL(new Blob([`SSUSH${id}: ${c.title}\n\n${s.paragraph.trim()}${citation}\n`],{type:"text/plain;charset=utf-8"}));
      const save=document.createElement("a");save.href=url;save.download=`SSUSH${id}-group-paragraph.txt`;
      document.body.append(save);save.click();save.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
      return;
    }
    case "advance":{
      const step=Number(button.dataset.step);
      const issue=step===1&&!s.prediction?.trim()?"Record your group’s first guess before moving on.":
        step===2&&checkpointNeeds(s).length?checkpointNeeds(s).join(" "):
        step===2&&!s.checkpoint?"Complete the teacher or peer checkpoint before writing.":
        "";
      if(!issue){if(step<3)s.stage=Math.max(s.stage,step);persist();go(`group/${id}/${step}`);return;}
      announce("bad",issue);break;
    }
    case "size":
      s.size=button.dataset.size==="3"?3:4;flash=null;break;
    case "checkpoint":{
      const missing=checkpointNeeds(s);
      if(missing.length){announce("bad",missing.join(" "));break;}
      s.checkpoint=button.dataset.kind==="teacher"?"teacher":"peer";
      announce("good","Checkpoint recorded. Read the blackboard reasoning or continue to writing.");
      break;
    }
    case "confidence":
      if(Object.hasOwn(confidenceLabels,button.dataset.color)){
        s.confidence=button.dataset.color;
        s.signalStep=s.lastStep;
        flash=null;
      }
      break;
    case "clear-confidence":
      delete s.confidence;
      delete s.signalStep;
      flash=null;
      persist();render({element:"signal-red"});return;
    case "cite":
      if(getRoute()[2]==="1"||getRoute()[2]===undefined&&s.stage===1)delete s.checkpoint;
      s.sourceOpen=!!button.closest("details");s.citation=Number(button.dataset.index);s.lastCheck=null;s.complete=false;flash=null;break;
    case "check":{
      const content=s.paragraph||"";
      const result=evaluateWriting(c,content,s.citation,"");
      const msg=!content.trim()?"Your paragraph is blank. Write a claim, cite a source line, and explain why it supports your claim.":
        !result.length?"Expand your draft to at least 24 words so there is room for a claim, evidence, and reasoning.":
        !result.citation?Number.isInteger(s.citation)?`Line ${s.citation+1} says: ${c.source.lines[s.citation]} Look for a line that directly supports the relationship in the prompt.`:"Select a line of evidence.":
        !result.reference?"Name the line your group selected in the paragraph.":
        "The draft names an appropriate source line. Read your reasoning aloud. Can someone at your table explain how the line supports your claim?";
      if(!result.citation)s.citationMisses=(s.citationMisses||0)+1;
      s.lastCheck={passed:result.length&&result.citation&&result.reference,message:msg,paragraph:content,citation:s.citation,quote:c.source.lines[s.citation]};
      flash=null;break;
    }
    case "complete":s.complete=true;flash=null;break;
  }
  persist();render({element:button.id||undefined});
  if(button.dataset.group==="check"){
    document.getElementById("group-writing-feedback")?.focus();
  }else if(["checkpoint","advance"].includes(button.dataset.group)){
    root.querySelector(".note.bad,.note.good")?.scrollIntoView({block:"nearest"});
  }
}

const getRoute=()=>location.hash.slice(1).split("/");
function render(options={}){
  const [route,id,stage]=getRoute();
  const pages={home:overview,era:()=>eraPage(Number(id)),case:()=>casePage(id,stage===undefined?undefined:Number(stage)),retry:()=>retryPage(id),practice:mixedPage,exam:()=>examPageHtml(id),progress:progressPage,teachers,"teacher-day":()=>teacherDay(Number(id),stage),"teacher-reference":teacherReference,sources,groups:groupLanding,group:()=>groupPage(Number(id),stage===undefined?undefined:Number(stage)),solo:()=>soloPage(id)};
  root.querySelectorAll("video[data-local-source]").forEach(player=>URL.revokeObjectURL(player.dataset.localSource));
  root.innerHTML=(pages[route||"home"]||missing)();
  const navSection=({era:"home",case:"home",group:"groups",solo:"groups",retry:"progress",exam:"practice","teacher-day":"teachers","teacher-reference":"teachers"})[route]||route||"home";
  document.querySelectorAll(".navigation nav a").forEach(a=>{
    if(a.hash===`#${navSection}`)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  });
  if(!storageAvailable)document.querySelector(".footer span").textContent="This browser could not save your progress.";
  if(options.focus){root.focus({preventScroll:true});window.scrollTo(0,0);}
  if(options.element)document.getElementById(options.element)?.focus({preventScroll:true});
}
async function jumpToFilmChapter(button){
  const figure=button.closest("figure");
  const player=figure.querySelector("video");
  const message=figure.querySelector(".film-chapters [role=status]");
  const seconds=Number(button.dataset.filmTime);
  if(seconds>0&&!player.dataset.localSource){
    player.pause();
    const buttons=figure.querySelectorAll("[data-film-time]");
    buttons.forEach(control=>{control.disabled=true;});
    message.hidden=false;
    message.textContent="Loading chapter…";
    try {
      const response=await fetch(figure.querySelector("source").src);
      if(!response.ok)throw new Error("Media unavailable");
      const blob=await response.blob();
      if(!player.isConnected)return;
      player.dataset.localSource=URL.createObjectURL(blob);
      player.src=player.dataset.localSource;
    } catch {
      message.textContent="The chapter could not load. Use the player to continue.";
      return;
    } finally {
      buttons.forEach(control=>{control.disabled=false;});
    }
  }
  if(!player.isConnected)return;
  player.currentTime=seconds;
  try {
    await player.play();
    message.hidden=true;
  } catch {
    message.hidden=false;
    message.textContent="Press Play to start this chapter.";
  }
}
function handleCase(button,action,id,index){
  const c=find(id);
  const r=record(id);
  if(action.startsWith("ticket-")){
    const ticket=individualTicket(id);
    if(ticket.first)return;
    flash=null;
    if(action==="ticket-choice")ticket.answer=index;
    if(action==="ticket-submit"&&Number.isInteger(ticket.answer)){
      if((ticket.reason||"").trim().split(/\s+/).filter(Boolean).length<5)announce("bad","Write one sentence to explain why you chose your answer.");
      else ticket.first={correct:ticket.answer===groupTicket(id).answer,reason:ticket.reason.trim(),revision:ticketRevision(id)};
    }
    persist();render({element:button.id||undefined});return;
  }
  if(action==="advance"){
    const stage=Number(button.dataset.stage);
    if(stage===2&&r.guided!==c.check.answer&&r.stage<2)return;
    if(stage===3&&!r.first&&!writingCurrent(r))return;
    r.stage=Math.max(r.stage,stage);persist();go(routeCase(id,stage));return;
  }
  if(action==="guide"&&(r.stage<2||index===c.check.answer)){
    r.guided=index;
    if(index!==c.check.answer)r.guideMisses=(r.guideMisses||0)+1;
  }
  if(action==="cite")r.citation=index;
  if(action==="uncite")delete r.citation;
  if(action==="exit-choice"&&!r.first){r.exitRevision=checkRevision;r.exitChoice=index;}
  if(action==="exit-submit"&&!r.first&&Number.isInteger(r.exitChoice))r.first={answer:r.exitChoice,correct:r.exitChoice===exitItems[id].answer,revision:checkRevision};
  if(action==="retry-choice"){
    const retry=saved.retry[id]??(saved.retry[id]={});
    retry.answer=index;
    if(index!==retryItems[id].answer)retry.misses=(retry.misses||0)+1;
    retry.mastered=retry.mastered||index===retryItems[id].answer;
  }
  flash=null;persist();render({element:button.id||undefined});
  if(action==="uncite")document.querySelector(".source-line")?.focus({preventScroll:true});
  if(action==="exit-submit")root.querySelector("[role=status]")?.scrollIntoView({block:"nearest"});
  if((action==="guide"||action==="retry-choice")&&root.querySelector(".chalk-fold[open]"))root.querySelector(".chalk-fold[open]").scrollIntoView({block:"nearest"});
  if(action==="exit-choice")document.querySelector('[data-act="exit-submit"]')?.focus({preventScroll:true});
}
function getExam(){
  const id=getRoute()[1];
  const form=forms[id];
  const state=saved.forms[id]??(saved.forms[id]={answers:{},index:0});
  return {state,form,q:form.items[state.index]};
}
function examAction(action,index){
  const {state,form,q}=getExam();
  if(state.result)return;
  if(action==="exam-page"){state.index=index;state.confirm=false;}
  if(action==="exam-choice"){
    state.confirm=false;
    if(q.type==="single")state.answers[q.id]=index;
    else{
      const a=state.answers[q.id]||[];
      if(a.includes(index))state.answers[q.id]=a.filter(i=>i!==index);
      else if(a.length<q.answer.length)state.answers[q.id]=[...a,index];
      else announce("bad",`You’ve selected ${q.answer.length}. Unselect one to change your answer.`);
    }
  }
  if(action==="exam-submit"){
    const incomplete=form.items.some(item=>!filled(item,state.answers[item.id]));
    if(incomplete&&!state.confirm)state.confirm=true;
    else{
      const byItem=form.items.map(item=>credit(item,state.answers[item.id]));
      state.result={byItem,points:byItem.reduce((n,x)=>n+x,0)};
    }
  }
  persist();
  render({focus:action!=="exam-choice",element:action==="exam-choice"?`exam-choice-${index}`:undefined});
  flash=null;
}
root.addEventListener("play",event=>{
  if(!event.target.matches("video,audio"))return;
  root.querySelectorAll("video,audio").forEach(player=>{if(player!==event.target&&!player.paused)player.pause();});
},true);
function resetProgress(action){
  const dialog=document.getElementById("reset-progress-dialog");
  if(action==="open"){
    dialog.showModal();
    return;
  }
  if(action==="cancel"){
    dialog.close();
    return;
  }
  try{
    localStorage.removeItem(key);
    saved=initial();
    flash=null;
    resetGroup=null;
    resetStatus="Progress cleared. This device is ready for a new class.";
  }catch{
    resetStatus="This browser could not clear the saved progress.";
  }
  dialog.close();
  render({element:"reset-progress"});
}
window.addEventListener("storage",event=>{
  if(event.key!==key||event.newValue!==null)return;
  saved=initial();
  flash=null;
  resetGroup=null;
  resetStatus="Progress cleared in another tab.";
  go("progress");
});
root.addEventListener("click",event=>{
  const reset=event.target.closest("button[data-reset-progress]");
  if(reset){resetProgress(reset.dataset.resetProgress);return;}
  if(event.target.closest("button[data-chalk-source]")){
    const line=root.querySelector("button.source-line[aria-pressed=true]")||root.querySelector("button.source-line");
    if(line?.closest("details"))line.closest("details").open=true;
    line?.focus();
    line?.scrollIntoView({block:"nearest"});
    return;
  }
  const chalk=event.target.closest("button[data-chalk-step],button[data-chalk-pick]");
  if(chalk){
    const board=chalk.closest(".history-board");
    const step=chalk.hasAttribute("data-chalk-step");
    const selector=step?"[data-chalk-step]":"[data-chalk-pick]";
    board.querySelectorAll(selector).forEach(button=>button.setAttribute("aria-pressed",String(button===chalk)));
    if(step)board.querySelectorAll("[data-chalk-detail]").forEach(detail=>{detail.hidden=detail.dataset.chalkDetail!==chalk.dataset.chalkStep;});
    else{
      board.querySelector(".chalk-picked").hidden=false;
      const state=groupState(Number(chalk.dataset.chalkCase));
      if(state.checkpoint)delete state.checkpoint;
      state.debate=Number(chalk.dataset.chalkPick);
      persist();
      render({element:chalk.id});
    }
    return;
  }
  const chapter=event.target.closest("button[data-film-time]");
  if(chapter){
    jumpToFilmChapter(chapter);
    return;
  }
  const groupButton=event.target.closest("button[data-group]"); if(groupButton){handleGroup(groupButton);return;} const button=event.target.closest("button[data-act]");
  if(!button)return;
  const {act,id,index}=button.dataset;
  if(act==="print"){window.print();return;}
  if(act.startsWith("exam-"))examAction(act,Number(index));
  else handleCase(button,act,Number(id),Number(index));
});
root.addEventListener("change",event=>{
  if(!event.target.matches("[data-part]"))return;
  const {state,q}=getExam();
  const a=state.answers[q.id]||[];
  a[Number(event.target.dataset.part)]=event.target.value===""?null:Number(event.target.value);
  state.answers[q.id]=a;
  state.confirm=false;
  persist();render({element:event.target.id});
});
root.addEventListener("dragstart",event=>{
  const chip=event.target.closest("[data-drag-part]");
  if(!chip)return;
  event.dataTransfer.setData("application/x-evidence-choice",chip.dataset.dragPart+"/"+chip.dataset.dragValue);
  event.dataTransfer.effectAllowed="copy";
});
root.addEventListener("dragover",event=>{
  if(event.target.matches(".match-item select")&&event.dataTransfer.types.includes("application/x-evidence-choice"))event.preventDefault();
});
root.addEventListener("drop",event=>{
  const field=event.target.closest(".match-item select");
  if(!field)return;
  const [part,choice]=event.dataTransfer.getData("application/x-evidence-choice").split("/");
  if(part!==field.dataset.part||!Array.from(field.options).some(option=>option.value===choice))return;
  event.preventDefault();
  field.value=choice;
  field.dispatchEvent(new Event("change",{bubbles:true}));
});
root.addEventListener("input",event=>{
  if(event.target.id==="ticket-reason"){
    const id=getRoute()[1];
    const ticket=individualTicket(id);
    ticket.reason=event.target.value;persist();return;
  }
  if(event.target.dataset.groupField){const id=Number(getRoute()[1]); const state=groupState(id); const field=event.target.dataset.groupField; state[field]=event.target.value;
    if(["discussion","counterpoint"].includes(field)&&state.checkpoint){
      delete state.checkpoint;
      const reveal=root.querySelector(".chalk-group .chalk-reveal");
      if(reveal){reveal.hidden=true;reveal.open=false;}
      root.querySelectorAll("[data-group=checkpoint]").forEach(control=>control.setAttribute("aria-pressed","false"));
    }
    if(field==="paragraph"){state.lastCheck=null;state.complete=false;document.querySelector("#group-writing-feedback")?.replaceChildren();} persist();return;} if(event.target.id!=="draft"&&event.target.id!=="reason")return;
  const r=record(event.target.form.dataset.id);
  r[event.target.id]=event.target.value;
  if(!r.first&&r.writing?.passed&&!writingCurrent(r)){
    root.querySelector('button[data-stage="3"]')?.remove();
    root.querySelector('.stage-nav a[href$="/3"]')?.remove();
    const feedback=root.querySelector("#writing-feedback");
    if(feedback){
      feedback.classList.remove("good");
      feedback.classList.add("bad");
      feedback.querySelector("strong").textContent="Draft changed. Check your paragraph again.";
    }
  }
  persist();
});
root.addEventListener("submit",event=>{
  if(event.target.id==="teacher-day-form"){
    event.preventDefault();
    const fields=new FormData(event.target);
    go("teacher-day/"+Number(fields.get("case"))+"/"+(fields.get("period")==="90"?90:45));
    return;
  }
  if(event.target.id!=="writing-form")return;
  event.preventDefault();
  const c=find(event.target.dataset.id),r=record(c.id);
  const fields=new FormData(event.target);
  r.draft=String(fields.get("draft")||"").trim();
  r.reason=String(fields.get("reason")||"").trim();
  const result=evaluateWriting(c,r.draft,r.citation,r.reason);
  const comments=[
    result.length?"Your paragraph has enough text for these checks.":"Write at least 24 words so there is room for a claim, evidence and reasoning.",
    result.citation?`Line ${r.citation+1} supports this claim.`:Number.isInteger(r.citation)?`Line ${r.citation+1} is not the strongest evidence for this claim. It says: ${c.source.lines[r.citation]} Look for a line that directly supports the relationship in the prompt.`:"Select a source line to cite.",
    result.reference?"Your paragraph names the selected line.":"In your paragraph, name the line you selected.",
    result.terms?"Your paragraph mentions both ideas this case asks you to connect.":"Check that you named the ideas on both sides of the relationship in the prompt.",
    result.reason?(result.cue?"You identified a sentence with an explanation cue.":"You identified your reasoning sentence. Use the rubric to check that it explains why the evidence supports your claim."):"Choose a sentence actually in your paragraph that explains how the evidence supports the claim. Try a connector such as “because” or “shows.”"
  ];
  const passed=result.length&&result.citation&&result.reference&&result.reason;
  if(!result.citation)r.citationMisses=(r.citationMisses||0)+1;
  r.writing={passed,checks:result,comments:[comments[1],comments[2],comments[4],comments[0],comments[3]],paragraph:r.draft,reason:r.reason,source:{title:c.source.title,url:c.source.url,index:r.citation,line:c.source.lines[r.citation]}};
  flash=null;
  if(getRoute()[2]==="3"){persist();go(routeCase(c.id,2));return;}
  persist();render();
  document.getElementById("writing-feedback")?.scrollIntoView({block:"nearest"});
});
document.querySelector(".skip")?.addEventListener("click",event=>{event.preventDefault();root.focus();});
window.addEventListener("hashchange",()=>{flash=null;resetGroup=null;resetStatus="";render({focus:true});});
render();
