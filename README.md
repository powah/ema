# Ema mokosi

Interaktyvi mokymosi studija. Pirmasis modulis skirtas 9 klasės fizikos temoms apie šiluminius reiškinius.

## Paleidimas

Projektas veikia be papildomų priklausomybių:

```sh
python3 -m http.server 8000 --directory dist
```

Atverk http://localhost:8000.

Pamokų pagrindiniai duomenys ir virtualūs bandymai yra `dist/lessons.js`. Išsamūs paaiškinimai, išspręsti pavyzdžiai ir papildomos užduotys – `dist/study-material.js`. Kontrolinio užduotys yra `dist/exam.js`, o mokymosi eiga ir pažangos saugojimas – `dist/app.js`.

Pažanga saugoma naršyklėje (localStorage) ir šiuo metu nesinchronizuojama su kitais įrenginiais.

## Publikavimas

GitHub saugykloje pasirink **Settings → Pages → Build and deployment → Source → GitHub Actions**. Įkėlus pakeitimus į `main` šaką, darbo eiga `.github/workflows/pages.yml` publikuoja `dist/` katalogą.

Vadovėlio nuotraukos laikomos vietiniame `data/` kataloge, kurį ignoruoja Git.
