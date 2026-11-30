// Two transfer tasks per lesson. Keep existing tasks first to preserve saved answers.
const examTasks=[
 ['lydymasis','Kokį šilumos kiekį atiduoda 0 °C temperatūros 0,4 kg vandens visiškai sušaldamas? λ = 334 kJ/kg.','kJ',133.6,'334 · 0,4 = 133,6 kJ.'],
 ['garavimas','Kuris pokytis sulėtins skalbinių džiūvimą, jei kitos sąlygos išliks vienodos?',['Stipresnis vėjas','Drėgnesnis oras','Aukštesnė oro temperatūra'],1,'Drėgname ore grynasis garavimo greitis mažesnis.'],
 ['virimas','Kur vyksta garų susidarymas skysčiui verdant?',['Tik paviršiuje','Tik ties dugnu','Visame skystyje'],2,'Verdant garų burbuliukai susidaro skysčio viduje.'],
 ['kuras','Kiek kilogramų kuro reikia visiškai sudeginti, kad išsiskirtų 90 MJ šilumos, jei q = 30 MJ/kg?','kg',3,'m = Q / q = 90 / 30 = 3 kg.'],
 ['balansas','Karštas kūnas atidavė 25 kJ. Indas gavo 4 kJ. Kiek gavo vanduo, jei kitų šilumos nuostolių nėra?','kJ',21,'Vandeniui tenka 25 − 4 = 21 kJ.'],
 ['tyrimas','Bandymo metu 100 g ledo išlydyti teko 33 kJ. Kokia išmatuota savitoji lydymosi šiluma?','kJ/kg',330,'λ = 33 / 0,1 = 330 kJ/kg.'],
 ['varikliai','Kuris taktas keturtakčiame variklyje eina iškart po suspaudimo?',['Išmetimas','Darbo taktas','Įsiurbimas'],1,'Po suspaudimo karštos besiplečiančios dujos stumia stūmoklį.'],
 ['naudingumas','Variklis gavo 800 kJ energijos. Jo naudingumas 25 %. Kiek naudingo darbo jis atliko?','kJ',200,'A = 0,25 · 800 = 200 kJ.'],
 ['siurbliai','Siurblys į namus perdavė 12 kWh šilumos ir sunaudojo 3 kWh elektros. Kiek šilumos paimta iš aplinkos?','kWh',9,'Energijos balansas duoda 12 − 3 = 9 kWh.'],
 ['lydymasis','Kaitinant ledą pastovia galia, temperatūra 0–3 min. kilo nuo −15 °C iki 0 °C, 3–15 min. nekito, 15–20 min. kilo iki 25 °C. Kiek minučių vyko lydymasis?','min.',12,'Lydymasis vyksta horizontalioje atkarpoje: 15 − 3 = 12 min.'],
 ['garavimas','Iš dviejų vienodų indų vanduo garavo 40 min. Viename išgaravo 12 g, kitame – 18 g. Kiek kartų antrajame garavimas buvo spartesnis?','kartai',1.5,'18/12 = 1,5, nes laikas vienodas.'],
 ['virimas','Kiek energijos reikia 0,25 kg 20 °C vandens pašildyti iki 100 °C ir visiškai išgarinti? c = 4,2 kJ/(kg·°C), L = 2260 kJ/kg.','kJ',649,'Q = 4,2·0,25·80 + 2260·0,25 = 84 + 565 = 649 kJ.'],
 ['kuras','Iš 3 l kuro išsiskyrė energija. Tankis 800 kg/m³, q = 42 MJ/kg. Kiek energijos gauta?','MJ',100.8,'V = 0,003 m³; m = 800·0,003 = 2,4 kg; Q = 42·2,4 = 100,8 MJ.'],
 ['balansas','Į 0,5 kg 60 °C vandens dedama 0,5 kg 20 °C vandens. Šilumos nuostolių nėra. Kokia galutinė temperatūra?','°C',40,'Vienodos vandens masės, tad galutinė temperatūra (60+20)/2 = 40 °C.'],
 ['tyrimas','Kalorimetro eksperimente pradinis vanduo atidavė 37 kJ, tirpsmo vandeniui šildyti reikėjo 3,6 kJ. Ledo masė 0,1 kg. Nustatyk λ.','kJ/kg',334,'λ = (37−3,6)/0,1 = 334 kJ/kg.'],
 ['varikliai','Kuriame turbininės elektrinės mazge mechaninė energija virsta elektrine?',['Kondensatoriuje','Generatoriuje','Garų katile'],1,'Generatorius paverčia besisukančio veleno mechaninę energiją elektrine.'],
 ['naudingumas','Variklis 30 min. dirba 6 kW galia ir sunaudoja kurą, išskiriantį 36 MJ šilumos. Koks naudingumas?','%',30,'A = 6·1800 = 10800 kJ = 10,8 MJ; η = 10,8/36·100 % = 30 %.'],
 ['siurbliai','Šilumos siurblys namams perduoda 28 kWh, jo COP = 3,5. Kiek elektros sunaudota?','kWh',8,'E = Q/COP = 28/3,5 = 8 kWh.']
];
function sameAnswer(value, expected){return typeof value==='number'&&Math.abs(value-expected)<1e-8;}
function examScore(){return examTasks.filter((t,i)=>sameAnswer(saved.exam?.answers?.[i],t[3])).length;}
function exam(){
 const answers=saved.exam?.answers||[], i=answers.length;
 const top='<div class="crumb"><a href="#mokymasis">Fizikos dirbtuvės</a><i>/</i>Kartojimas</div><p class="over">9 KLASĖ · ŠILUMINIAI REIŠKINIAI</p><h1>Bandomasis kontrolinis<span>.</span></h1>';
 if(i>=examTasks.length){root.innerHTML=top+`<section class="paper"><h2>${examScore()} iš ${examTasks.length} teisingų atsakymų</h2><p>Peržiūrėk sprendimus ir grįžk į temą, kurią nori pakartoti.</p>${examTasks.map(([id,q,choices,correct,why],j)=>{const l=lessons.find(l=>l.id===id);const given=Array.isArray(choices)?choices[answers[j]]:fmt(answers[j])+' '+choices;return `<details><summary>${sameAnswer(answers[j],correct)?'✓ Teisingai':'↺ Pakartok'} · ${l.title}</summary><p>${q}</p><p>Tavo atsakymas – ${given}. ${why}</p><a href="${lessonUrl(l)}">Atverti pamoką</a></details>`;}).join('')}<button class="primary" id="again">Spręsti dar kartą</button></section>`;document.querySelector('#again').onclick=()=>{update('exam',{answers:[],finished:false});exam();};return;}
 const [,q,choices]=examTasks[i], choice=Array.isArray(choices);
 root.innerHTML=top+`<form class="paper"><p class="over">UŽDUOTIS ${i+1} IŠ ${examTasks.length}</p><progress value="${i}" max="${examTasks.length}" aria-label="Kontrolinio pažanga"></progress><h2>${q}</h2>${choice?'<fieldset><legend>Pasirink atsakymą</legend>'+choices.map((c,j)=>`<label class="option"><input type="radio" name="response" value="${j}" required> ${c}</label>`).join('')+'</fieldset>':`<label class="answer">Tavo atsakymas (${choices})<input type="text" name="response" inputmode="decimal" pattern="[0-9]+([,.][0-9]+)?" required></label>`}<button class="primary">${i===examTasks.length-1?'Rodyti rezultatą':'Patvirtinti atsakymą'}</button></form>`;
 const form=root.querySelector('form');form.onsubmit=e=>{e.preventDefault();const n=Number(String(new FormData(form).get('response')).replace(',','.'));update('exam',{answers:[...answers,n],finished:i===examTasks.length-1});exam();root.focus();};
}
