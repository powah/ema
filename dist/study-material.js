// Original explanations and exercises aligned with the photographed textbook.
// Each practice task has a stable position: the first two are the original tasks.
const studyMaterial = {
  lydymasis: {
    pages: '52–55', minutes: 25,
    sections: [
      ['Trys agregatinės būsenos', 'Kietojo kūno dalelės laikosi arti viena kitos ir virpa apie pastovias padėtis. Skystyje jos tebėra arti, bet gali slinkti viena pro kitą. Dujų dalelės juda laisvai ir yra gerokai toliau viena nuo kitos. Medžiagos cheminė sudėtis keičiantis būsenai išlieka tokia pati.'],
      ['Šeši faziniai virsmai', 'Vanduo gamtoje nuolat pereina iš vienos būsenos į kitą. Lydymasis, garavimas ir sublimacija reikalauja energijos. Kietėjant, kondensuojantis ir desublimuojant tokio pat virsmo metu energija atiduodama aplinkai.', '<table><thead><tr><th>Virsmas</th><th>Būsenos</th><th>Šiluma</th></tr></thead><tbody><tr><td>Lydymasis</td><td>Kieta → skysta</td><td>Gaunama</td></tr><tr><td>Kietėjimas</td><td>Skysta → kieta</td><td>Atiduodama</td></tr><tr><td>Garavimas</td><td>Skysta → dujinė</td><td>Gaunama</td></tr><tr><td>Kondensacija</td><td>Dujinė → skysta</td><td>Atiduodama</td></tr><tr><td>Sublimacija</td><td>Kieta → dujinė</td><td>Gaunama</td></tr><tr><td>Desublimacija</td><td>Dujinė → kieta</td><td>Atiduodama</td></tr></tbody></table>'],
      ['Lydymasis ir kietėjimas', 'Gryna kristalinė medžiaga esant pastoviam slėgiui lydosi tam tikroje temperatūroje. Ledas normaliomis sąlygomis lydosi ties 0 °C. Kol ledas lydosi, dalelių tarpusavio sąveikos energija kinta, o temperatūra lieka pastovi. Kietėjant dalelės išsidėsto tvarkingiau ir energija atiduodama. Grynos medžiagos kietėjimo temperatūra lygi lydymosi temperatūrai. Amorfinės medžiagos, pavyzdžiui, stiklas, kaitinamos palaipsniui minkštėja. Cukrus vandenyje tirpsta, nes susidaro tirpalas – tai kitoks procesas nei lydymasis.'],
      ['Ką reiškia savitoji lydymosi šiluma?', 'λ yra energija, reikalinga 1 kg medžiagos išlydyti jos lydymosi temperatūroje. SI vienetas J/kg. Ledui λ ≈ 334 000 J/kg = 334 kJ/kg. Q = λm, m = Q/λ, λ = Q/m. Jei kūnas dar šaltesnis už lydymosi temperatūrą, pirmiausia reikia apskaičiuoti šildymą pagal Q = cmΔT.'],
      ['Temperatūros grafiko skaitymas', 'Jei kaitinimo galia pastovi, laikas proporcingas suteiktai šilumai. Kylanti atkarpa rodo temperatūros didėjimą vienoje būsenoje, horizontali atkarpa – fazinį virsmą. Atvėsinant kreivė leidžiasi, bet kietėjimo metu vėl susidaro horizontali atkarpa. Kuo didesnė masė arba savitoji lydymosi šiluma, tuo ilgiau esant tai pačiai galiai užtrunka virsmas.']
    ],
    examples: [
      ['Išlydyti ledą', '0,75 kg ledo yra 0 °C. Kiek energijos reikia jam išlydyti?', ['Duota m = 0,75 kg, λ = 334 kJ/kg.', 'Q = λm = 334 · 0,75.', 'Q = 250,5 kJ.']],
      ['Kaitinimas ir lydymasis', '0,5 kg ledo nuo −20 °C sušildomas iki 0 °C ir visiškai išlydomas. c = 2,1 kJ/(kg·°C).', ['Q₁ = cmΔT = 2,1 · 0,5 · 20 = 21 kJ.', 'Q₂ = λm = 334 · 0,5 = 167 kJ.', 'Q = Q₁ + Q₂ = 188 kJ.']]
    ],
    remember: 'Fazinio virsmo metu temperatūra gali nekisti, nors kūno vidinė energija kinta. Q = cmΔT skirta temperatūros kitimui, o Q = λm – lydymuisi ir kietėjimui.',
    practice: [
      ['Sąvokos','Kuriame pavyzdyje vyksta lydymasis?',['Druska ištirpsta sriuboje','Sviestas nuo šilumos tampa skystas','Vanduo išdžiūsta'],1,'Sviestas keičia agregatinę būseną iš kietos į skystą.'],
      ['Sąvokos','Kietėjant 0 °C vandeniui, jo vidinė energija…',['didėja','nekinta','mažėja'],2,'Kietėdamas vanduo atiduoda šilumą.'],
      ['Taikymas','Kiek šilumos atiduoda 150 g vandens, kai jis visiškai sušąla ties 0 °C? λ = 334 kJ/kg.','kJ',50.1,'m = 0,15 kg; Q = 334 · 0,15 = 50,1 kJ.','Paversk gramus kilogramais.'],
      ['Taikymas','0 °C ledui išlydyti suteikta 100,2 kJ. Kokia ledo masė? λ = 334 kJ/kg.','kg',0.3,'m = Q/λ = 100,2/334 = 0,3 kg.','Išreikšk m iš Q = λm.'],
      ['Analizė','Pastovios galios šildytuvas ledą šildo 2 min., o šis lydosi 10 min. Kiek kartų daugiau energijos sunaudojama lydymuisi nei ledo šildymui?','kartai',5,'Q = Pt, todėl Q₂/Q₁ = 10/2 = 5.','Galia per abu etapus yra vienoda.'],
      ['Iššūkis','Kiek energijos reikia 0,2 kg ledo nuo −10 °C sušildyti, išlydyti bei vandeniui sušilti iki 10 °C? c ledo = 2,1, c vandens = 4,2 kJ/(kg·°C), λ = 334 kJ/kg.','kJ',79.4,'Q = 2,1·0,2·10 + 334·0,2 + 4,2·0,2·10 = 4,2 + 66,8 + 8,4 = 79,4 kJ.','Atskirai suskaičiuok tris etapus.']
    ]
  },
  garavimas: {
    pages: '56–58', minutes: 20,
    sections: [
      ['Garavimo mechanizmas', 'Skysčio molekulės juda skirtingais greičiais. Didesnę kinetinę energiją turinčios molekulės prie paviršiaus gali įveikti kitų molekulių trauką ir ištrūkti į orą. Skystis dėl to netenka dalies energijos. Jei šiluma netiekiama pakankamai greitai, jo temperatūra mažėja. Štai kodėl prakaitas vėsina odą.'],
      ['Kas lemia garavimo greitį?', 'Didėjant temperatūrai, daugiau molekulių pajėgia palikti skystį. Didesnis atviras paviršius suteikia daugiau vietų molekulėms ištrūkti. Vėjas pašalina susikaupusius garus, o sausame ore mažiau garų grįžta į skystį. Skirtingi skysčiai garuoja nevienodai, nes skiriasi jų dalelių tarpusavio sąveika.', '<table><thead><tr><th>Sąlyga</th><th>Garavimo pokytis</th><th>Pavyzdys</th></tr></thead><tbody><tr><td>Aukštesnė temperatūra</td><td>Spartėja</td><td>Skalbiniai saulėje</td></tr><tr><td>Didesnis paviršius</td><td>Spartėja</td><td>Plačiai išskleistas rankšluostis</td></tr><tr><td>Judantis oras</td><td>Spartėja</td><td>Vėdinamas kambarys</td></tr><tr><td>Didesnė oro drėgmė</td><td>Lėtėja</td><td>Drėgnas rūsys</td></tr></tbody></table>'],
      ['Kondensacija ir rasos taškas', 'Garų molekulės vėl suartėja ir sudaro skystį. Kondensacija vyksta intensyviau garams atvėsus. Kai drėgnas oras prie šalto paviršiaus atšąla iki rasos taško, jo vandens garai gali kondensuotis. Taip susidaro rasa, rūkas ir rasojantys langai. Kondensuojantis energija perduodama aplinkai.'],
      ['Garavimas ir kondensacija vienu metu', 'Uždarytame inde molekulės iš skysčio ištrūksta ir iš dujų grįžta į skystį. Esant pastoviai temperatūrai po kurio laiko jų srautai gali susilyginti. Tuomet vyksta dinaminė pusiausvyra: skysčio masė vidutiniškai nebekinta. Atvirame inde garai išsisklaido, todėl skystis dažniausiai mažėja.'],
      ['Tyrimas: kaip palyginti garavimo spartą?', 'Į du vienodos formos indus įpilk vienodą kambario temperatūros vandens kiekį. Vieną palik vietoje, o prie kito sudaryk oro srautą ventiliatoriumi. Po vienodo laiko pasverk abu indus. Keisti reikia tik vieną tiriamą sąlygą. Iš masės sumažėjimo apskaičiuosi, kuriame inde vanduo garavo sparčiau.']
    ],
    examples: [
      ['Garavimo sparta','Per 30 min. iš lėkštės išgaravo 12 g vandens.', ['Sparta = masės pokytis / laikas.', '12/30 = 0,4 g/min.', 'Jei sąlygos nekistų, per 60 min. išgaruotų 24 g.']],
      ['Paaiškink rasojimą','Kodėl į šiltą kambarį įnešti šalti akiniai aprasoja?', ['Akiniai atšaldo šalia esantį orą.', 'Kai oras atvėsta iki rasos taško, vandens garai kondensuojasi.', 'Susidarę smulkūs skysčio lašeliai išsklaido šviesą, todėl pro akinius matyti prasčiau.']]
    ],
    remember: 'Garavimas vyksta paviršiuje ir žemesnėje už virimo temperatūroje. Garavimo metu skystis gali vėsti, o kondensuojantis šiluma išsiskiria.',
    practice: [
      ['Sąvokos','Kodėl garuodamas prakaitas vėsina kūną?',['Sugeria šilumą iš odos','Išskiria šilumą į odą','Pakeičia odos masę'],0,'Garavimui reikia energijos, kuri paimama iš odos.'],
      ['Sąvokos','Kur vyksta garavimas?',['Tik skysčio paviršiuje','Tik indo dugne','Vienodai visame skysčio tūryje'],0,'Garavimo metu molekulės ištrūksta nuo skysčio paviršiaus.'],
      ['Taikymas','Kuris skystis paprastai sparčiau garuos vienodomis sąlygomis: vanduo ar acetonas?',['Vanduo','Acetonas','Visi skysčiai garuoja vienodai'],1,'Acetonas lakesnis už vandenį, todėl vienodomis sąlygomis garuoja sparčiau.'],
      ['Taikymas','Per 20 min. vandens masė sumažėjo 16 g. Kokia vidutinė garavimo sparta?','g/min',0.8,'16/20 = 0,8 g/min.','Padalyk masės sumažėjimą iš laiko.'],
      ['Analizė','Norint tirti, kaip paviršiaus plotas veikia garavimą, kurias sąlygas reikia išlaikyti vienodas?',['Tik laiką','Pradinę masę, temperatūrą, skystį, orą ir laiką','Tik paviršiaus plotą'],1,'Kontroliuojamas tyrimas keičia tik paviršiaus plotą.'],
      ['Iššūkis','Uždarame inde nusistovėjo dinaminė pusiausvyra. Kas vyksta molekulių lygiu?',['Molekulės nustoja judėti','Garavimas vyksta, kondensacija sustoja','Garavimo ir kondensacijos spartos susilygina'],2,'Abu procesai toliau vyksta, tačiau skysčio masė vidutiniškai lieka pastovi.']
    ]
  },
  virimas: {
    pages: '59–63', minutes: 25,
    sections: [
      ['Kuo virimas skiriasi nuo garavimo?', 'Garavimo metu skystis praranda molekules paviršiuje. Verdant garų burbuliukai susidaro skysčio viduje, kyla į paviršių ir išleidžia garus. Prieš virimą matomi burbuliukai gali būti ištirpusios dujos. Verdant grynam skysčiui pastoviame slėgyje temperatūra nekinta, kol lieka skysčio.'],
      ['Slėgio ir virimo temperatūros ryšys', 'Skystis verda, kai jo sočiųjų garų slėgis pasiekia išorinį slėgį. Jūros lygyje grynas vanduo paprastai verda apie 100 °C. Kylant į kalnus slėgis krinta, todėl krinta ir virimo temperatūra. Greitpuodyje slėgis didesnis, todėl vanduo gali virti aukštesnėje temperatūroje.'],
      ['Savitoji garavimo ir kondensacijos šiluma', 'L nurodo energiją, reikalingą 1 kg skysčio paversti garais esant jo virimo temperatūrai. Vienetas J/kg. Vandeniui prie 100 °C L ≈ 2 260 000 J/kg. Naudojame Q = Lm, m = Q/L. Atvirkštinio virsmo metu tokiai pačiai masei susikondensavus toje temperatūroje atiduodamas tokio pat dydžio šilumos kiekis.'],
      ['Sublimacija ir desublimacija', 'Sausasis ledas (kietasis CO₂) normaliame slėgyje pereina tiesiai į dujinę būseną. Tai sublimacija, kuriai reikia energijos. Sniegas gali mažėti net esant neigiamai temperatūrai dėl sublimacijos. Šerkšnas gali susidaryti, kai vandens garai tiesiogiai virsta ledo kristalais – vyksta desublimacija. Sublimacijos šiluma taip pat gali būti išreiškiama energija masės vienetui.'],
      ['Nuo ledo iki garų', 'Vienoje užduotyje gali tekti sudėti kelis šilumos kiekius. Kai ledas šyla iki 0 °C, naudojama c ledo. Lydymosi etapui taikoma λm. Skystam vandeniui šylant iki virimo temperatūros naudojama c vandens. Verdant taikoma Lm. Grafiką skaityk iš eilės ir kiekvienai atkarpai pasirink jos formulę.', '<table><thead><tr><th>Etapas</th><th>Temperatūra</th><th>Formulė</th></tr></thead><tbody><tr><td>Ledas šyla</td><td>Didėja</td><td>Q = cmΔT</td></tr><tr><td>Ledas lydosi</td><td>0 °C</td><td>Q = λm</td></tr><tr><td>Vanduo šyla</td><td>Didėja</td><td>Q = cmΔT</td></tr><tr><td>Vanduo verda</td><td>100 °C</td><td>Q = Lm</td></tr></tbody></table>']
    ],
    examples: [
      ['Kondensuojasi garai','0,3 kg 100 °C vandens garų susikondensuoja.', ['Q = Lm.', 'Q = 2260 · 0,3 = 678 kJ.', 'Tiek šilumos atiduodama aplinkai.']],
      ['Nuo kambario temperatūros iki garų','0,5 kg vandens nuo 20 °C pašildomas iki 100 °C ir visas išgarinamas.', ['Q₁ = 4,2 · 0,5 · 80 = 168 kJ.', 'Q₂ = 2260 · 0,5 = 1130 kJ.', 'Q = 1298 kJ.']]
    ],
    remember: '100 °C yra gryno vandens virimo temperatūra tik maždaug normaliame atmosferos slėgyje. Virimo metu energija naudojama būsenai keisti.',
    practice: [
      ['Sąvokos','Kodėl kalnuose maistas verdančiame vandenyje dažnai gaminasi ilgiau?',['Vandens virimo temperatūra mažesnė','Vanduo nebegaruoja','Atmosferos slėgis didesnis'],0,'Mažesnio slėgio sąlygomis vanduo verda esant žemesnei temperatūrai.'],
      ['Sąvokos','Kaip vadinamas sausojo ledo virtimas dujomis?',['Lydymasis','Garavimas','Sublimacija'],2,'Kietoji būsena pereina tiesiai į dujinę.'],
      ['Taikymas','Kiek šilumos atiduoda 50 g vandens garų kondensuodamiesi ties 100 °C? L = 2260 kJ/kg.','kJ',113,'Q = 2260 · 0,05 = 113 kJ.','50 g = 0,05 kg.'],
      ['Taikymas','Verdančiam vandeniui suteikta 565 kJ vien garavimui. Kokia masė išgaravo, jei L = 2260 kJ/kg?','kg',0.25,'m = 565/2260 = 0,25 kg.','m = Q/L.'],
      ['Analizė','Jei galia pastovi, 0,5 kg vandens pašildyti iki virimo prireikė 84 kJ, o jam išgarinti – 1130 kJ. Kuris etapas ilgesnis?',['Šildymo','Garavimo','Abu vienodi'],1,'Esant tai pačiai galiai laikas proporcingas energijai.'],
      ['Iššūkis','Kiek energijos reikia 0,1 kg ledo, esančio 0 °C, paversti 100 °C garais? λ = 334, c = 4,2, L = 2260 (kJ vienetais).','kJ',301.4,'Q = 334·0,1 + 4,2·0,1·100 + 2260·0,1 = 33,4 + 42 + 226 = 301,4 kJ.','Sudėk lydymosi, vandens šildymo ir garavimo energijas.']
    ]
  },
  kuras: {
    pages: '64–67', minutes: 23,
    sections: [
      ['Kuras ir energijos virsmas', 'Degimas yra cheminė reakcija, kurios metu medžiaga reaguoja su oksidatoriumi ir išsiskiria energija. Kuro cheminė energija virsta vidine energija ir perduodama šilumos pavidalu. Kuras gali būti kietas (mediena, anglys), skystas (benzinas, dyzelinas) arba dujinis (gamtinės dujos, biodujos).'],
      ['Iškastinis ir atsinaujinantis kuras', 'Iškastinis kuras susidarė per labai ilgus geologinius laikotarpius. Jo atsargos ribotos. Biomasė gali atsinaujinti, jei naudojama ir atkuriama tvariai. Saulė, vėjas ir geoterminė energija gali būti naudojami energijai gauti nedeginant kuro.'],
      ['Savitoji kuro degimo šiluma q', 'Skirtingos medžiagos turi skirtingą energijos kiekį masės vienetui. q matuojama J/kg, užduotyse patogu naudoti MJ/kg. Q = qm, m = Q/q, q = Q/m. Pavyzdinės, apytikslės vertės pateiktos lentelėje. Kai užduotyje duota kitokia vertė, naudok būtent ją.', '<table><thead><tr><th>Kuras</th><th>q (MJ/kg)</th></tr></thead><tbody><tr><td>Sausa mediena</td><td>15</td></tr><tr><td>Akmens anglys</td><td>28</td></tr><tr><td>Benzinas</td><td>44</td></tr><tr><td>Metanas</td><td>50</td></tr></tbody></table>'],
      ['Jei kuro kiekis pateiktas litrais', 'Pirmiausia tūrį paversk kubiniais metrais: 1 l = 0,001 m³. Masę apskaičiuok m = ρV, kai tankis išreikštas kg/m³. Galiausiai Q = qm. Nepainiok kilogramų ir litrų: skirtingų skysčių vienodas tūris gali turėti skirtingą masę.'],
      ['Katilinė ir aplinka', 'Katilinėje degimo metu išsiskyrusi energija perduodama vandeniui, kuris vamzdžiais nuneša šilumą į pastatus. Dalis energijos prarandama su dūmais ir per įrenginio sieneles. Visiškai degant anglies turinčiam kurui susidaro CO₂, nevisiškai degant gali susidaryti CO bei suodžiai, aukštoje temperatūroje gali susidaryti azoto oksidai. Taršą padeda mažinti efektyvesnis šildymas, išmetamųjų dujų valymas ir energijos taupymas.']
    ],
    examples: [
      ['Kuras iš tūrio','Sunaudota 2 l benzino. ρ = 750 kg/m³, q = 44 MJ/kg.', ['V = 0,002 m³.', 'm = ρV = 750 · 0,002 = 1,5 kg.', 'Q = 44 · 1,5 = 66 MJ.']],
      ['Vandens pašildymas','Iš kuro į 2 kg vandens perduota 210 kJ. Kiek pakilo temperatūra? c = 4,2 kJ/(kg·°C).', ['Q = cmΔT.', 'ΔT = 210/(4,2 · 2).', 'ΔT = 25 °C.']]
    ],
    remember: 'q yra energija vienam kuro kilogramui. 1 MJ = 1000 kJ = 1 000 000 J. Skaičiuojant naudok suderintus vienetus.',
    practice: [
      ['Sąvokos','Kuris iš šių energijos šaltinių yra iškastinis kuras?',['Vėjas','Akmens anglys','Saulė'],1,'Akmens anglys yra iškastinis kuras.'],
      ['Sąvokos','Kokią energiją matuoja MJ?',['Masę','Galią','Energiją'],2,'Megadžaulis yra energijos vienetas.'],
      ['Taikymas','Kiek šilumos išskiria 4 kg medienos, kurios q = 15 MJ/kg?','MJ',60,'Q = 15 · 4 = 60 MJ.','Q = qm.'],
      ['Taikymas','Kiek kuro, kurio q = 45 MJ/kg, reikia 9 MJ energijai gauti?','kg',0.2,'m = 9/45 = 0,2 kg.','m = Q/q.'],
      ['Analizė','Sunaudota 0,5 l kuro, ρ = 800 kg/m³, q = 40 MJ/kg. Kiek energijos išsiskyrė?','MJ',16,'V = 0,0005 m³; m = 800 · 0,0005 = 0,4 kg; Q = 40 · 0,4 = 16 MJ.','Pirmiausia apskaičiuok masę.'],
      ['Iššūkis','Sudegus kurui, vandeniui perduota 336 kJ. Kiek °C sušilo 2 kg vandens? c = 4,2 kJ/(kg·°C).','°C',40,'ΔT = 336/(4,2·2) = 40 °C.','Šildymo lygtį pertvarkyk į ΔT = Q/(cm).']
    ]
  },
  balansas: {
    pages: '68–70', minutes: 30,
    sections: [
      ['Energijos tvermė', 'Šilumos mainai savaime vyksta nuo šiltesnio kūno į šaltesnį, kol jų temperatūros susilygina. Jei sistema izoliuota, bendra energija išlieka pastovi. Vadinasi, visų kūnų atiduotos šilumos suma lygi gautos šilumos sumai. Pasirašant šilumos kiekius su ženklais galima rašyti ΣQ = 0.'],
      ['Pasirink tinkamą formulę', 'Šylant arba vėstant be fazinio virsmo Q = cmΔT; naudok konkrečios medžiagos savitąją šilumą. Faziniam virsmui atskirai pridėk λm arba Lm. Vėsdamas kūnas atiduoda teigiamo dydžio šilumos kiekį cm(t pradžios − t pabaigos). Šildamas gauna cm(t pabaigos − t pradžios).'],
      ['Kaip sudaryti lygtį?', 'Nusibrėžk kūnų ir virsmų schemą. Užrašyk duotus dydžius bei nežinomą temperatūrą T. Kiekvienam kūnui parašyk šilumos kiekį. Sulygink atiduotą ir gautą energiją, išspręsk lygtį ir patikrink, ar gautas rezultatas fiziškai įmanomas. Jeigu indas sugeria arba atiduoda šilumą, įtrauk jo masę ir savitąją šilumą.'],
      ['Ledas šiltame vandenyje: dvi galimybės', 'Pirmiausia išsiaiškink, ar šiltas vanduo, atvėsdamas iki 0 °C, gali išlydyti visą ledą. Palygink vandens atiduodamą energiją su λm. Jei energijos nepakanka, mišinyje lieka ledo ir vandens, temperatūra 0 °C. Jei pakanka ir dar lieka energijos, visas ledas ištirpsta ir vanduo šyla virš 0 °C.'],
      ['Kelių etapų uždavinys', 'Jei ledas pradžioje yra neigiamos temperatūros, įtrauk ledo šildymą iki 0 °C. Jei į vėsesnį indą pilami karšti garai, gali tekti skaičiuoti kondensaciją ir susidariusio vandens vėsimą. Energijos balansas apima kiekvieną etapą. Prieš skaičiuodama visada pasitikrink, kokia būsena pradžioje ir kokia pabaigoje.']
    ],
    examples: [
      ['Dviejų vandens porcijų maišymas','Sumaišomi 0,4 kg 60 °C vandens ir 0,6 kg 20 °C vandens. Šilumos nuostolių nėra.', ['0,4c(60 − T) = 0,6c(T − 20).', '24 − 0,4T = 0,6T − 12, todėl T = 36.', 'Galutinė temperatūra 36 °C.']],
      ['Ar viskas ištirps?','Į 1 kg 20 °C vandens dedama 0,5 kg 0 °C ledo. c = 4,2 kJ/(kg·°C), λ = 334 kJ/kg.', ['Vandeniui atvėsus iki 0 °C: Q = 4,2 · 1 · 20 = 84 kJ.', 'Visam ledui reikėtų 334 · 0,5 = 167 kJ, todėl jo nepakanka.', 'Ištirps 84/334 ≈ 0,251 kg, liks apie 0,249 kg ledo.']]
    ],
    remember: 'Pusiausvyroje kūnų galutinė temperatūra vienoda. Iš pradžių patikrink, ar pakanka energijos numatytam faziniam virsmui.',
    practice: [
      ['Sąvokos','Kur teka šiluma, kai 15 °C ir 55 °C vanduo liečiasi?',['Iš šaltesnio į šiltesnį','Iš šiltesnio į šaltesnį','Šiluma neperduodama'],1,'Šiluma savaime perduodama iš šiltesnio kūno šaltesniam.'],
      ['Taikymas','Sumaišomi vienodi kiekiai 70 °C ir 10 °C vandens. Nuostolių nėra. Kokia galutinė temperatūra?','°C',40,'Vienodoms masėms ir savitosioms šilumoms T = (70 + 10)/2 = 40 °C.','Vienodos vandens masės.'],
      ['Taikymas','0,4 kg vandens įkaista nuo 20 iki 50 °C. c = 4,2 kJ/(kg·°C). Kiek gauna šilumos?','kJ',50.4,'Q = 4,2 · 0,4 · 30 = 50,4 kJ.','ΔT = 30 °C.'],
      ['Analizė','1 kg 20 °C vandens atvėsęs iki 0 °C atiduoda 84 kJ. Ar pakaks visiems 0,3 kg 0 °C ledo išlydyti? λ = 334 kJ/kg.',['Taip','Ne','Priklauso nuo slėgio virš 100 °C'],1,'λm = 334 · 0,3 = 100,2 kJ, daugiau nei 84 kJ.'],
      ['Analizė','0,2 kg 100 °C garų visiškai kondensuojasi ir vanduo atvėsta iki 50 °C. L = 2260 kJ/kg, c = 4,2 kJ/(kg·°C). Kiek atiduodama šilumos?','kJ',494,'Q = 2260 · 0,2 + 4,2 · 0,2 · 50 = 452 + 42 = 494 kJ.','Sudėk kondensacijos ir atvėsimo energiją.'],
      ['Iššūkis','Sumaišyk 0,3 kg 80 °C vandens ir 0,7 kg 20 °C vandens. Šilumos nuostolių nėra. Kokia galutinė temperatūra?','°C',38,'0,3(80−T) = 0,7(T−20); T = 24 + 14 = 38 °C.','Šiltesnio vandens atiduotas kiekis lygus šaltesnio gautam.']
    ]
  },
  tyrimas: {
    pages: '71–72', minutes: 25,
    sections: [
      ['Tyrimo tikslas ir hipotezė', 'Tikslas – iš šilumos balanso eksperimentiškai rasti ledo savitąją lydymosi šilumą. Hipotezė: skirtingam ledo kiekiui apskaičiuota λ bus panaši, nes tai medžiagos savybė, tačiau rezultatams įtakos turės matavimo paklaidos.'],
      ['Įranga ir matavimai', 'Reikalingas kalorimetras ar izoliuotas indas, termometras, svarstyklės, vanduo, 0 °C ledas bei priemonė jam nusausinti. Pasverk tuščią indą, pasverk su vandeniu ir užrašyk vandens temperatūrą. Ledo masę sužinok iš matavimų skirtumo. Sumaišius palauk, kol visas ledas ištirps ir temperatūra nusistovės.'],
      ['Tyrimo lygtis', 'Jei ledo pradinė temperatūra 0 °C, jam reikia λm lydymuisi ir c·m·T susidariusiam vandeniui pašildyti. Šiltas vanduo atiduoda c·m vandens·(t pradžios − T). Jei žinoma kalorimetro šiluminė talpa C, jo atiduota šiluma yra C(t pradžios − T). Iš balanso išreikšk λ.'],
      ['Duomenys ir paklaidos', 'Rezultatą palygink su lenteline verte, pavyzdžiui, 334 kJ/kg. Santykinis nuokrypis procentais = |λ matuota − λ lentelinė| / λ lentelinė · 100 %. Netiksliai pasvėrus, esant vandens ant ledo, neįvertinus indo ar matavimo metu vykstant šilumos mainams su aplinka, rezultatas nukryps. Tyrimą verta kartoti ir skaičiuoti vidurkį.'],
      ['Išvada', 'Įvardyk, kokią vertę gavai ir kaip ji atitinka hipotezę. Paaiškink bent vieną galimos paklaidos priežastį, kurią galima sumažinti. Moksliška išvada remiasi matavimais ir argumentais, o ne vien norimu rezultatu.']
    ],
    examples: [
      ['Išmatuok λ','0,4 kg 30 °C vandens, 0,1 kg 0 °C ledo. Galutinė temperatūra 8 °C; c = 4,2 kJ/(kg·°C). Indą ignoruojame.', ['Vanduo atidavė Q₁ = 4,2 · 0,4 · 22 = 36,96 kJ.', 'Tirpsmo vanduo gavo Q₂ = 4,2 · 0,1 · 8 = 3,36 kJ.', 'λ = (36,96 − 3,36)/0,1 = 336 kJ/kg.']],
      ['Įvertink nuokrypį','Gautos λ vertės 320, 330, 340 kJ/kg.', ['Vidurkis = (320 + 330 + 340)/3 = 330 kJ/kg.', 'Skirtumas nuo lentelinės vertės 4 kJ/kg.', 'Santykinis nuokrypis = 4/334 · 100 % ≈ 1,2 %.']]
    ],
    remember: 'Ledo lydymosi šiluma nėra visa vandens prarasta šiluma – dalis energijos reikalinga tirpsmo vandeniui pašildyti. Įvertink indo įtaką.',
    practice: [
      ['Sąvokos','Ką šiame tyrime norime nustatyti?',['Ledo tankį','Ledo savitąją lydymosi šilumą','Vandens virimo temperatūrą'],1,'Tyrimas nustato energijos kiekį 1 kg ledo išlydyti.'],
      ['Taikymas','Indas sveria 80 g, su vandeniu – 380 g, o pridėjus ledo – 480 g. Kokia ledo masė?','g',100,'m = 480−380 = 100 g.','Atimk masę prieš dedant ledą iš galutinės masės.'],
      ['Taikymas','Ledo mėginio šilumos balanse vanduo atidavė 40 kJ, tirpsmo vanduo sušilo gavęs 6 kJ. m ledo = 0,1 kg. Nustatyk λ.','kJ/kg',340,'λ = (40−6)/0,1 = 340 kJ/kg.','Atimk tirpsmo vandens šildymo šilumą.'],
      ['Analizė','Kodėl po sumaišymo būtina palaukti, kol ledas visiškai ištirps?',['Kad galutinė būsena atitiktų naudojamą šilumos balanso lygtį','Kad pašiltų svarstyklės','Kad pasikeistų λ'],0,'Lygtis skirta viso mėginio lydymuisi ir tirpsmo vandens pašilimui.'],
      ['Analizė','Trys bandymai duoda 325, 335 ir 330 kJ/kg. Koks vidurkis?','kJ/kg',330,'(325 + 335 + 330)/3 = 330 kJ/kg.','Sudėk ir padalyk iš trijų.'],
      ['Iššūkis','Kalorimetras atidavė 2 kJ, pradinis vanduo – 35 kJ, tirpsmo vandens šildymui reikėjo 3,6 kJ. Ledo masė 0,1 kg. Kokia λ?','kJ/kg',334,'λ = (2+35−3,6)/0,1 = 334 kJ/kg.','Įtrauk kalorimetro atiduotą energiją.']
    ]
  },
  varikliai: {
    pages: '73–80', minutes: 25,
    sections: [
      ['Kas yra šiluminis variklis?', 'Šiluminis variklis dalį gautos šilumos paverčia mechaniniu darbu. Įkaitęs darbinis kūnas (dujos arba garai) plečiasi ir atlieka darbą. Kad ciklas kartotųsi, dalis šilumos atiduodama šaltesnei aplinkai. Šiluminiai varikliai naudojami kelių transporte, laivuose, elektrinėse ir kitur.'],
      ['Vidaus degimo variklio dalys', 'Cilindre slankioja stūmoklis. Švaistiklis perduoda judesį alkūniniam velenui ir verčia jį suktis. Įsiurbimo bei išmetimo vožtuvai valdo dujų patekimą ir pašalinimą. Benzininiame variklyje žvakė uždega degųjį mišinį; dyzeliniame į suspaustą, karštą orą įpurkštas kuras savaime užsidega.'],
      ['Keturi darbo ciklo taktai', 'Stūmoklio judėjimas žemyn ir aukštyn kartojasi du kartus per ciklą. Tik darbo takto metu besiplečiančios degimo dujos tiesiogiai perduoda mechaninį darbą velenui. Kituose cilindruose darbo taktai vyksta skirtingu metu, todėl daugiacilindrio variklio darbas tolygesnis.', '<table><thead><tr><th>Taktas</th><th>Stūmoklis</th><th>Vožtuvai</th></tr></thead><tbody><tr><td>Įsiurbimas</td><td>Leidžiasi</td><td>Įsiurbimo atviras</td></tr><tr><td>Suspaudimas</td><td>Kyla</td><td>Abu uždaryti</td></tr><tr><td>Darbo</td><td>Leidžiasi</td><td>Abu uždaryti</td></tr><tr><td>Išmetimas</td><td>Kyla</td><td>Išmetimo atviras</td></tr></tbody></table>'],
      ['Garo turbina', 'Garų generatoriuje vanduo šildomas ir virsta garais. Garai, tekėdami ir plėsdamiesi pro kreipiančiąsias bei rotoriaus mentes, suka turbiną. Turbina gali sukti elektros generatorių. Kondensatoriuje garai atvėsta, virsta vandeniu, o siurblys jį grąžina į garų generatorių. Tai uždaras garo ir vandens ciklas.'],
      ['Palyginimas ir poveikis aplinkai', 'Stūmoklinio variklio judesį į sukimąsi paverčia švaistiklis ir velenas. Turbinoje tekantis garas tiesiogiai suka rotorių. Šiluma išmetamosiose dujose, trintis, aušinimas ir triukšmas susiję su energijos nuostoliais bei aplinkos poveikiu. CO₂ prisideda prie klimato kaitos, o NOₓ, kietosios dalelės ir CO blogina oro kokybę. Efektyvesni varikliai, filtrai, katalizatoriai, viešasis transportas ir elektrifikacija gali mažinti poveikį.']
    ],
    examples: [
      ['Variklio apsisukimai','Variklis sukasi 2400 apsukų per minutę greičiu. Kiek ciklų per minutę įvyksta viename keturtakčio variklio cilindre?', ['Vienam ciklui reikia 2 veleno apsukų.', '2400/2 = 1200 ciklų per minutę.', '1200/60 = 20 darbo taktų per sekundę viename cilindre.']],
      ['Sek energiją elektrinėje','Paaiškink, kaip elektrinėje šiluma tampa elektra.', ['Šilumos šaltinis pašildo vandenį ir pagamina garą.', 'Garas suka turbiną – susidaro mechaninis darbas.', 'Generatorius mechaninę energiją paverčia elektros energija.']]
    ],
    remember: 'Keturtakčio variklio ciklas: įsiurbimas, suspaudimas, darbo taktas, išmetimas. Du veleno apsisukimai sudaro vieną ciklą.',
    practice: [
      ['Sąvokos','Kokia dalis stūmoklio judėjimą perduoda alkūniniam velenui?',['Žvakė','Švaistiklis','Išmetimo vožtuvas'],1,'Švaistiklis jungia stūmoklį ir veleną.'],
      ['Sąvokos','Kuriuo taktu į cilindrą patenka degusis mišinys?',['Įsiurbimo','Darbo','Išmetimo'],0,'Įsiurbimo metu atsidaro įsiurbimo vožtuvas, stūmoklis leidžiasi.'],
      ['Taikymas','Viename keturtakčio variklio cilindre per minutę įvyksta 900 ciklų. Kiek veleno apsisukimų per minutę?','aps./min.',1800,'900 · 2 = 1800 aps./min.','Kiekvienam ciklui – dvi apsukos.'],
      ['Analizė','Kodėl dyzeliniame variklyje paprastai nereikia uždegimo žvakės mišiniui uždegti?',['Kuras užsidega nuo stipriai suspausto įkaitusio oro','Kuras nedega','Stūmoklis nejuda'],0,'Suspaudimas pakelia oro temperatūrą, įpurkštas kuras savaime užsidega.'],
      ['Analizė','Kokia kondensatoriaus paskirtis garo elektrinėje?',['Sukti rotorių','Garus paversti vandeniu ir pašalinti šilumą','Sudeginti kurą'],1,'Kondensatoriuje garai atiduoda šilumą ir suskystėja.'],
      ['Iššūkis','Kokia priemonė labiausiai tiesiogiai mažina deginamo kuro kiekį tam pačiam atliktam darbui?',['Didesnė trintis','Didesnis energijos nuostolis','Didesnis variklio naudingumas'],2,'Efektyvesnis variklis iš mažiau kuro energijos gauna tą patį naudingą darbą.']
    ]
  },
  naudingumas: {
    pages: '81–84', minutes: 28,
    sections: [
      ['Energijos balansas variklyje', 'Kuro energija Q pasiskirsto į naudingą mechaninį darbą A ir likusią aplinkai perduodamą energiją Q nuostolių. Q = A + Q nuostolių. Naudingumo koeficientas parodo naudingą dalį. Paprastai šiluminio variklio η yra mažesnis už 100 %, nes dalis šilumos turi būti atiduota šaltesnei aplinkai.'],
      ['Procentai ir formulės', 'Jei η = 30 %, tai A sudaro 0,30 · Q. Procentą naudojant kaip daugiklį reikia padalyti iš 100. Atvirkštinės formulės: A = η·Q/100, Q = 100·A/η, kai η įrašytas procentais. Jei η jau išreikštas trupmena (0,30), šimto papildomai naudoti nereikia.'],
      ['Galia, laikas ir darbas', 'P = A/t, todėl A = Pt. 1 W = 1 J/s, 1 kW = 1 kJ/s. Patogu galią kW dauginti iš laiko sekundėmis, gaunant kJ, arba iš valandų, gaunant kWh. 1 kWh = 3,6 MJ. Prieš skaičiuodama η, A ir Q paversk tais pačiais vienetais.'],
      ['Skaičiavimas iš kuro tūrio', 'Jei žinai sunaudotą kuro tūrį, masę rask pagal m = ρV. Tada Q = qm, A = Pt, naudingumą rask padalijusi A iš Q. Rezultato pagrįstumą patikrink: jei η > 100 %, tikriausiai supainioti vienetai ar dydžiai.'],
      ['Kodėl variklių η skiriasi?', 'Naudingumą lemia variklio konstrukcija, termodinaminio ciklo sąlygos, trintis ir darbo režimas. Benzininio automobilio variklio naudingumas dažnai mažesnis nei dyzelinio esant panašiai paskirčiai, bet konkretūs dydžiai priklauso nuo įrenginio ir jo apkrovos. Hibridinis automobilis gali dalį stabdymo energijos sugrąžinti į bateriją ir naudoti elektrinį variklį, taip sumažindamas kuro sąnaudas.']
    ],
    examples: [
      ['Naudingumo ir nuostolių apskaičiavimas','Variklis iš 600 kJ kuro energijos atliko 180 kJ darbą.', ['η = 180/600 · 100 % = 30 %.', 'Q nuostolių = 600 − 180 = 420 kJ.', '70 % energijos perduota aplinkai.']],
      ['Kuras, galia ir trukmė','Variklis dirba 1 val. 5 kW galia ir sunaudoja 1 kg kuro, kurio q = 45 MJ/kg.', ['A = 5 · 3600 = 18 000 kJ = 18 MJ.', 'Q = 45 · 1 = 45 MJ.', 'η = 18/45 · 100 % = 40 %.']]
    ],
    remember: 'Naudingumas apskaičiuojamas energiją dalijant iš energijos arba galią iš galios. Skirtingų dydžių bei vienetų santykis duotų neteisingą rezultatą.',
    practice: [
      ['Sąvokos','Kuris procesas rodo energijos nuostolius variklyje?',['Veleno naudingas darbas','Šiluma išmetamosiose dujose','Mechaninė energija generatoriui'],1,'Išmetamosiomis dujomis perduota šiluma nepaverčiama naudingu veleno darbu.'],
      ['Taikymas','Variklis gauna 1200 kJ ir atlieka 360 kJ darbo. Koks η?','%',30,'η = 360/1200 · 100 % = 30 %.','Naudingą darbą dalyk iš gautos energijos.'],
      ['Taikymas','Variklio η = 40 %, naudingas darbas 240 kJ. Kokia gauta kuro energija?','kJ',600,'Q = 240/0,4 = 600 kJ.','40 % = 0,4.'],
      ['Taikymas','Variklis dirba 8 kW galia 30 s. Kiek naudingo darbo atlikta?','kJ',240,'A = 8 · 30 = 240 kJ.','1 kW = 1 kJ/s.'],
      ['Analizė','Variklio η = 25 %, o gauta energija 80 MJ. Kiek energijos perduota aplinkai?','MJ',60,'A = 0,25 · 80 = 20 MJ, nuostoliai = 80−20 = 60 MJ.','Atimk naudingą darbą iš gautos energijos.'],
      ['Iššūkis','Variklis 20 min. dirba 10 kW galia. Sunaudoja 1 kg kuro, q = 40 MJ/kg. Koks η?','%',30,'A = 10 · 1200 = 12 000 kJ = 12 MJ; η = 12/40 · 100 % = 30 %.','Paversk laiką sekundėmis, darbą – megadžauliais.']
    ]
  },
  siurbliai: {
    pages: '85–88', minutes: 22,
    sections: [
      ['Kodėl šilumos siurblys gali šildyti žiemą?', 'Net šaltame ore, grunte ar vandenyje yra vidinės energijos. Šilumos siurblio šaltnešis gali garuoti labai žemoje temperatūroje, todėl sugeria šilumą net iš žiemiško oro. Kompresorius sunaudoja elektros energiją ir sudaro sąlygas šią šilumą atiduoti aukštesnės temperatūros patalpai.'],
      ['Keturi šilumos siurblio mazgai', 'Garintuvas, kompresorius, kondensatorius ir plėtimosi vožtuvas sudaro uždarą ciklą. Šaltnešis sistemoje juda uždarais vamzdžiais.', '<table><thead><tr><th>Mazgas</th><th>Procesas</th></tr></thead><tbody><tr><td>Garintuvas</td><td>Šaltnešis sugeria aplinkos šilumą ir garuoja.</td></tr><tr><td>Kompresorius</td><td>Suspaudžia garus, padidina slėgį ir temperatūrą.</td></tr><tr><td>Kondensatorius</td><td>Šaltnešis atiduoda šilumą patalpai ir suskystėja.</td></tr><tr><td>Plėtimosi vožtuvas</td><td>Sumažina slėgį bei temperatūrą.</td></tr></tbody></table>'],
      ['Šaldytuvas ir šilumos siurblys', 'Abu įrenginiai veikia iš esmės tuo pačiu principu. Šaldytuve siekiama paimti šilumą iš vidinės ertmės ir pašalinti ją į virtuvę. Šilumos siurbliu siekiama sušildyti namus. Kai kurie šilumos siurbliai gali dirbti atvirkštiniu režimu ir vėsinti.'],
      ['COP ir sezoninis efektyvumas', 'COP yra atiduotos šilumos kiekio ir sunaudotos elektros energijos santykis. COP = 4 reiškia, kad už 1 kWh elektros perduodama 4 kWh šilumos, iš jų 3 kWh paimama iš aplinkos. COP gali būti didesnis už 1, nes šiluma perkeliama. SCOP vertina santykį per visą šildymo sezoną. Kuo mažesnis temperatūrų skirtumas tarp šilumos šaltinio ir šildymo sistemos, tuo efektyviau paprastai veikia šilumos siurblys.'],
      ['Šilumos siurblių tipai', 'Oras–oras ima šilumą iš lauko oro ir šildo patalpų orą. Oras–vanduo šildo vandens kontūrą, pavyzdžiui, grindinį šildymą. Žemė–vanduo ima šilumą iš grunto per kolektorius ar gręžinius, o vanduo–vanduo naudoja vandens šaltinį. Kiekvieno tipo pasirinkimas priklauso nuo klimato, pastato, šildymo sistemos ir įrengimo sąlygų.']
    ],
    examples: [
      ['Suvartota elektra','Namams reikia 36 kWh šilumos. Vidutinis COP = 3.', ['E = Q/COP = 36/3 = 12 kWh.', 'Q aplinkos = 36 − 12 = 24 kWh.', 'Energija tenkina balansą 12 + 24 = 36 kWh.']],
      ['Palygink du režimus','Namui reikia 20 kWh šilumos. Palygink COP 2 ir COP 4.', ['E₁ = 20/2 = 10 kWh.', 'E₂ = 20/4 = 5 kWh.', 'Antruoju režimu sunaudojama perpus mažiau elektros.']]
    ],
    remember: 'Energijos balansas: Q namams = Q aplinkos + E elektros. COP nėra šiluminio variklio naudingumo procentas.',
    practice: [
      ['Sąvokos','Kuris mazgas suspaudžia šaltnešio garus?',['Kondensatorius','Kompresorius','Garintuvas'],1,'Kompresorius padidina garų slėgį ir temperatūrą.'],
      ['Sąvokos','Ką reiškia pavadinimas oras–vanduo?',['Vanduo iš oro paverčiamas garais','Šiluma imama iš oro ir perduodama šildymo vandeniui','Šildomas tik lauko oras'],1,'Pirmasis žodis nurodo šaltinį, antras – šildomą terpę.'],
      ['Taikymas','Siurblys su COP = 4 suvartoja 3 kWh elektros. Kiek šilumos atiduoda namams?','kWh',12,'Q = 4 · 3 = 12 kWh.','Q = COP · E.'],
      ['Taikymas','Namai gavo 20 kWh šilumos iš siurblio, kurio COP = 2,5. Kiek suvartota elektros?','kWh',8,'E = 20/2,5 = 8 kWh.','Dalyk šilumą iš COP.'],
      ['Analizė','Kodėl žemesnės temperatūros grindinis šildymas paprastai padidina šilumos siurblio COP?',['Mažėja temperatūrų skirtumas, kurį reikia įveikti','Kompresoriui nereikia elektros','Vanduo visada verda grindyse'],0,'Mažesnis temperatūrų pakėlimas paprastai reikalauja mažiau kompresoriaus darbo.'],
      ['Iššūkis','Siurblys iš aplinkos paėmė 18 kWh šilumos ir sunaudojo 6 kWh elektros. Koks COP?','be vieneto',4,'Q = 18 + 6 = 24 kWh; COP = 24/6 = 4.','Pirmiausia rask visą namams perduotą šilumą.']
    ]
  }
};

const explainPrompts = {
  lydymasis: ['Kodėl atšaldyti gėrimą ledu veiksmingiau nei tokiu pačiu 0 °C vandens kiekiu?', 'Abu gali sušilti iki gėrimo temperatūros, tačiau ledas dar turi išsilydyti. Tam jis iš gėrimo paima papildomą energiją λm.'],
  garavimas: ['Kodėl nepravėdintame vonios kambaryje rankšluosčiai džiūsta lėčiau?', 'Oras tampa drėgnesnis, garai sunkiau pasišalina nuo skysčio paviršiaus, todėl mažėja grynoji garavimo sparta.'],
  virimas: ['Kodėl didesnė kaitinimo galia verdantį vandenį išgarins greičiau, bet beveik nepakels jo temperatūros?', 'Esant pastoviam slėgiui vanduo jau pasiekė virimo temperatūrą. Didesnė galia suteikia daugiau energijos per laiko vienetą faziniam virsmui.'],
  kuras: ['Kodėl du vienodai pripildyti skirtingų degalų bakai gali suteikti nevienodai energijos?', 'Vienodo tūrio kuro masės gali skirtis dėl tankio, taip pat gali skirtis savitoji degimo šiluma. Q = qρV.'],
  balansas: ['Kaip prieš skaičiuojant galutinę mišinio temperatūrą patikrintum, ar visas ledas tikrai ištirps?', 'Palyginčiau šilumos kiekį, kurį šiltas vanduo gali atiduoti atvėsęs iki 0 °C, su šiluma, kurios reikia ledui sušildyti iki 0 °C ir išlydyti. Jei energijos nepakanka, dalis ledo liks.'],
  tyrimas: ['Kodėl atlikus bandymą kelis kartus ir gavus skirtingas reikšmes nereikia jų prilyginti lentelinei vertei?', 'Realūs matavimai turi paklaidų. Reikia užrašyti išmatuotus dydžius, apskaičiuoti vidurkį ir paaiškinti, kas galėjo lemti skirtumą nuo lentelinės vertės.'],
  varikliai: ['Palygink stūmoklinio variklio ir garo turbinos veikimą. Koks pagrindinis bendras principas?', 'Abiejuose įkaitęs darbinis kūnas plečiasi ir atlieka mechaninį darbą. Stūmokliniame variklyje jį perduoda stūmoklis ir velenas, turbinoje – mentes veikiantis garų srautas.'],
  naudingumas: ['Du automobiliai atlieka vienodą naudingą darbą, bet vienas sunaudoja mažiau kuro energijos. Kurio naudingumas didesnis ir kodėl?', 'Mažiau energijos sunaudojančio automobilio variklio η didesnis: A vienodas, Q mažesnis, todėl santykis A/Q didesnis.'],
  siurbliai: ['Paaiškink, kaip šilumos siurblys, kurio COP = 4, gali atiduoti 4 kWh šilumos sunaudojęs tik 1 kWh elektros.', 'Kompresoriaus elektros energija yra 1 kWh, o iš aplinkos paimama dar 3 kWh šilumos. Iš viso perduodamos 4 kWh, todėl energijos tvermė nepažeidžiama.']
};

for (const lesson of subjects[0].lessons) {
  const content = studyMaterial[lesson.id];
  lesson.pages = content.pages;
  lesson.minutes = content.minutes;
  lesson.study = content;
  lesson.explainPrompt = explainPrompts[lesson.id];
  lesson.questions = [
    ['Taikymas', lesson.question, lesson.unit, lesson.answer, lesson.solution, lesson.hint],
    ['Sąvokos', lesson.check, lesson.options, lesson.correct, lesson.why],
    ...content.practice
  ];
}
