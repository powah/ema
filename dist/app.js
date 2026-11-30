const subject = subjects[0];
const lessons = subject.lessons;
const root = document.querySelector('#app');
const key = 'ema-mokosi.v1';
const steps = ['Suprask', 'Tyrinėk', 'Pasitikrink'];
let saved = {};
try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch { /* A fresh session remains usable. */ }
function update(id, patch) {
  try { saved = JSON.parse(localStorage.getItem(key)) || saved; } catch {}
  saved[id] = {...saved[id], ...patch};
  try { localStorage.setItem(key, JSON.stringify(saved)); } catch {
    const alert = document.querySelector('#alert');
    alert.hidden = false;
    alert.textContent = 'Naršyklė neleidžia išsaugoti pažangos. Šios sesijos metu gali toliau mokytis.';
  }
}
const state = l => saved[subject.id + '.' + l.id] || {};
const write = (l,patch) => update(subject.id + '.' + l.id,patch);
const solvedCount = l => Math.min(l.questions.length, state(l).practiceIndex ?? (state(l).done ? 2 : state(l).calcOK ? 1 : 0));
const isDone = l => solvedCount(l) === l.questions.length;
const status = l => isDone(l) ? 'Baigta' : state(l).started ? 'Pradėta' : 'Nepradėta';
const practiceTotal = lessons.reduce((sum,l) => sum + l.questions.length,0);
const fmt = n => Number(n.toFixed(2)).toLocaleString('lt-LT');
const lessonUrl = l => '#pamoka/' + l.id;
function art(l) { return '<span class="art '+l.color+'" aria-hidden="true">'+l.symbol+'</span>'; }
function cards() {
  return lessons.map(l=>`<a href="${lessonUrl(l)}" class="card">${art(l)}<div class="topic">${l.topic} · p. ${l.pages}</div><h3>${l.title}</h3><div class="meta"><span>◷ &nbsp;${l.minutes} min.</span><span>${solvedCount(l)}/${l.questions.length} užduočių</span></div></a>`).join('');
}
function nextLesson() {
  const started = lessons.filter(l=>state(l).started && !isDone(l)).sort((a,b)=>(state(b).visited||0)-(state(a).visited||0));
  return started[0] || lessons.find(l=>!isDone(l)) || lessons[0];
}
function meltChart(q) {
  const temp=q<=21?-10+q/2.1:q<=355?0:(q-355)/4.2;
  const pointX=41+q/439*293,pointY=120-temp*3.7;
  return `<svg viewBox="0 0 370 205" role="img" aria-label="Ledo šildymo grafikas. Gavus ${fmt(q)} kJ, temperatūra ${fmt(temp)} °C."><g fill="none" stroke="currentColor" opacity=".15"><path d="M41 46H334M41 83H334M41 120H334M41 157H334M108 38V157M175 38V157M241 38V157M308 38V157"/></g><g fill="none" stroke="currentColor" opacity=".7"><path d="M41 28V158H345"/></g><path d="M41 157L55 120H278L334 46V157Z" fill="#c4f1cc" opacity=".08"/><path d="M41 157L55 120H278L334 46" fill="none" stroke="#c2ffca" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${pointX} 157V${pointY}" stroke="currentColor" stroke-dasharray="3 4" opacity=".7"/><circle cx="${pointX}" cy="${pointY}" r="6" fill="#edffa3" stroke="#33448a" stroke-width="2"/><g font-family="system-ui" font-size="12" fill="currentColor"><text x="9" y="19">T, °C</text><text x="32" y="50" text-anchor="end">20</text><text x="32" y="124" text-anchor="end">0</text><text x="32" y="160" text-anchor="end">−10</text><text x="41" y="176">0</text><text x="278" y="176" text-anchor="middle">355</text><text x="334" y="176" text-anchor="middle">439</text><text x="336" y="198" text-anchor="end">Q, kJ</text></g></svg>`;
}
function home(){
 const l=nextLesson(), s=state(l);
 root.innerHTML=`<div class="crumb">Mano studija <i>/</i> Fizika</div><div class="pagehead"><div><p class="over">MOKYMOSI STUDIJA</p><h1>Šilumos laboratorija<span>.</span></h1><p>Pasiruošk fizikos kontroliniui apie medžiagų būsenų kitimą ir šiluminius įrenginius.</p></div></div>
 <section class="hero"><div class="heroCopy"><p class="eyebrow"><b></b>${isDone(l)?'PAKARTOK PAMOKĄ':s.started?'TĘSK PAMOKĄ':'REKOMENDUOJAMA PAMOKA'}</p><h2>${l.title}</h2><p>${l.goal}</p><a class="primary" href="${lessonUrl(l)}">${isDone(l)?'Kartoti pamoką':s.started?'Tęsti pamoką':'Pradėti pamoką'}</a><small>◷ &nbsp;${l.minutes} min.</small></div><div class="blueprint">${l.id==="lydymasis"?'<div class="blueLabel">1 kg ledo šildymas</div>'+meltChart(160)+'<div class="eq">Q = λ · m</div>':'<div class="blueLabel">Pamokos modelis</div><div class="heroFormula">'+l.formula+'</div><p>'+l.legend+'</p>'}</div></section>
 <div class="sectionTitle"><h2>Kontrolinio temos</h2><span>${lessons.length} pamokos · ${practiceTotal} užduotys</span></div><div class="cards">${cards()}</div><section class="mockLink"><div><p class="over">SKYRIAUS KARTOJIMAS</p><h2>Formulių atmintinė</h2><p>Visos svarbiausios skyriaus formulės, dydžiai ir vienetai vienoje vietoje.</p></div><a class="primary" href="#atmintine">Atverti atmintinę</a></section><section class="mockLink"><div><p class="over">SKYRIAUS KARTOJIMAS</p><h2>Bandomasis kontrolinis</h2><p>${examTasks.length} naujų užduočių. Pabaigoje sužinosi, kurias temas dar verta pakartoti.</p></div><a class="primary" href="#kontrolinis">Spręsti kontrolinį</a></section>`;
}
function progress(){
 const done=lessons.filter(isDone).length, current=lessons.filter(l=>state(l).started&&!isDone(l)).length;
 const solved=lessons.reduce((sum,l)=>sum+solvedCount(l),0);
 const examAnswers=saved.exam?.answers?.length||0;
 root.innerHTML=`<div class="crumb">Mano studija <i>/</i> Pažanga</div><p class="over">9 KLASĖ · FIZIKA</p><h1>Mano pažanga<span>.</span></h1><div class="summary"><h2>${solved} iš ${practiceTotal} užduočių įveikta</h2><progress value="${solved}" max="${practiceTotal}"></progress><p>${done} pamokos baigtos · ${current} pradėta · ${lessons.length-done-current} nepradėta</p></div><div class="sectionTitle"><h2>Kur sustojai?</h2></div><div class="rows">${lessons.map(l=>`<a href="${lessonUrl(l)}">${art(l)}<div><strong>${l.title}</strong><small>${solvedCount(l)} iš ${l.questions.length} užduočių</small></div><span>${status(l)}</span></a>`).join('')}</div><section class="mockLink"><div><h2>Bandomasis kontrolinis</h2><p>${examAnswers>=examTasks.length?"Paskutinis rezultatas – "+examScore()+" iš "+examTasks.length+".":examAnswers?"Atsakyta į "+examAnswers+" iš "+examTasks.length+" klausimų.":"Dar nespręstas."}</p></div><a class="primary" href="#kontrolinis">Atidaryti</a></section><p class="saveNote">Pažanga automatiškai išsaugoma šioje naršyklėje. Išvalius svetainės duomenis, ji išsitrins.</p>`;
}
function lesson(l){
 const s=state(l),step=s.step||0;
 root.innerHTML=`<div class="crumb"><a href="#mokymasis">Fizikos dirbtuvės</a><i>/</i>${l.topic}</div><p class="over">9 KLASĖ · FIZIKA</p><h1>${l.title}<span>.</span></h1><p class="intro">${l.goal}</p><p class="source">„Horizontai. Fizika 9“, I dalis · p. ${l.pages} · apie ${l.minutes} min.</p><div class="steps" aria-label="Pamokos žingsniai">${steps.map((s,i)=>`<button data-step="${i}" ${i===step?'aria-current="step"':''}>${i+1}. ${s}</button>`).join('')}</div><div id="activity"></div>`;
 const panel=document.querySelector('#activity');
 if(step===0) panel.innerHTML=`<section class="paper study"><p class="over">PAGALVOK</p><h2>${l.hook}</h2><p>${l.theory}</p><div class="formula">${l.formula}<small>${l.legend}</small></div>
 <nav class="study-nav" aria-label="Pamokos turinys">${l.study.sections.map(([title],i)=>`<button type="button" data-section="theory-${i}">${title}</button>`).join('')}<button type="button" data-section="examples">Išspręsti pavyzdžiai</button></nav>
 ${l.study.sections.map(([title,body,visual],i)=>`<section class="theory-section" id="theory-${i}"><h3>${title}</h3><p>${body}</p>${visual?`<div class="table-wrap">${visual}</div>`:''}</section>`).join('')}
 <section class="theory-section" id="examples"><h2>Išspręsti pavyzdžiai</h2>${l.study.examples.map(([title,question,solution])=>`<article class="worked-example"><h3>${title}</h3><p>${question}</p><details><summary>Rodyti sprendimą žingsniais</summary><ol>${solution.map(line=>`<li>${line}</li>`).join('')}</ol></details></article>`).join('')}</section>
 <section class="theory-section"><h3>Paaiškink savais žodžiais</h3><p>${l.explainPrompt[0]}</p><label for="explanation">Mano paaiškinimas</label><textarea id="explanation" rows="4" placeholder="Parašyk savo mintis…"></textarea><details><summary>Palyginti su pavyzdiniu paaiškinimu</summary><p>${l.explainPrompt[1]}</p></details></section>
 <aside class="remember"><h3>Įsidėmėk</h3><p>${l.study.remember}</p></aside><button data-step="1" class="primary">Išbandyti modelį</button></section>`;
 panel.querySelectorAll('[data-section]').forEach(button=>button.onclick=()=>document.getElementById(button.dataset.section).scrollIntoView({behavior:'smooth',block:'start'}));
 const explanation=panel.querySelector('#explanation');
 if(explanation){explanation.value=s.explanation||'';explanation.oninput=()=>write(l,{explanation:explanation.value});}
 if(step===1){
   const value=s.value??l.initial;
   const control=l.choices?`<select id="inputValue">${l.choices.map((opt,i)=>`<option value="${i}" ${i===value?'selected':''}>${opt}</option>`).join('')}</select>`:`<input id="inputValue" type="range" min="${l.min}" max="${l.max}" step="${l.stepSize}" value="${value}">`;
   panel.innerHTML=`<section class="paper"><p class="over">VIRTUALUS BANDYMAS</p><h2>Patikrink, kas pasikeis</h2><p>${l.lab}</p><div class="lab"><label>${l.control} <output id="val"></output>${control}</label><div class="reading" aria-live="polite"><strong id="result"></strong><p id="explain"></p></div><div id="plot"></div></div><button class="primary" data-step="2">Pasitikrinti supratimą</button></section>`;
   const field=document.querySelector('#inputValue');
   function draw(){const v=Number(field.value), [heading,detail]=l.result(v);document.querySelector('#val').textContent=l.choices?'':fmt(v)+' '+l.su;document.querySelector('#result').textContent=heading;document.querySelector('#explain').textContent=detail;if(l.id==='lydymasis')document.querySelector('#plot').innerHTML=meltChart(v);}
   field.oninput=()=>{write(l,{value:Number(field.value)});draw();};draw();
 }
 if(step===2) quiz(l,panel);
 root.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{write(l,{step:Number(b.dataset.step)});lesson(l);document.querySelector('#activity').scrollIntoView({block:'nearest'});});
}
function quiz(l,panel){
 const s=state(l);
 const reviewing=Number.isInteger(s.reviewIndex);
 const index=reviewing?s.reviewIndex:solvedCount(l);
 const total=l.questions.length;
 if(index>=total){
  const next=lessons[lessons.indexOf(l)+1];
  panel.innerHTML=`<section class="paper"><p class="over">PAMOKA BAIGTA</p><h2>Įveiktos visos ${total} užduotys!</h2><p>${l.study.remember}</p><a class="primary" href="${next?lessonUrl(next):'#kontrolinis'}">${next?'Kita pamoka':'Spręsti kontrolinį'}</a> <button id="repeat" type="button">Kartoti užduotis</button></section>`;
  panel.querySelector('#repeat').onclick=()=>{write(l,{reviewIndex:0,draft:''});quiz(l,panel);};
  return;
 }
 const [level,question,options,answer,solution,hint]=l.questions[index];
 const choice=Array.isArray(options);
 panel.innerHTML=`<form class="paper"><div class="quiz-progress"><span class="over">UŽDUOTIS ${index+1} IŠ ${total}</span><span class="level">${level}</span></div><progress value="${index}" max="${total}" aria-label="Užduočių pažanga"></progress><h2>${question}</h2>${choice?'<fieldset><legend>Pasirink atsakymą</legend>'+options.map((o,i)=>`<label class="option"><input type="radio" name="response" value="${i}" required> ${o}</label>`).join('')+'</fieldset>':`<label class="answer">Tavo atsakymas (${options})<input type="text" inputmode="decimal" maxlength="32" required name="response" autocomplete="off"></label>`}${hint?`<details><summary>Užuomina</summary><p>${hint}</p></details>`:''}<div class="feedback" aria-live="polite"></div><button class="primary" type="submit">Tikrinti atsakymą</button></form>`;
 const form=panel.querySelector('form'), feedback=form.querySelector('.feedback'), button=form.querySelector('button[type="submit"]');
 if(!choice) {
   form.elements.response.value=s.draft||'';
   form.elements.response.oninput=()=>write(l,{draft:form.elements.response.value});
 }
 form.onsubmit=event=>{
   event.preventDefault();
   const raw=String(new FormData(form).get('response')??'').trim().replace(',','.');
   const valid=/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(raw);
   const ok=valid&&sameAnswer(Number(raw),answer);
   if(!ok){
     feedback.className='feedback incorrect';
     feedback.textContent='Dar ne visai. '+(hint||'Perskaityk pasirinkimus ir prisimink, ką sužinojai pamokoje.');
     return;
   }
   const next=index+1;
   write(l,reviewing?{reviewIndex:next===total?null:next,draft:''}:{practiceIndex:next,done:next===total,draft:''});
   feedback.className='feedback correct';
   feedback.innerHTML='<strong>Teisingai!</strong><p>'+solution+'</p>';
   for(const input of form.querySelectorAll('input'))input.disabled=true;
   form.onsubmit=e=>{e.preventDefault();quiz(l,panel);panel.querySelector('h2').scrollIntoView({block:'nearest'});};
   button.textContent=next===total?'Baigti pamoką':'Kita užduotis';
   button.focus();
 };
}
function reference(){
 const formulas=[
  ['Šilimas ir vėsimas','Q = cmΔT','c – savitoji šiluma, J/(kg·°C). ΔT – temperatūros pokytis.','balansas'],
  ['Lydymasis ir kietėjimas','Q = λm','λ – savitoji lydymosi šiluma, J/kg.','lydymasis'],
  ['Garavimas ir kondensacija','Q = Lm','L – savitoji garavimo šiluma, J/kg.','virimas'],
  ['Kuro degimas','Q = qm','q – savitoji kuro degimo šiluma, J/kg.','kuras'],
  ['Masė iš tūrio','m = ρV','ρ – tankis, kg/m³; V – tūris, m³.','kuras'],
  ['Šilumos balansas','Q atiduota = Q gauta','Suskaičiuok visus reikšmingus šilumos mainus.','balansas'],
  ['Darbas ir galia','A = Pt','A – darbas, J; P – galia, W; t – laikas, s.','naudingumas'],
  ['Variklio naudingumas','η = A/Q · 100 %','A ir Q turi būti tais pačiais energijos vienetais.','naudingumas'],
  ['Šilumos siurblys','COP = Q/E','Q – šiluma namams, E – suvartota elektra.','siurbliai']
 ];
 root.innerHTML=`<div class="crumb"><a href="#mokymasis">Fizikos dirbtuvės</a><i>/</i>Kartojimas</div><h1>Formulių atmintinė<span>.</span></h1><p class="intro">Skyriaus apibendrinimas · vadovėlio p. 89–91</p><section class="paper study"><div class="table-wrap"><table><thead><tr><th>Reiškinys</th><th>Formulė</th><th>Dydžiai ir vienetai</th></tr></thead><tbody>${formulas.map(([name,formula,description,id])=>`<tr><td><a href="#pamoka/${id}">${name}</a></td><td><strong>${formula}</strong></td><td>${description}</td></tr>`).join('')}</tbody></table></div><h2>Dažniausiai naudojamos vertės</h2><ul><li>Ledo savitoji lydymosi šiluma ≈ 334 kJ/kg.</li><li>Vandens savitoji garavimo šiluma ties 100 °C ≈ 2260 kJ/kg.</li><li>Vandens savitoji šiluma ≈ 4,2 kJ/(kg·°C), ledo ≈ 2,1 kJ/(kg·°C).</li></ul><h2>Vienetų keitimas</h2><div class="formula">1 kg = 1000 g<small>1 l = 0,001 m³ · 1 MJ = 1000 kJ = 1 000 000 J · 1 kWh = 3,6 MJ · 1 h = 3600 s</small></div><h2>Uždavinio sprendimo strategija</h2><ol><li>Užrašyk duotus dydžius bei nežinomą dydį.</li><li>Paversk vienetus į suderintus vienetus.</li><li>Nustatyk, kokie procesai vyksta, ir pasirink formules.</li><li>Apskaičiuok kiekvieną etapą. Jei reikia, naudok energijos balansą.</li><li>Patikrink atsakymo vienetą ir ar jis fiziškai pagrįstas.</li></ol><a class="primary" href="#kontrolinis">Išbandyti žinias</a></section>`;
}
function route(){
 const id=location.hash.split('/')[1], l=location.hash.startsWith('#pamoka/')&&lessons.find(l=>l.id===id);
 const isProgress=location.hash==='#pazanga';
 document.querySelector('#learnLink').toggleAttribute('data-active',!isProgress);document.querySelector('#progressLink').toggleAttribute('data-active',isProgress);
 if(l){write(l,{started:true,visited:Date.now()});lesson(l);}else if(isProgress)progress();else if(location.hash==="#kontrolinis")exam();else if(location.hash==="#atmintine")reference();else home();
 document.title=(l?l.title:isProgress?'Mano pažanga':'Fizikos dirbtuvės')+' · Ema mokosi';window.scrollTo(0,0);root.focus({preventScroll:true});
}
window.addEventListener('hashchange',route);route();
