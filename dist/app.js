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
const status = l => state(l).done ? 'Baigta' : state(l).started ? 'Pradėta' : 'Nepradėta';
const fmt = n => Number(n.toFixed(2)).toLocaleString('lt-LT');
const lessonUrl = l => '#pamoka/' + l.id;
function art(l) { return '<span class="art '+l.color+'" aria-hidden="true">'+l.symbol+'</span>'; }
function cards() {
  return lessons.map(l=>`<a href="${lessonUrl(l)}" class="card">${art(l)}<div class="topic">${l.topic} · p. ${l.pages}</div><h3>${l.title}</h3><div class="meta"><span>◷ &nbsp;${l.minutes} min.</span><span>${status(l)}</span></div></a>`).join('');
}
function nextLesson() {
  const started = lessons.filter(l=>state(l).started && !state(l).done).sort((a,b)=>(state(b).visited||0)-(state(a).visited||0));
  return started[0] || lessons.find(l=>!state(l).done) || lessons[0];
}
function meltChart(q) {
  const temp=q<=21?-10+q/2.1:q<=355?0:(q-355)/4.2;
  const pointX=41+q/439*293,pointY=120-temp*3.7;
  return `<svg viewBox="0 0 370 205" role="img" aria-label="Ledo šildymo grafikas. Gavus ${fmt(q)} kJ, temperatūra ${fmt(temp)} °C."><g fill="none" stroke="currentColor" opacity=".15"><path d="M41 46H334M41 83H334M41 120H334M41 157H334M108 38V157M175 38V157M241 38V157M308 38V157"/></g><g fill="none" stroke="currentColor" opacity=".7"><path d="M41 28V158H345"/></g><path d="M41 157L55 120H278L334 46V157Z" fill="#c4f1cc" opacity=".08"/><path d="M41 157L55 120H278L334 46" fill="none" stroke="#c2ffca" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M${pointX} 157V${pointY}" stroke="currentColor" stroke-dasharray="3 4" opacity=".7"/><circle cx="${pointX}" cy="${pointY}" r="6" fill="#edffa3" stroke="#33448a" stroke-width="2"/><g font-family="system-ui" font-size="12" fill="currentColor"><text x="9" y="19">T, °C</text><text x="32" y="50" text-anchor="end">20</text><text x="32" y="124" text-anchor="end">0</text><text x="32" y="160" text-anchor="end">−10</text><text x="41" y="176">0</text><text x="278" y="176" text-anchor="middle">355</text><text x="334" y="176" text-anchor="middle">439</text><text x="336" y="198" text-anchor="end">Q, kJ</text></g></svg>`;
}
function home(){
 const l=nextLesson(), s=state(l);
 root.innerHTML=`<div class="crumb">Mano studija <i>/</i> Fizika</div><div class="pagehead"><div><p class="over">MOKYMOSI STUDIJA</p><h1>Šilumos laboratorija<span>.</span></h1><p>Pasiruošk fizikos kontroliniui apie medžiagų būsenų kitimą ir šiluminius įrenginius.</p></div></div>
 <section class="hero"><div class="heroCopy"><p class="eyebrow"><b></b>${s.done?'PAKARTOK PAMOKĄ':s.started?'TĘSK PAMOKĄ':'REKOMENDUOJAMA PAMOKA'}</p><h2>${l.title}</h2><p>${l.goal}</p><a class="primary" href="${lessonUrl(l)}">${s.done?'Kartoti pamoką':s.started?'Tęsti pamoką':'Pradėti pamoką'}</a><small>◷ &nbsp;${l.minutes} min.</small></div><div class="blueprint">${l.id==="lydymasis"?'<div class="blueLabel">1 kg ledo šildymas</div>'+meltChart(160)+'<div class="eq">Q = λ · m</div>':'<div class="blueLabel">Pamokos modelis</div><div class="heroFormula">'+l.formula+'</div><p>'+l.legend+'</p>'}</div></section>
 <div class="sectionTitle"><h2>Kontrolinio temos</h2><span>${lessons.length} pamokos</span></div><div class="cards">${cards()}</div><section class="mockLink"><div><p class="over">SKYRIAUS KARTOJIMAS</p><h2>Bandomasis kontrolinis</h2><p>9 naujos užduotys. Pabaigoje sužinosi, kurias temas dar verta pakartoti.</p></div><a class="primary" href="#kontrolinis">Spręsti kontrolinį</a></section>`;
}
function progress(){
 const done=lessons.filter(l=>state(l).done).length, current=lessons.filter(l=>state(l).started&&!state(l).done).length;
 root.innerHTML=`<div class="crumb">Mano studija <i>/</i> Pažanga</div><p class="over">9 KLASĖ · FIZIKA</p><h1>Mano pažanga<span>.</span></h1><div class="summary"><h2>${done} iš ${lessons.length} pamokų baigta</h2><progress value="${done}" max="${lessons.length}"></progress><p>${current} pradėta · ${lessons.length-done-current} nepradėta</p></div><div class="sectionTitle"><h2>Kur sustojai?</h2></div><div class="rows">${lessons.map(l=>`<a href="${lessonUrl(l)}">${art(l)}<div><strong>${l.title}</strong><small>${state(l).done?'Abu patikrinimai įveikti':state(l).started?'Žingsnis '+((state(l).step||0)+1)+' iš 3 · '+steps[state(l).step||0]:'Galima pradėti'}</small></div><span>${status(l)}</span></a>`).join('')}</div><section class="mockLink"><div><h2>Bandomasis kontrolinis</h2><p>${saved.exam?.finished?"Paskutinis rezultatas – "+examScore()+" iš 9.":saved.exam?.answers?.length?"Atsakyta į "+saved.exam.answers.length+" iš 9 klausimų.":"Dar nespręstas."}</p></div><a class="primary" href="#kontrolinis">Atidaryti</a></section><p class="saveNote">Pažanga automatiškai išsaugoma šioje naršyklėje. Išvalius svetainės duomenis, ji išsitrins.</p>`;
}
function lesson(l){
 const s=state(l),step=s.step||0;
 root.innerHTML=`<div class="crumb"><a href="#mokymasis">Fizikos dirbtuvės</a><i>/</i>${l.topic}</div><p class="over">9 KLASĖ · FIZIKA</p><h1>${l.title}<span>.</span></h1><p class="intro">${l.goal}</p><p class="source">„Horizontai. Fizika 9“, II dalis · p. ${l.pages}</p><div class="steps" aria-label="Pamokos žingsniai">${steps.map((s,i)=>`<button data-step="${i}" ${i===step?'aria-current="step"':''}>${i+1}. ${s}</button>`).join('')}</div><div id="activity"></div>`;
 const panel=document.querySelector('#activity');
 if(step===0) panel.innerHTML=`<section class="paper"><p class="over">PAGALVOK</p><h2>${l.hook}</h2><p>${l.theory}</p><div class="formula">${l.formula}<small>${l.legend}</small></div><button data-step="1" class="primary">Išbandyti modelį</button></section>`;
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
 if(s.done&&!s.review){panel.innerHTML=`<section class="paper"><p class="over">PAMOKA BAIGTA</p><h2>Abu patikrinimai įveikti!</h2><p>${l.solution} ${l.why}</p><a class="primary" href="#pazanga">Mano pažanga</a> <button id="repeat" type="button">Kartoti užduotis</button></section>`;panel.querySelector("#repeat").onclick=()=>{write(l,{review:true,calcOK:false,draft:""});quiz(l,panel);};return;}
 const concept=!!s.calcOK;
 panel.innerHTML=`<form class="paper"><p class="over">UŽDUOTIS ${concept?'2':'1'} IŠ 2</p><h2>${concept?l.check:l.question}</h2>${concept?'<fieldset><legend>Pasirink atsakymą</legend>'+l.options.map((o,i)=>`<label class="option"><input type="radio" name="choice" value="${i}" required> ${o}</label>`).join('')+'</fieldset>':`<label class="answer">Tavo atsakymas (${l.unit})<input autofocus type="text" inputmode="decimal" maxlength="32" required name="number" autocomplete="off"></label><details><summary>Užuomina</summary><p>${l.hint}</p></details>`}<p class="feedback" aria-live="polite"></p><button class="primary" type="submit">Tikrinti atsakymą</button></form>`;
 const form=panel.querySelector('form'), feedback=form.querySelector('.feedback');
 if(!concept) {form.elements.number.value=s.draft||'';form.elements.number.oninput=()=>write(l,{draft:form.elements.number.value});}
 if(concept) feedback.textContent=l.solution;
 form.onsubmit=event=>{event.preventDefault();const data=new FormData(form);const raw=String(data.get('number')||'').trim().replace(',','.');
 const ok=concept?Number(data.get('choice'))===l.correct:/^\d+(\.\d+)?$/.test(raw)&&Number(raw)===l.answer;
 if(!ok){feedback.textContent=concept?'Pabandyk dar kartą. '+l.why:'Dar kartą patikrink skaičiavimą. '+l.hint;return;}
 write(l,concept?{done:true,review:false}:{calcOK:true});quiz(l,panel);panel.querySelector('h2').tabIndex=-1;panel.querySelector('h2').focus();};
}
function route(){
 const id=location.hash.split('/')[1], l=location.hash.startsWith('#pamoka/')&&lessons.find(l=>l.id===id);
 const isProgress=location.hash==='#pazanga';
 document.querySelector('#learnLink').toggleAttribute('data-active',!isProgress);document.querySelector('#progressLink').toggleAttribute('data-active',isProgress);
 if(l){write(l,{started:true,visited:Date.now()});lesson(l);}else if(isProgress)progress();else if(location.hash==="#kontrolinis")exam();else home();
 document.title=(l?l.title:isProgress?'Mano pažanga':'Fizikos dirbtuvės')+' · Ema mokosi';window.scrollTo(0,0);root.focus({preventScroll:true});
}
window.addEventListener('hashchange',route);route();
