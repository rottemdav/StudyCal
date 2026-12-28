(() => {
  'use strict';
  // Keep the existing storage key so renaming preserves saved material and progress.
  const KEY = 'theorem-garden-v1';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid = () => crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
  const icons = {
    spark:'<path d="m10 2 2.4 6.6L19 11l-6.6 2.4L10 20l-2.4-6.6L1 11l6.6-2.4L10 2Z"/><path d="m18 2 .8 2.2L21 5l-2.2.8L18 8l-.8-2.2L15 5l2.2-.8Z"/>',
    map:'<rect x="8" y="1" width="6" height="5" rx="1"/><rect x="1" y="15" width="6" height="5" rx="1"/><rect x="15" y="15" width="6" height="5" rx="1"/><path d="M11 6v4H4v5m7-5h7v5"/>',
    book:'<path d="M11 5C7 2 3 3 1 4v15c3-1.5 6-1 10 1m0-15c4-3 8-2 10-1v15c-3-1.5-6-1-10 1V5Z"/>',
    settings:'<path d="m8 2 1-1h4l1 3 3 1 3-1 2 4-2 2v3l2 2-2 4-3-1-3 1-1 3H9l-1-3-3-1-3 1-2-4 2-2v-3L0 8l2-4 3 1 3-1Z" transform="translate(1 0) scale(.9)"/><circle cx="11" cy="11" r="3"/>',
    download:'<path d="M11 2v12m-4-4 4 4 4-4M3 15v5h16v-5"/>',
    search:'<circle cx="9" cy="9" r="6"/><path d="m14 14 6 6"/>',
    edit:'<path d="m14 3 4 4L7 18l-5 1 1-5L14 3Zm-1 1 4 4M11 20h9"/>',
    check:'<path d="m4 11 5 5L19 5"/>',
    info:'<circle cx="11" cy="11" r="9"/><path d="M11 10v6m0-10v.1"/>',
    leaf:'<path d="M5 18C-1 6 10 1 20 2c0 10-4 19-13 15M3 21 15 7"/>'
  };
  function hydrate(root=document) {
    $$('[data-icon]', root).forEach(el => {el.innerHTML = `<svg aria-hidden="true" viewBox="0 0 22 22">${icons[el.dataset.icon] || ''}</svg>`;});
    $$('.math',root).forEach(el => {
      const raw = el.textContent;
      try { if(window.katex) window.katex.render(raw,el,{throwOnError:true,displayMode:el.dataset.display!=='inline',strict:'ignore',trust:false}); }
      catch {el.textContent=raw;el.title='הנוסחה מוצגת כטקסט. יש לבדוק את תחביר הנוסחה בעורך.';}
    });
  }
  let state, storageAvailable=true, initialWarning='';
  function validate(data) {
    if(!data || data.version !== 1 || !Array.isArray(data.courses) || !Array.isArray(data.items) || !data.courses.length || data.courses.length>100 || data.items.length>5000 || (data.questions!==undefined&&(!Array.isArray(data.questions)||data.questions.length>10000))) throw Error('יש לבחור קובץ גיבוי של Memorizer בגרסה 1, הכולל לפחות קורס אחד.');
    const courseIds=new Set(),itemIds=new Set(),questionIds=new Set();
    data.courses.forEach(c=>{if(!c || typeof c.id!=='string' || typeof c.name!=='string' || !c.name.trim() || courseIds.has(c.id))throw Error('הגיבוי כולל קורס לא תקין או כפול.');courseIds.add(c.id);});
    const types=['Theorem','Claim','Formula','Definition'];
    data.items.forEach(i=>{
      if(!i || typeof i.id!=='string' || itemIds.has(i.id) || !courseIds.has(i.course) || !types.includes(i.type) || !Array.isArray(i.links) || !i.links.every(l=>typeof l==='string') || ['title','topic','statement','formula','question','explanation'].some(k=>typeof i[k]!=='string') || !i.title.trim() || (!i.statement.trim()&&!(i.propertiesEnabled&&i.properties?.length))) throw Error('באחד מפריטי החומר חסרים שדות חובה או שהקורס שלו אינו תקין.');
      if((i.propertiesEnabled!==undefined&&typeof i.propertiesEnabled!=='boolean')||(i.properties!==undefined&&(!Array.isArray(i.properties)||i.properties.length>100||i.properties.some(p=>typeof p!=='string'||!p.trim()||p.length>10000)))||(i.propertiesEnabled&&!i.properties?.length))throw Error('רשימת התכונות אינה תקינה.');
      if(!Array.isArray(i.choices) || i.choices.length!==4 || !i.choices.every(c=>typeof c==='string') || !Number.isInteger(i.answer) || i.answer<0 || i.answer>3 || (i.question.trim() && i.choices.some(c=>!c.trim())))throw Error('לכל שאלת תרגול נדרשות ארבע אפשרויות ותשובה נכונה תקינה.');
      itemIds.add(i.id);
    });
    data.items.forEach(i=>{if(i.links.some(id=>id===i.id || !data.items.some(j=>j.id===id && j.course===i.course)))throw Error('אחד הקשרים מפנה לפריט חסר או לפריט מקורס אחר.');});
    const validChoices=(choices,answer)=>Array.isArray(choices)&&choices.length===4&&choices.every(value=>typeof value==='string'&&value.trim())&&new Set(choices.map(value=>value.toLocaleLowerCase())).size===4&&Number.isInteger(answer)&&answer>=0&&answer<4;
    const validStep=step=>step&&typeof step.prompt==='string'&&step.prompt.trim()&&validChoices(step.choices,step.answer)&&(step.explanation===undefined||typeof step.explanation==='string');
    (data.questions||[]).forEach(q=>{
      const stages=Array.isArray(q?.steps)?q.steps:[];
      const multiStep=stages.length>0;
      const validStructure=multiStep?(stages.length>=2&&stages.length<=20&&stages.every(validStep)):validChoices(q?.choices,q?.answer);
      if(!q||typeof q.id!=='string'||questionIds.has(q.id)||!courseIds.has(q.course)||typeof q.prompt!=='string'||!q.prompt.trim()||typeof q.title!=='string'||typeof q.topic!=='string'||(multiStep?(q.explanation!==undefined&&typeof q.explanation!=='string'):typeof q.explanation!=='string')||!validStructure||(q.steps!==undefined&&!Array.isArray(q.steps))||(q.difficulty!==undefined&&!['easy','medium','hard','unrated'].includes(q.difficulty))||(q.unit!==undefined&&typeof q.unit!=='string')||(q.sourceItemId!==null&&q.sourceItemId!==undefined&&typeof q.sourceItemId!=='string'))throw Error('אחת השאלות במאגר אינה תקינה.');
      questionIds.add(q.id);
    });
    const progress={};
    const progressIds=new Set([...itemIds,...questionIds,...data.items.filter(i=>i.question?.trim()).map(i=>i.id)]);
    for(const [id,p] of Object.entries(data.progress||{})){
      if(!progressIds.has(id))continue;
      if(!p || !Number.isInteger(p.attempts) || !Number.isInteger(p.correct) || p.attempts<0 || p.correct<0 || p.correct>p.attempts || typeof p.lastCorrect!=='boolean' || !Number.isFinite(p.lastSeen))throw Error('נתוני ההתקדמות בתרגול אינם תקינים.');
      progress[id]={attempts:p.attempts,correct:p.correct,lastCorrect:p.lastCorrect,lastSeen:p.lastSeen};
    }
    const normalized = window.addConditionalContent(window.localizeExamples({version:1,courses:data.courses.map(c=>({id:c.id,name:c.name,demo:!!c.demo})),items:data.items.map(i=>({...i,links:[...new Set(i.links)]})),questions:(data.questions||[]).map(q=>{const question={...q,difficulty:q.difficulty||'unrated'};if(Array.isArray(q.steps)&&q.steps.length){delete question.choices;delete question.answer;delete question.explanation;question.steps=q.steps.map(step=>({...step,choices:[...step.choices],explanation:step.explanation||''}));}else question.choices=[...q.choices];return question;}),progress,sessions:[],contentPacks:Object.fromEntries(Object.entries(data.contentPacks||{}).filter(([,v])=>Number.isInteger(v)&&v>=0)),selectedCourse:courseIds.has(data.selectedCourse)?data.selectedCourse:data.courses[0].id}));
    window.removeRetiredGaussianCards(normalized);
    return separateQuestionData(window.addCVContent(normalized));
  }
  function separateQuestionData(data){
    data.questions=Array.isArray(data.questions)?data.questions:[];
    data.questions.forEach(q=>{if(!q.difficulty)q.difficulty='unrated';});
    const sources=new Set(data.questions.map(q=>q.sourceItemId).filter(Boolean));
    const questionIds=new Set(data.questions.map(q=>q.id));
    for(const item of data.items){
      if(item.question?.trim()&&!sources.has(item.id)&&!questionIds.has(item.id)){
        data.questions.push({id:item.id,course:item.course,title:item.title||'',topic:item.topic||'',prompt:item.question,difficulty:'unrated',choices:[...item.choices],answer:item.answer,explanation:item.explanation||'',unit:item.unit||'',sourceItemId:item.id});
        sources.add(item.id);questionIds.add(item.id);
      }
      item.question='';item.choices=['','','',''];item.answer=0;item.explanation='';
    }
    return data;
  }
  let retiredCardsRemoved = false;
  let cvPackInstalled = false;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      state = validate(saved);
      cvPackInstalled = !saved.contentPacks?.[window.CV_PACK.id] && !!state.contentPacks?.[window.CV_PACK.id];
      const remainingIds = new Set(state.items.map(item => item.id));
      retiredCardsRemoved = saved.items.some(item => !remainingIds.has(item.id));
    } else {
      state = structuredClone(window.SEED);
    }
  } catch {
    state = structuredClone(window.SEED);
    initialWarning = 'לא ניתן לקרוא את הנתונים השמורים. מוצג חומר לדוגמה. אפשר לייבא גיבוי כדי לשחזר את החומרים שלך.';
  }
  state = separateQuestionData(window.addCVContent(window.addConditionalContent(state)));
  const defaultUnit = id => id==='computer-vision'?'cv-1':id==='signals'?'conditional-moments':'all';
  let unitFilter=defaultUnit(state.selectedCourse);
  let view=['practice','map','material'].includes(location.hash.slice(1))?location.hash.slice(1):'practice';
  const difficultyOptions=[['easy','קל'],['medium','בינוני'],['hard','קשה'],['unrated','לא סווגו']];
  let selectedDifficulties=new Set(difficultyOptions.map(([value])=>value));
  let mode='mixed',session=null,filter='All',search='',selectedId='',editingId=null,questionListOpen=false,showQuestionAnswers=false,editingQuestionId=null,toastTimer;
  const course = () => state.courses.find(c=>c.id===state.selectedCourse) || state.courses[0];
  const courseItems = () => state.items.filter(i=>i.course===course().id);
  const courseQuestions = () => (state.questions||[]).filter(q=>q.course===course().id);
  const selectedUnit = () => window.signalsUnitFor(unitFilter);
  const unitMatches = i => unitFilter==='all'||(course().id==='computer-vision'?(i.unit||'manual')===unitFilter:course().id!=='signals'||(i.unit===selectedUnit()&&(window.SIGNAL_UNITS[unitFilter]||i.topic===unitFilter)));
  const items = () => courseItems().filter(unitMatches);
  const quizItems = () => courseQuestions().filter(unitMatches).filter(q=>selectedDifficulties.has(q.difficulty||'unrated'));
  const weakItems = () => quizItems().filter(i=>state.progress[i.id] && !state.progress[i.id].lastCorrect);
  const isLearned = i => state.progress[i.id]?.lastCorrect && state.progress[i.id].correct>=2;
  const math = f => f?`<div class="formula"><div class="math">${esc(f)}</div></div>`:'';
  // Escape prose and math separately; user-entered HTML is never interpreted.
  function materialText(value) {
    const text=String(value??'');
    const escapedAt=index=>{let count=0;while(index>0&&text[--index]==='\\')count++;return count%2===1;};
    const openings=/\$\$|\$|\\\(|\\\[/g;
    let html='',cursor=0,match;
    while((match=openings.exec(text))){
      const start=match.index,open=match[0];
      if(escapedAt(start))continue;
      const close=({'\\(':'\\)','\\[':'\\]'})[open]||open;
      let end=text.indexOf(close,start+open.length);
      while(end!==-1&&(escapedAt(end)||(open==='$'&&(text[end-1]==='$'||text[end+1]==='$'))))end=text.indexOf(close,end+close.length);
      if(end===-1)continue;
      const raw=text.slice(start+open.length,end);
      if(!raw.trim())continue;
      const display=open==='$$'||open==='\\[';
      html+=esc(text.slice(cursor,start))+`<span class="math statement-math${display?' statement-math-block':''}" data-display="${display?'block':'inline'}" dir="ltr">${esc(raw)}</span>`;
      cursor=end+close.length;openings.lastIndex=cursor;
    }
    return html+esc(text.slice(cursor));
  }
  const typeLabel = t => ({Theorem:'משפט',Claim:'טענה',Formula:'נוסחה',Definition:'הגדרה'}[t] || t);
  function propertyList(item) {
    if (!item.propertiesEnabled || !item.properties?.length) return '';
    const rows = item.properties.map((property, index) => `
      <li class="material-property">
        <span class="material-property-number" aria-hidden="true">${index + 1}.</span>
        <div class="material-property-text" dir="auto">${materialText(property)}</div>
      </li>`);
    return `<ol class="material-properties" dir="rtl" role="list">${rows.join('')}</ol>`;
  }
  function propertyRow(value='') {
    return `<div class="property-row"><label>תכונה <span class="property-number"></span><textarea name="property" rows="2" maxlength="10000" dir="auto">${esc(value)}</textarea></label><button type="button" class="icon-button" data-action="remove-property" aria-label="הסרת תכונה">×</button></div>`;
  }
  function updatePropertyEditor(){
    const enabled=$('#properties-enabled').checked;
    $('#properties-editor').hidden=!enabled;
    $('#editor-fields textarea[name="statement"]').required=!enabled;
    $$('#property-rows .property-row').forEach((row,index)=>{$('.property-number',row).textContent=index+1;$('textarea',row).required=enabled;});
  }
  const sourceInfo = i => {
    if(!Array.isArray(i.sources)||!i.sources.length)return '';
    const origin={direct:'מתוך התרגול',derived:'נגזר מהתרגול',supplement:'נוסחת השלמה',sheet:'מבוסס על דף הנוסחאות',edited:'נערך'}[i.origin]||'מקור';
    return `<details class="source-info"><summary>מקור · ${origin}</summary>${i.sources.map(s=>`<div class="source-entry"><span class="source-file" dir="ltr">${esc(s.file)}</span><span>${Array.isArray(s.lines)?`שורות ${esc(s.lines.join('–'))}`:`עמ׳ ${esc(Array.isArray(s.pages)?s.pages.join(', '):'')}`} · ${esc(s.section)}</span></div>`).join('')}</details>`;
  };
  const typeSymbol = t => ({Theorem:'∴',Claim:'⊢',Formula:'ƒ',Definition:'≔'}[t] || '∴');
  function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4000);}
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch{storageAvailable=false;toast('האחסון בדפדפן אינו זמין או מלא. יש לייצא גיבוי כדי לשמור את השינויים.');}if(!storageAvailable){$('.sidebar-bottom').innerHTML='<span class="status-dot"></span> השינויים לא נשמרו';}}
  function courseControl(){
    return `<div class="course-control"><label class="sr-only" for="course-select">בחירת קורס</label><select id="course-select" class="course-select">${state.courses.map(c=>`<option value="${esc(c.id)}" ${c.id===course().id?'selected':''}>${esc(c.name)}</option>`).join('')}</select><button class="icon-button" data-action="new-course" aria-label="יצירת קורס" title="יצירת קורס">+</button></div>`;
  }
  function unitControl(){
    const topics=[...new Set(courseItems().filter(i=>i.unit==='conditional-moments').map(i=>i.topic))];
    const unit=course().id==='computer-vision'?`<select id="unit-select" class="course-select unit-select" aria-label="פרק לימוד">${Object.entries(window.CV_UNITS).map(([id,label])=>`<option value="${esc(id)}" ${unitFilter===id?'selected':''}>${esc(label)}</option>`).join('')}${courseItems().some(i=>!i.unit)?`<option value="manual" ${unitFilter==='manual'?'selected':''}>חומר אישי ללא פרק</option>`:''}<option value="all" ${unitFilter==='all'?'selected':''}>כל חומר הקורס</option></select>`:course().id==='signals'?`<select id="unit-select" class="course-select unit-select" aria-label="יחידת לימוד">${Object.entries(window.SIGNAL_UNITS).map(([id,label])=>`<option value="${esc(id)}" ${unitFilter===id?'selected':''}>${esc(label)}</option>`).join('')}${topics.map(t=>`<option value="${esc(t)}" ${unitFilter===t?'selected':''}>${esc(t)}</option>`).join('')}<option value="all" ${unitFilter==='all'?'selected':''}>כל חומר הקורס</option></select>`:'';
    return unit?`<div class="practice-unit-control"><label for="unit-select">נושאים לתרגול</label>${unit}<small>בחרי פרק או את כל חומר הקורס.</small></div>`:'';
  }
  function heading(title){return `<div class="page-heading"><h1>${title}</h1>${courseControl()}</div>`;}
  function demoNotice(){return course().demo?'<p class="demo-notice">חומר לדוגמה</p>':'';}
  function render(){
    $('#page-label').textContent={practice:'תרגול',map:'מפת מושגים',material:'החומר שלי'}[view];
    $$('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);if(b.dataset.view===view)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
    $('#main').innerHTML=view==='practice'?practiceView():view==='map'?mapView():materialView();
    hydrate($('#main'));
    if(view==='map')$$('.concept-svg .node').forEach(node=>node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectNode(node.dataset.node);}}));
  }
  function go(next){view=next;if(location.hash!==`#${next}`)history.replaceState(null,'',`#${next}`);render();window.scrollTo({top:0,behavior:'auto'});}
  function statsView(){
    const cards=quizItems(),learned=cards.filter(isLearned).length,seen=cards.filter(i=>state.progress[i.id]?.attempts).length,percent=cards.length?Math.round(learned/cards.length*100):0;
    return `<section class="card stats-card"><h3>התקדמות</h3><div class="progress-ring" style="--angle:${percent*3.6}deg"><div class="ring-text"><b>${percent}<span style="font-size:15px">%</span></b><small title="לפחות שתי תשובות נכונות, כשהתשובה האחרונה נכונה">שליטה טובה</small></div></div><div class="stat-rows"><div class="stat-row"><span class="dot"></span>שליטה טובה<strong>${learned}</strong></div><div class="stat-row"><span class="dot gold"></span>בתהליך למידה<strong>${seen-learned}</strong></div><div class="stat-row"><span class="dot gray"></span>טרם תורגלו<strong>${cards.length-seen}</strong></div></div></section>`;
  }
  function practiceView(){return `${heading('תרגול')}<div class="practice-layout"><div class="practice-main"><section class="card" id="session-card">${setupView()}</section>${questionListButton()} ${demoNotice()}</div><aside class="practice-aside">${statsView()}</aside></div>${session?`<div class="practice-overlay" data-overlay-close><section class="practice-modal" id="practice-dialog" role="dialog" aria-modal="true" aria-label="תרגול בקורס ${esc(course().name)}" tabindex="-1"><div class="practice-course-banner"><span class="practice-course-icon" aria-hidden="true">✦</span><div><span>תרגול בקורס</span><strong>${esc(course().name)}</strong></div><span class="practice-session-count">שאלה ${Math.min(session.index+1,session.questions.length)} מתוך ${session.questions.length}</span><button class="practice-close" type="button" data-action="close-session" aria-label="סגירת התרגול">×</button></div>${quizView()}</section></div>`:''}${questionListOpen?questionBankView():''}`;}
  function difficultyControl(){
    return '<div class="difficulty-control"><span class="setup-label">רמות קושי לתרגול</span><div class="difficulty-options" role="group" aria-label="בחירת רמות קושי">'+difficultyOptions.map(([value,label])=>'<label class="difficulty-option"><input type="checkbox" data-difficulty="'+value+'" '+(selectedDifficulties.has(value)?'checked':'')+'><span>'+label+'</span></label>').join('')+'</div></div>';
  }
  function setupView(){
    const count=quizItems().length,weak=weakItems().length;if(mode==='weak'&&!weak)mode='mixed';
    return `<div class="card-head"><h2>הגדרות תרגול</h2><span class="pill">${count===1?'שאלה אחת זמינה':`${count} שאלות זמינות`}</span></div><div class="session-body">${unitControl()}${difficultyControl()}${count?`<span class="setup-label">סוג תרגול</span><div class="mode-options"><button class="mode-option ${mode==='mixed'?'selected':''}" data-mode="mixed" aria-pressed="${mode==='mixed'}"><span class="radio"></span><span><strong>כל החומר</strong><small>סדר אקראי</small></span></button><button class="mode-option ${mode==='weak'?'selected':''}" data-mode="weak" aria-pressed="${mode==='weak'}" ${weak?'':'disabled'}><span class="radio"></span><span><strong>שאלות שטעיתי בהן</strong><small>${weak?`${weak===1?'שאלה אחת לחזרה':`${weak} שאלות לחזרה`}`:'אין שאלות לחזרה'}</small></span></button></div><div class="session-bottom"><select id="session-length" class="length-select" aria-label="מספר השאלות בתרגול"><option value="5">5 שאלות</option><option value="10">10 שאלות</option><option value="all">כל השאלות</option></select><button class="primary" data-action="start">התחלת תרגול <span>↖</span></button></div>`:`<div class="empty"><p>אין שאלות בפרק שנבחר. אפשר לבחור פרק אחר או להוסיף שאלה לרשימה.</p><button class="primary" data-action="add-question">הוספת שאלה ↖</button></div>`}</div>`;
  }
  function questionListButton(){return `<section class="question-bank-entry"><div><h2>מאגר השאלות</h2><p>${courseQuestions().length?courseQuestions().length+' שאלות בקורס':'עדיין אין שאלות בקורס'}</p></div><button class="primary" data-action="question-bank">רשימת שאלות <span>↖</span></button></section>`;}
  function questionBankView(){
    const questions=courseQuestions();
    return `<div class="question-bank-overlay" data-question-bank-overlay><section class="question-bank-modal" role="dialog" aria-modal="true" aria-labelledby="question-bank-title" tabindex="-1">
      <header class="question-bank-head"><div><span class="eyebrow">תרגול · ${esc(course().name)}</span><h2 id="question-bank-title">${editingQuestionId?'עריכת שאלה':'רשימת שאלות'}</h2></div><button class="practice-close" data-action="close-question-bank" aria-label="סגירה">×</button></header>
      ${editingQuestionId!==null?questionEditorView():`<div class="question-bank-toolbar"><label class="question-answer-toggle"><input id="show-question-answers" type="checkbox" ${showQuestionAnswers?'checked':''}><span>הצגת התשובות וההסברים</span></label><button class="primary" data-action="add-question">+ הוספת שאלה</button></div><div class="question-bank-list">${questions.length?questions.map((q,index)=>questionBankRow(q,index)).join(''):'<div class="empty"><p>לא נמצאו שאלות במאגר הזה.</p><button class="primary" data-action="add-question">הוספת שאלה</button></div>'}</div>`}</section></div>`;
  }
  function questionSteps(question){return Array.isArray(question.steps)&&question.steps.length>=2?question.steps:null;}
  function questionAnswerOptions(choices,answer){
    return '<ol class="question-bank-choices" dir="rtl">'+choices.map((choice,k)=>'<li class="'+(showQuestionAnswers&&k===answer?'correct':'')+'"><span>'+'אבגד'[k]+'.</span><div dir="auto">'+materialText(choice)+'</div></li>').join('')+'</ol>';
  }
  function questionBankContent(question){
    const steps=questionSteps(question);
    if(!steps)return questionAnswerOptions(question.choices,question.answer)+(showQuestionAnswers?'<div class="question-bank-answer"><strong>תשובה נכונה · '+'אבגד'[question.answer]+'</strong>'+(question.explanation?'<p dir="auto">'+materialText(question.explanation)+'</p>':'')+'</div>':'');
    return '<ol class="question-bank-steps">'+steps.map((step,index)=>'<li class="question-bank-step"><strong>שלב '+(index+1)+'</strong><p dir="auto">'+materialText(step.prompt)+'</p>'+questionAnswerOptions(step.choices,step.answer)+(showQuestionAnswers&&step.explanation?'<div class="question-bank-answer"><p dir="auto">'+materialText(step.explanation)+'</p></div>':'')+'</li>').join('')+'</ol>';
  }
  function questionBankRow(q,index){
    return `<article class="question-bank-row"><div class="question-bank-row-head"><div><span class="question-bank-index">שאלה ${index+1}</span><span class="pill">${materialText(q.topic||'ללא נושא')}</span></div><div class="question-bank-actions"><button class="quiet" data-edit-question="${esc(q.id)}">עריכה</button><button class="icon-button" data-delete-question="${esc(q.id)}" aria-label="מחיקת שאלה">×</button></div></div><h3 dir="auto">${materialText(q.title||q.prompt)}</h3><p class="question-bank-prompt" dir="auto">${materialText(q.prompt)}</p>${questionBankContent(q)}</article>`;
  }

  function questionStepEditorRow(step,index){
    return '<article class="question-step-editor" data-question-step><header><strong class="question-step-title">שלב '+(index+1)+'</strong><button type="button" class="quiet" data-action="remove-question-step">הסרת שלב</button></header><label>נוסח השלב<textarea data-step-prompt rows="2" dir="auto">'+esc(step.prompt||'')+'</textarea></label><div class="choices-edit">'+step.choices.map((choice,k)=>'<label>סעיף '+'אבגד'[k]+'<input data-step-choice="'+k+'" value="'+esc(choice||'')+'" maxlength="1000" dir="auto"></label>').join('')+'</div><label>התשובה הנכונה<select data-step-answer>'+[0,1,2,3].map(k=>'<option value="'+k+'" '+(k===step.answer?'selected':'')+'>סעיף '+'אבגד'[k]+'</option>').join('')+'</select></label><label>הסבר לשלב<textarea data-step-explanation rows="3" dir="auto">'+esc(step.explanation||'')+'</textarea></label></article>';
  }
  function questionEditorView(){
    const q=state.questions.find(item=>item.id===editingQuestionId)||{title:'',topic:'',prompt:'',choices:['','','',''],answer:0,difficulty:'unrated',explanation:'',unit:course().id==='computer-vision'?(unitFilter==='all'?'manual':unitFilter):course().id==='signals'?(window.SIGNAL_UNITS[unitFilter]?unitFilter:'conditional-moments'):''};
    const multi=!!questionSteps(q),first=multi?q.steps[0]:null,choices=first?first.choices:q.choices,answer=first?first.answer:q.answer,explanation=first?(first.explanation||''):q.explanation;
    const steps=multi?q.steps:[{prompt:'',choices:q.choices.length===4?q.choices:['','','',''],answer:q.answer||0,explanation:q.explanation||''},{prompt:'',choices:['','','',''],answer:0,explanation:''}];
    const difficultySelect='<label>רמת קושי<select name="difficulty">'+difficultyOptions.map(([value,label])=>'<option value="'+value+'" '+((q.difficulty||'unrated')===value?'selected':'')+'>'+label+'</option>').join('')+'</select></label>';
    const singleFields='<section id="single-question-fields"'+(multi?' hidden':'')+'><div class="choices-edit">'+choices.map((choice,k)=>'<label>סעיף '+'אבגד'[k]+'<input name="choice'+k+'" value="'+esc(choice)+'" maxlength="1000" dir="auto"></label>').join('')+'</div><label>התשובה הנכונה<select name="answer">'+[0,1,2,3].map(k=>'<option value="'+k+'" '+(k===answer?'selected':'')+'>סעיף '+'אבגד'[k]+'</option>').join('')+'</select></label><label>הסבר / פתרון<textarea name="explanation" rows="4" dir="auto">'+esc(explanation)+'</textarea></label></section>';
    const stepsEditor='<label class="properties-toggle"><input type="checkbox" id="question-multistep" '+(multi?'checked':'')+'>השאלה כוללת כמה שלבים</label><section id="question-steps-section"'+(multi?'':' hidden')+'><p class="muted small">כל שלב נשאל ונבדק בנפרד. סדר השלבים נשמר, והשאלה נספרת פעם אחת בתרגול.</p><div id="question-steps-list">'+steps.map(questionStepEditorRow).join('')+'</div><button type="button" class="quiet" data-action="add-question-step">+ הוספת שלב</button></section>';
    return '<form id="question-form" class="question-editor"><label>כותרת קצרה (לא חובה)<input name="title" maxlength="140" value="'+esc(q.title)+'" dir="auto" placeholder="למשל: שאלה על קונבולוציה"></label><label>נושא<input name="topic" maxlength="90" value="'+esc(q.topic)+'" dir="auto" placeholder="נושא השאלה"></label>'+difficultySelect+'<label>השאלה / תיאור כללי<textarea name="prompt" rows="3" required dir="auto">'+esc(q.prompt)+'</textarea></label>'+singleFields+stepsEditor+'<div class="modal-actions"><button type="button" class="quiet" data-action="cancel-question-edit">ביטול</button><button type="submit" class="primary">שמירת השאלה</button></div></form>';
  }
  function shuffle(arr){const a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function questionComplete(entry){
    const steps=questionSteps(entry.item);
    return steps?entry.stepAnswers?.length===steps.length&&steps.every((step,index)=>Number.isInteger(entry.stepAnswers[index])):entry.chosen!==null;
  }
  function questionCorrect(entry){
    const steps=questionSteps(entry.item);
    return steps?questionComplete(entry)&&steps.every((step,index)=>entry.stepAnswers[index]===step.answer):entry.chosen===entry.item.answer;
  }
  function startSession(ids){
    let pool=ids?ids.map(id=>state.questions.find(i=>i.id===id)).filter(Boolean):(mode==='weak'?weakItems():quizItems());
    const length=ids?pool.length:($('#session-length')?.value||'5');
    pool=shuffle(pool).slice(0,length==='all'?pool.length:Number(length));
    if(!pool.length){toast('יש להוסיף שאלה למאגר תחילה.');return;}
    session={questions:pool.map(i=>{const steps=questionSteps(i),choices=steps?steps[0].choices:i.choices;return {item:structuredClone(i),choices:shuffle(choices.map((text,index)=>({text,index}))),chosen:null,stepIndex:0,stepAnswers:[]};}),index:0,done:false};
    go('practice');$('#practice-dialog')?.focus({preventScroll:true});
  }
  function quizView(){
    if(session.done)return resultView();
    const q=session.questions[session.index],i=q.item,steps=questionSteps(i),step=steps?steps[q.stepIndex]:null,answer=step?step.answer:i.answer,explanation=step?step.explanation:i.explanation,answered=q.chosen!==null,correct=q.chosen===answer,complete=questionComplete(q);
    const options=q.choices.map((choice,k)=>'<button class="answer-option '+(answered&&choice.index===answer?'correct':'')+' '+(answered&&choice.index===q.chosen&&!correct?'wrong':'')+'" data-answer="'+choice.index+'" '+(answered?'disabled':'')+'><span class="answer-key">'+(answered&&choice.index===answer?'✓':answered&&choice.index===q.chosen?'×':'אבגד'[k])+'</span><span class="quiz-answer-text" dir="rtl">'+materialText(choice.text)+'</span></button>').join('');
    const stepMarkup=steps?'<div class="quiz-step-prompt"><span>שלב '+(q.stepIndex+1)+' מתוך '+steps.length+'</span><p dir="auto">'+materialText(step.prompt)+'</p></div>':'';
    const feedback=answered?'<div class="feedback '+(correct?'':'bad')+'" role="status"><strong>'+(correct?'תשובה נכונה ✓':'תשובה שגויה')+'</strong><p dir="rtl">'+materialText(explanation||'אין הסבר נוסף לשלב זה.')+'</p>'+(!explanation&&!steps?propertyList(i):'')+math(i.formula)+sourceInfo(i)+(i.sourceItemId?'<button class="text-link" data-inspect="'+esc(i.sourceItemId)+'">לצפייה בחומר התיאורטי <span>↖</span></button>':'')+'</div>':'';
    const nextLabel=steps&&q.stepIndex<steps.length-1?'לשלב הבא':session.index===session.questions.length-1?'לתוצאות':'לשאלה הבאה';
    return '<div class="card-head"><h2 id="practice-dialog-title"><span data-icon="spark"></span>תרגול</h2><span class="pill">שאלה</span></div><div class="session-body"><div class="section-kicker"><span>'+materialText(i.topic||'ללא נושא')+'</span><span class="question-number">'+(session.index+1)+' / '+session.questions.length+'</span></div><div class="question-progress"><span style="width:'+((session.index+(complete?1:0))/session.questions.length*100)+'%"></span></div><h2 class="quiz-question" dir="auto">'+materialText(i.prompt)+'</h2>'+stepMarkup+'<div class="answers">'+options+'</div>'+feedback+'<div class="quiz-bottom"><button class="quiet" data-action="end-session">סיום התרגול</button>'+(answered?'<button class="primary" data-action="next">'+nextLabel+' <span>←</span></button>':'')+'</div></div>';
  }
  function chooseAnswer(index){
    if(!session||session.done)return;const q=session.questions[session.index];if(q.chosen!==null)return;
    const steps=questionSteps(q.item),step=steps?steps[q.stepIndex]:null;
    q.chosen=index;if(steps)q.stepAnswers[q.stepIndex]=index;
    const finished=!steps||q.stepIndex===steps.length-1;
    if(finished){const correct=questionCorrect(q),id=q.item.id,p=state.progress[id]||{attempts:0,correct:0,lastCorrect:false,lastSeen:0};p.attempts++;p.correct+=correct?1:0;p.lastCorrect=correct;p.lastSeen=Date.now();state.progress[id]=p;save();}
    render();$('#practice-dialog .feedback')?.scrollIntoView({block:'nearest',behavior:'smooth'});$('#practice-dialog [data-action="next"]')?.focus({preventScroll:true});
  }
  function resultView(){
    const answered=session.questions.filter(questionComplete),correct=answered.filter(questionCorrect).length,missed=answered.filter(q=>!questionCorrect(q));
    return `<div class="card-head"><h2>תוצאות</h2><span class="pill">התרגול הושלם</span></div><div class="session-body"><div class="result-center"><div class="result-score">${correct}<span style="font-size:27px;color:#9eaa91"> / ${answered.length}</span></div><p>נענו: ${answered.length} · ללא מענה: ${session.questions.length-answered.length}</p><div class="result-actions">${missed.length?'<button class="primary" data-action="retry">תרגול השאלות שטעית בהן ↖</button>':''}<button class="${missed.length?'quiet':'primary'}" data-action="reset-session">בחזרה לתרגול ↖</button></div></div><div class="results-list">${answered.map(q=>`<div class="result-row"><span class="${questionCorrect(q)?'correct-text':'wrong-text'}">${questionCorrect(q)?'✓':'×'}</span><span dir="auto">${materialText(q.item.title||q.item.prompt)}</span>${q.item.sourceItemId?`<button class="text-link" data-inspect="${esc(q.item.sourceItemId)}">לפרטים ↖</button>`:''}</div>`).join('')}</div></div>`;
  }
  function materialView(){return `${heading('החומר שלי')}<div class="toolbar"><div class="search-wrap"><span data-icon="search"></span><input id="material-search" aria-label="חיפוש בחומר" placeholder="חיפוש לפי רעיון, נושא או נוסחה…" value="${esc(search)}"></div><button class="primary" data-action="add">+ הוספת חומר</button></div><div class="filters">${['All','Theorem','Claim','Formula','Definition'].map(t=>`<button class="filter ${filter===t?'active':''}" data-filter="${t}">${({All:'כל החומר',Theorem:'משפטים',Claim:'טענות',Formula:'נוסחאות',Definition:'הגדרות'}[t])}</button>`).join('')}</div><div class="material-grid" id="material-results">${materialResults()}</div>${demoNotice()}`;}
  function materialResults(){const list=items().filter(i=>(filter==='All'||i.type===filter)&&`${i.title} ${i.topic} ${i.statement} ${(i.propertiesEnabled?i.properties:[])?.join(' ')||''} ${i.formula}`.toLocaleLowerCase().includes(search.toLocaleLowerCase()));return list.length?list.map(i=>`<article class="card material-card"><div class="type-top"><span class="type-badge">${esc(typeLabel(i.type))}</span><span class="pill">${materialText(i.topic||'ללא נושא')}</span></div><h2 dir="auto">${materialText(i.title)}</h2><p class="statement-text" dir="auto">${materialText(i.statement)}</p>${propertyList(i)}${math(i.formula)}${sourceInfo(i)}<div class="card-actions"><small>${i.links.length===1?'קשר אחד':`${i.links.length} קשרים`}</small><div class="answer-tools"><button class="quiet" data-edit="${esc(i.id)}" aria-label="עריכת ${esc(i.title)}"><span data-icon="edit"></span>עריכה</button><button class="text-link" data-inspect="${esc(i.id)}" aria-label="פרטים על ${esc(i.title)}">↖</button></div></div></article>`).join(''):'<div class="card empty" style="grid-column:1/-1"><p>לא נמצאו חומרים מתאימים.</p><button class="primary" data-action="add">+ הוספת חומר</button></div>';}
  function graphMarkup(list){
    // Layer prerequisites above the material that builds on them. Cycles remain bounded.
    const depths=new Map(),visiting=new Set();
    function depth(i){if(depths.has(i.id))return depths.get(i.id);if(visiting.has(i.id))return 0;visiting.add(i.id);const d=Math.min(15,i.links.reduce((m,id)=>Math.max(m,1+(list.some(n=>n.id===id)?depth(list.find(n=>n.id===id)): -1)),0));visiting.delete(i.id);depths.set(i.id,d);return d;}
    list.forEach(depth);const levels=new Map();list.forEach(i=>{const d=depths.get(i.id);if(!levels.has(d))levels.set(d,[]);levels.get(d).push(i);});
    const maxCols=Math.max(3,...[...levels.values()].map(a=>a.length)),width=maxCols*205+30,height=Math.max(420,(Math.max(...depths.values(),0)+1)*135+50),pos=new Map();
    for(const [d,group] of levels)group.forEach((i,j)=>pos.set(i.id,{x:(width-(group.length-1)*205)/2+j*205,y:58+d*135}));
    let edges='';
    for(const i of list)for(const id of i.links){const a=pos.get(id),b=pos.get(i.id);if(!a||!b)continue;const hot=i.id===selectedId||id===selectedId;edges+=`<path class="edge ${hot?'highlighted':''}" d="M${a.x} ${a.y+30} C${a.x} ${a.y+74},${b.x} ${b.y-74},${b.x} ${b.y-31}" marker-end="url(#arrow)"/>`;}
    return `<svg class="concept-svg" style="min-width:${Math.max(600,width)}px" viewBox="0 0 ${width} ${height}" aria-label="מפת מושגים. החצים מובילים ממושג מקדים לרעיון שמתבסס עליו."><defs><marker id="arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="#a6b994" stroke="none"/></marker></defs>${edges}${list.map(i=>{const p=pos.get(i.id),words=i.title.length>25?[i.title.slice(0,24)+'…']: [i.title];return `<g class="node ${i.id===selectedId?'selected':''}" role="button" tabindex="0" aria-label="${esc(i.title)}" aria-pressed="${i.id===selectedId}" data-node="${esc(i.id)}" transform="translate(${p.x-91},${p.y-30})"><rect width="182" height="60" rx="9"/><text class="type" x="91" y="20" text-anchor="middle">${esc(typeLabel(i.type))}</text><text x="91" y="40" text-anchor="middle">${esc(words[0])}</text><title>${esc(i.title)}</title></g>`;}).join('')}</svg>`;
  }
  function mapView(){const list=items();if(!list.some(i=>i.id===selectedId))selectedId=list[0]?.id||'';const selected=list.find(i=>i.id===selectedId);return `${heading('מפת מושגים')}<div class="map-layout"><section class="card map-board"><div class="map-top"><span>${esc(course().name)} <span class="muted">· ${list.length} פריטי חומר</span></span></div><div class="map-scroll">${list.length?graphMarkup(list):'<div class="empty"><p>אין חומר בקורס הזה.</p><button class="primary" data-action="add">הוספת חומר ↖</button></div>'}</div><div class="map-legend"><span><span class="dot"></span>הרעיון שנבחר</span><span>↓ ממושג מקדים לרעיון שמתבסס עליו</span></div></section>${selected?`<aside class="card map-details" id="map-details">${nodeDetails(selected)}</aside>`:''}</div>${demoNotice()}`;}
  function nodeDetails(i){const outgoing=courseItems().filter(j=>j.links.includes(i.id));return `<div class="type-badge">${esc(typeLabel(i.type))} · ${materialText(i.topic)}</div><h2 dir="auto">${materialText(i.title)}</h2><div><p class="statement-text" dir="auto">${materialText(i.statement)}</p>${propertyList(i)}${math(i.formula)}${sourceInfo(i)}<button class="text-link" data-edit="${esc(i.id)}">עריכת הפריט <span>↖</span></button></div><div>${i.links.length?`<h3>מתבסס על</h3>${i.links.map(id=>{const n=state.items.find(j=>j.id===id);return n?`<button class="connection" data-node="${esc(id)}"><small>${esc(typeLabel(n.type))}</small><span dir="auto">${materialText(n.title)}</span> ↖</button>`:'';}).join('')}`:''}${outgoing.length?`<h3>מוביל אל</h3>${outgoing.map(n=>`<button class="connection" data-node="${esc(n.id)}"><span dir="auto">${materialText(n.title)}</span> ↖</button>`).join('')}`:''}${!i.links.length&&!outgoing.length?'<p class="small">אין קשרים.</p>':''}</div>${i.question?`<button class="primary" data-practice="${esc(i.id)}">תרגול הפריט הזה <span>↖</span></button>`:''}`;}
  function selectNode(id){
    selectedId=id;const i=courseItems().find(j=>j.id===id);if(!i)return;if(!items().some(j=>j.id===id)){unitFilter=course().id==='computer-vision'?(window.CV_UNITS[i.unit]?i.unit:(i.unit?'all':'manual')):window.SIGNAL_UNITS[i.unit]?i.unit:'all';render();return;}
    $$('.concept-svg .node').forEach(n=>{n.classList.toggle('selected',n.dataset.node===id);n.setAttribute('aria-pressed',n.dataset.node===id);});
    // Re-render paths for the selected neighborhood, preserving scroll position.
    const scroll=$('.map-scroll'),top=scroll.scrollTop,left=scroll.scrollLeft;
    scroll.innerHTML=graphMarkup(items());scroll.scrollTop=top;scroll.scrollLeft=left;
    $('#map-details').innerHTML=nodeDetails(i);hydrate($('#map-details'));
    $$('.concept-svg .node').forEach(n=>n.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectNode(n.dataset.node);}}));
    $(`.concept-svg [data-node="${CSS.escape(id)}"]`)?.focus({preventScroll:true});
    if(innerWidth<=680)$('#map-details').scrollIntoView({block:'nearest',behavior:'smooth'});
  }
  const bundledCardIds = new Set([
    ...window.SEED.items.map(item => item.id),
    ...window.CONDITIONAL_PACK.items.map(item => item.id),
    ...window.CV_PACK.items.map(item => item.id)
  ]);
  function prerequisiteFields(item) {
    const options = courseItems().filter(candidate => candidate.id !== item.id);
    const manual = options.filter(candidate => !bundledCardIds.has(candidate.id));
    const linkedBuiltIn = options.filter(candidate => bundledCardIds.has(candidate.id) && item.links.includes(candidate.id));
    const checkbox = candidate => `<label><input type="checkbox" name="links" value="${esc(candidate.id)}" ${item.links.includes(candidate.id)?'checked':''}><span dir="auto">${esc(candidate.title)}</span></label>`;
    const list = cards => `<div class="checkbox-list">${cards.map(checkbox).join('')}</div>`;
    const available = manual.length ? list(manual) : '<p class="muted small">אין כרטיסים שנוספו ידנית בקורס.</p>';
    const existing = linkedBuiltIn.length ? `<details class="source-info"><summary>קשרים קיימים לכרטיסים מובנים (${linkedBuiltIn.length})</summary>${list(linkedBuiltIn)}</details>` : '';
    return available + existing;
  }
  function openEditor(id){
    editingId=id||null;const i=state.items.find(j=>j.id===id)||{title:'',type:'Theorem',topic:course().id==='signals'&&!['all','conditional-moments'].includes(unitFilter)?(window.SIGNAL_UNITS[unitFilter]||unitFilter):'',statement:'',formula:'',question:'',choices:['','','',''],answer:0,explanation:'',links:[]};
    $('#editor-title').textContent=id?'עריכת חומר':'הוספת חומר';$('#form-error').textContent='';
    $('#editor-fields').innerHTML=`<label>כותרת<input name="title" required maxlength="140" value="${esc(i.title)}" placeholder="למשל: משפט הממד" dir="auto"></label><div class="form-columns"><label>סוג הפריט<select name="type">${['Theorem','Claim','Formula','Definition'].map(t=>`<option value="${t}" ${t===i.type?'selected':''}>${typeLabel(t)}</option>`).join('')}</select></label><label>נושא<input name="topic" maxlength="90" value="${esc(i.topic)}" placeholder="למשל: העתקות לינאריות" dir="auto"></label></div><label>ניסוח ותנאים<textarea name="statement" required rows="3" dir="auto" placeholder="מה אומר המשפט? באילו תנאים הוא מתקיים?">${esc(i.statement)}</textarea><small>אפשר לשלב LaTeX בתוך הטקסט: \\(x^2\\) או $x^2$. לנוסחה בשורה נפרדת: $$x^2$$.</small></label><label class="properties-toggle"><input type="checkbox" id="properties-enabled" name="propertiesEnabled" ${i.propertiesEnabled?'checked':''}>הפריט כולל רשימת תכונות / סעיפים</label><section id="properties-editor" hidden><small class="muted">כל תכונה תוצג כסעיף נפרד. אפשר לשלב LaTeX בכל סעיף; הניסוח למעלה יכול לשמש כהקדמה או להישאר ריק.</small><div id="property-rows">${(i.properties?.length?i.properties:['']).map(propertyRow).join('')}</div><button type="button" class="quiet" data-action="add-property">+ הוספת תכונה</button></section><label>נוסחה <span class="muted">(לא חובה)</span><input name="formula" value="${esc(i.formula)}" placeholder="\\dim V = \\operatorname{rank}(T) + \\dim\\ker(T)" dir="ltr"><small>LaTeX, ללא סימני דולר.</small></label><label>מתבסס על <span class="muted">(לא חובה)</span></label>${prerequisiteFields(i)}${id?'<button type="button" class="quiet wrong-text" data-action="delete-item">מחיקת הפריט</button>':''}`;
    updatePropertyEditor();$('#editor').showModal();
  }
  $('#editor-form').addEventListener('submit',e=>{
    e.preventDefault();const data=new FormData(e.target),get=k=>String(data.get(k)||'').trim();
    const propertiesEnabled=data.has('propertiesEnabled'),properties=data.getAll('property').map(p=>String(p).trim()).filter(Boolean);
    if(propertiesEnabled&&!properties.length){$('#form-error').textContent='יש להוסיף לפחות תכונה אחת.';return;}
    if(properties.length>100){$('#form-error').textContent='אפשר להוסיף עד 100 תכונות לפריט.';return;}
    if(!get('statement')&&!propertiesEnabled){$('#form-error').textContent='יש למלא ניסוח או להפעיל רשימת תכונות.';return;}
    const old=state.items.find(i=>i.id===editingId),item={...(old||{}),...(!old&&course().id==='signals'&&unitFilter!=='all'?{unit:selectedUnit()}:!old&&course().id==='computer-vision'&&window.CV_UNITS[unitFilter]?{unit:unitFilter}:{}),id:editingId||uid(),course:old?.course||course().id,title:get('title'),type:get('type'),topic:get('topic'),statement:get('statement'),propertiesEnabled,properties,formula:get('formula'),question:'',choices:['','','',''],answer:0,explanation:'',links:data.getAll('links')};
    if(old){if(old.unit&&['title','statement','formula','propertiesEnabled','properties'].some(k=>JSON.stringify(old[k])!==JSON.stringify(item[k])))item.origin='edited';state.items[state.items.indexOf(old)]=item;}else state.items.push(item);
    save();$('#editor').close();render();toast(old?'החומר עודכן.':'החומר נוסף בהצלחה.');
  });
  document.addEventListener('submit',e=>{
    if(e.target.id!=='question-form')return;
    e.preventDefault();
    const form=e.target,data=new FormData(form),get=k=>String(data.get(k)||'').trim(),prompt=get('prompt'),multi=form.querySelector('#question-multistep').checked,choices=[0,1,2,3].map(k=>get(`choice${k}`));
    if(!prompt){toast('יש למלא את תיאור השאלה.');return;}
    let steps=[];
    if(multi){
      const rows=$('#question-steps-list [data-question-step]',form);
      if(rows.length<2||rows.length>20){toast('שאלה מרובת שלבים צריכה לכלול בין 2 ל־20 שלבים.');return;}
      steps=rows.map(row=>({prompt:row.querySelector('[data-step-prompt]').value.trim(),choices:[0,1,2,3].map(k=>row.querySelector('[data-step-choice="'+k+'"]').value.trim()),answer:Number(row.querySelector('[data-step-answer]').value),explanation:row.querySelector('[data-step-explanation]').value.trim()}));
      if(steps.some(step=>!step.prompt||step.choices.some(choice=>!choice))){toast('יש למלא את הנוסח ואת ארבעת הסעיפים בכל שלב.');return;}
      if(steps.some(step=>new Set(step.choices.map(choice=>choice.toLocaleLowerCase())).size!==4)){toast('בכל שלב יש להזין ארבעה סעיפים שונים.');return;}
    }else{
      if(choices.some(choice=>!choice)){toast('יש למלא את השאלה ואת ארבעת הסעיפים.');return;}
      if(new Set(choices.map(choice=>choice.toLocaleLowerCase())).size!==4){toast('יש להזין סעיף שונה בכל שורה.');return;}
    }
    const old=state.questions.find(q=>q.id===editingQuestionId),id=old?.id||uid();
    const question={...(old||{}),id,course:old?.course||course().id,title:get('title'),topic:get('topic'),prompt,difficulty:get('difficulty'),unit:old?.unit|| (course().id==='computer-vision'?(unitFilter==='all'?'manual':unitFilter):course().id==='signals'?(window.SIGNAL_UNITS[unitFilter]?unitFilter:'conditional-moments'):''),sourceItemId:old?.sourceItemId||null};
    if(multi){question.steps=steps;delete question.choices;delete question.answer;delete question.explanation;}else{question.choices=choices;question.answer=Number(get('answer'));question.explanation=get('explanation');delete question.steps;}
    state.questions=state.questions.filter(q=>q.id!==id);state.questions.push(question);
    delete state.progress[id];session=null;editingQuestionId=null;questionListOpen=true;save();render();toast(old?'השאלה עודכנה.':'השאלה נוספה למאגר.');
  });
  function exportData(){
    const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`memorizer-${new Date().toISOString().slice(0,10)}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('הגיבוי יוצא בהצלחה. כדאי לשמור אותו במקום בטוח.');
  }
  const githubSyncDialog = $('#github-sync-dialog');
  const githubSyncForm = $('#github-sync-form');
  const githubSyncStatus = $('#github-sync-status');

  $('#github-sync-button').addEventListener('click', () => {
    githubSyncStatus.textContent = '';
    githubSyncDialog.showModal();
  });
  githubSyncDialog.addEventListener('close', () => {
    githubSyncForm.elements.token.value = '';
  });

  githubSyncForm.addEventListener('submit', async event => {
    event.preventDefault();
    const repository = githubSyncForm.elements.repository.value.trim();
    const token = githubSyncForm.elements.token.value.trim();
    if (!/^[a-z0-9-]+\/[a-z0-9_.-]+$/i.test(repository) || repository.split('/')[1].startsWith('.')) {
      githubSyncStatus.textContent = 'יש להזין מאגר בפורמט owner/repository.';
      return;
    }
    if (!/^github_pat_[a-zA-Z0-9_]+$/.test(token)) {
      githubSyncStatus.textContent = 'יש להזין אסימון Fine-grained של GitHub.';
      return;
    }
    const bytes = new TextEncoder().encode(JSON.stringify(state, null, 2));
    if (bytes.length > 10 * 1024 * 1024) {
      githubSyncStatus.textContent = 'הגיבוי גדול מדי לסנכרון. אפשר לייצא אותו כקובץ מקומי.';
      return;
    }
    githubSyncForm.elements.token.value = '';
    const submit = $('button[type="submit"]', githubSyncForm);
    if (submit.disabled) return;
    submit.disabled = true;
    githubSyncStatus.textContent = 'שומר גיבוי ב־GitHub…';

    const repoUrl = 'https://api.github.com/repos/' + repository;
    const headers = { Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };
    const request = (url, options = {}) => fetch(url, { headers, redirect: 'error', cache: 'no-store', ...options });
    try {
      const repoResponse = await request(repoUrl);
      if (!repoResponse.ok) throw Error('לא ניתן לגשת למאגר. בדקי את השם ואת הרשאות האסימון.');
      const repo = await repoResponse.json();
      if (repo.visibility !== 'private') throw Error('יש לבחור מאגר פרטי כדי לשמור את החומר וההתקדמות.');
      const fileUrl = repoUrl + '/contents/memorizer-backup.json';
      const current = await request(fileUrl + '?ref=' + encodeURIComponent(repo.default_branch));
      if (!current.ok && current.status !== 404) throw Error('לא ניתן לקרוא את הגיבוי הקיים במאגר.');
      const file = current.ok ? await current.json() : null;
      if (file && (file.type !== 'file' || !file.sha)) throw Error('נתיב הגיבוי כבר משמש פריט שאינו קובץ.');
      let binary = '';
      for (let offset = 0; offset < bytes.length; offset += 8192) {
        binary += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
      }
      const content = btoa(binary);
      if (file?.content?.replace(/\s/g, '') === content) {
        githubSyncStatus.textContent = 'הגיבוי ב־GitHub כבר מעודכן.';
        return;
      }
      const response = await request(fileUrl, {
        method: 'PUT',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: 'Back up Memorizer study data',
          branch: repo.default_branch,
          content,
          ...(file ? { sha: file.sha } : {})
        })
      });
      if (!response.ok) {
        if (response.status === 409) throw Error('הגיבוי השתנה בזמן הסנכרון. בדקי את הגרסה ב־GitHub לפני ניסיון נוסף.');
        throw Error('הגיבוי לא נשמר. בדקי הרשאת כתיבה ושהענף הראשי מאפשר עדכון.');
      }
      const result = await response.json();
      const link = document.createElement('a');
      link.href = 'https://github.com/' + repository + '/commit/' + result.commit.sha;
      link.textContent = 'לצפייה בשמירה ב־GitHub';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      githubSyncStatus.replaceChildren('הגיבוי נשמר. ', link);
    } catch (error) {
      githubSyncStatus.textContent = error instanceof TypeError ? 'לא ניתן להתחבר ל־GitHub. בדקי את החיבור ונסי שוב.' : error.message;
    } finally {
      submit.disabled = false;
    }
  });
  $('#import-file').addEventListener('change',async e=>{
    const f=e.target.files[0];if(!f)return;$('#data-error').textContent='';
    try{if(f.size>10*1024*1024)throw Error('יש לבחור קובץ גיבוי קטן מ־10 מגה־בייט.');const imported=validate(JSON.parse(await f.text()));if(!confirm(`להחליף את החומר במכשיר הזה ב־${imported.courses.length} קורסים וב־${imported.items.length} פריטי חומר? כדי לשמור את הנתונים הקיימים, יש לייצא גיבוי לפני הייבוא.`))return;state=imported;unitFilter=defaultUnit(state.selectedCourse);session=null;selectedId='';search='';filter='All';save();$('#data-dialog').close();render();toast('הגיבוי יובא בהצלחה. החומרים שלך מוכנים לתרגול.');}
    catch(err){$('#data-error').textContent=err instanceof SyntaxError?'הקובץ אינו קובץ JSON תקין. יש לבחור גיבוי של Memorizer.':err.message;}finally{e.target.value='';}
  });
  $('#course-form').addEventListener('submit',e=>{e.preventDefault();const name=$('#course-name').value.trim();if(!name)return;const id=uid();state.courses.push({id,name,demo:false});state.selectedCourse=id;unitFilter=defaultUnit(id);session=null;selectedId='';filter='All';search='';save();$('#course-dialog').close();$('#course-form').reset();go('material');toast('הקורס החדש נוצר.');});
  document.addEventListener('click',e=>{
    if(e.target.matches('.practice-overlay')){session=null;render();return;}
    if(e.target.matches('.question-bank-overlay')){questionListOpen=false;editingQuestionId=null;render();return;}
    const b=e.target.closest('button,[data-open]');if(!b)return;
    if(b.matches('.close-dialog')){b.closest('dialog').close();return;}
    if(b.dataset.view){go(b.dataset.view);return;}
    if(b.dataset.mode){mode=b.dataset.mode;render();return;}
    if(b.dataset.answer!==undefined){chooseAnswer(Number(b.dataset.answer));return;}
    if(b.dataset.filter){filter=b.dataset.filter;render();return;}
    if(b.dataset.editQuestion){editingQuestionId=b.dataset.editQuestion;render();return;}
    if(b.dataset.deleteQuestion){const id=b.dataset.deleteQuestion;if(confirm('למחוק את השאלה מהמאגר?')){state.questions=state.questions.filter(q=>q.id!==id);delete state.progress[id];save();render();toast('השאלה הוסרה מהמאגר.');}return;}
    if(b.dataset.edit){openEditor(b.dataset.edit);return;}
    if(b.dataset.inspect||b.dataset.open){selectedId=b.dataset.inspect||b.dataset.open;go('map');return;}
    if(b.dataset.node){selectNode(b.dataset.node);return;}
    if(b.dataset.practice){startSession([b.dataset.practice]);return;}
    switch(b.dataset.action){
      case 'add-property':if($$('#property-rows .property-row').length>=100){toast('אפשר להוסיף עד 100 תכונות לפריט.');return;}$('#property-rows').insertAdjacentHTML('beforeend',propertyRow());updatePropertyEditor();$('#property-rows .property-row:last-child textarea').focus();return;
      case 'remove-property':b.closest('.property-row').remove();if(!$('#property-rows .property-row'))$('#property-rows').innerHTML=propertyRow();updatePropertyEditor();return;
      case 'new-course':$('#course-dialog').showModal();return;
      case 'add':openEditor();return;
      case 'question-bank':questionListOpen=true;editingQuestionId=null;render();$('#question-bank-title')?.focus?.();return;
      case 'add-question':questionListOpen=true;editingQuestionId='__new__';render();return;
      case 'add-question-step':{const list=$('#question-steps-list'),count=$('[data-question-step]',list).length;if(count>=20){toast('אפשר להוסיף עד 20 שלבים לשאלה.');return;}list.insertAdjacentHTML('beforeend',questionStepEditorRow({prompt:'',choices:['','','',''],answer:0,explanation:''},count));return;}
      case 'remove-question-step':{const list=$('#question-steps-list'),rows=$('[data-question-step]',list);if(rows.length<=2){toast('שאלה מרובת שלבים חייבת לכלול לפחות שני שלבים.');return;}b.closest('[data-question-step]').remove();$('.question-step-title',list).forEach((title,index)=>title.textContent='שלב '+(index+1));return;}
      case 'close-question-bank':questionListOpen=false;editingQuestionId=null;render();return;
      case 'cancel-question-edit':editingQuestionId=null;render();return;
      case 'start':startSession();return;
      case 'open-map':go('map');return;
      case 'all-material':go('material');return;
      case 'next':if(!session||session.done)return;{const current=session.questions[session.index],steps=questionSteps(current.item);if(steps&&current.stepIndex<steps.length-1){current.stepIndex++;current.choices=shuffle(steps[current.stepIndex].choices.map((text,index)=>({text,index})));current.chosen=null;}else if(session.index+1>=session.questions.length)session.done=true;else session.index++;render();$('#practice-dialog')?.focus({preventScroll:true});return;}
      case 'end-session':if(session){session.done=true;render();$('#practice-dialog')?.focus({preventScroll:true});}return;
      case 'close-session':session=null;render();return;
      case 'reset-session':session=null;render();return;
      case 'retry':{const missed=session.questions.filter(q=>questionComplete(q)&&!questionCorrect(q)).map(q=>q.item.id);startSession(missed);return;}
      case 'delete-item':if(editingId&&confirm('למחוק את הפריט ואת הקשרים שמפנים אליו?')){const id=editingId;state.items=state.items.filter(i=>i.id!==id);state.items.forEach(i=>i.links=i.links.filter(linkId=>linkId!==id));state.questions.forEach(q=>{if(q.sourceItemId===id)q.sourceItemId=null;});if(!state.questions.some(q=>q.id===id))delete state.progress[id];save();$('#editor').close();render();toast('החומר התיאורטי נמחק. השאלות נשארו במאגר.');}return;
    }
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&session){session=null;render();return;}
    if(e.key==='Escape'&&questionListOpen){if(editingQuestionId!==null){editingQuestionId=null;render();}else{questionListOpen=false;render();}return;}
    if(e.target.closest('[data-open]')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();selectedId=e.target.closest('[data-open]').dataset.open;go('map');return;}
    if($('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||view!=='practice'||!session||session.done||e.altKey||e.ctrlKey||e.metaKey)return;
    if(/^[1-4]$/.test(e.key)){const q=session.questions[session.index];chooseAnswer(q.choices[Number(e.key)-1].index);}
  });
  document.addEventListener('change',e=>{if(e.target.id==='properties-enabled'){updatePropertyEditor();return;}if(e.target.id==='question-multistep'){const multi=e.target.checked;$('#single-question-fields').hidden=multi;$('#question-steps-section').hidden=!multi;return;}if(e.target.id==='show-question-answers'){showQuestionAnswers=e.target.checked;render();return;}if(e.target.dataset.difficulty){e.target.checked?selectedDifficulties.add(e.target.dataset.difficulty):selectedDifficulties.delete(e.target.dataset.difficulty);session=null;render();return;}if(e.target.id==='unit-select'){unitFilter=e.target.value;session=null;selectedId='';search='';filter='All';render();return;}if(e.target.id==='course-select'){state.selectedCourse=e.target.value;unitFilter=defaultUnit(state.selectedCourse);session=null;questionListOpen=false;editingQuestionId=null;selectedId='';search='';filter='All';save();render();}});
  document.addEventListener('input',e=>{if(e.target.id==='material-search'){search=e.target.value;$('#material-results').innerHTML=materialResults();hydrate($('#material-results'));}});
  function openData(){$('#data-error').textContent='';$('#data-dialog').showModal();}
  $('#data-button').addEventListener('click',openData);$('#mobile-data').addEventListener('click',openData);$('#backup-top').addEventListener('click',openData);$('#export-button').addEventListener('click',exportData);
  window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(['practice','map','material'].includes(h))go(h);});
  window.addEventListener('storage',e=>{if(e.key===KEY&&e.newValue){try{state=validate(JSON.parse(e.newValue));unitFilter=defaultUnit(state.selectedCourse);session=null;render();toast('הנתונים עודכנו מלשונית אחרת.');}catch{toast('לא ניתן לטעון את הנתונים שנשמרו בלשונית אחרת.');}}});
  hydrate();render();if(retiredCardsRemoved||cvPackInstalled)save();if(initialWarning)toast(initialWarning);
})();
