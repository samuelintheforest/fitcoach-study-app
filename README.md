<p align="center">
  <img src="app/public/icons/og-card.png" alt="FitCoach Study – Sportedző Tanulóapp" width="680" />
</p>

# FitCoach Study – Sportedző Tanulóapp (PWA)

🔗 **Élő alkalmazás:** https://samuelintheforest.github.io/fitcoach-study-app/

Interaktív, **100%-ban offline-first** progresszív webalkalmazás (PWA) a **Fitness Company sportedző tanfolyam** teljes tananyagához, **Angular 22 (Standalone, Signals, Zoneless)**, **Tailwind CSS v4** és **Three.js (Anatomia 3D · 80 vizsgaképlet)** alapokon.

## Tudásbázis (mind a 10 forrás PDF-ből összeállítva)

- **5 teljes tantárgyi modul · 40 fejezet** (eredeti, vágatlan Fitness Company jegyzet- és diasorszövegek lépésenkénti olvasóban + kattintható inline latin szótárral):
  1. **Edzéselmélet** – 15 eredeti jegyzetfejezet, **298 szó szerinti 2026-os vizsgakérdés**, 45 tesztkérdés
  2. **Funkcionális anatómia és Sportélettan** – 6 eredeti jegyzetfejezet + 4 eredeti 2020-as előadásdiasor, 75 kártya, 42 tesztkérdés, **118 eredeti latin szakkifejezés**
  3. **Sportpszichológia és Sportpedagógia** – 6 fejezet, **31 szó szerinti 2026-os vizsgakérdés**, 30 tesztkérdés
  4. **Gimnasztika alapismeretek** – 5 eredeti jegyzetfejezet, 45 kártya, 30 tesztkérdés
  5. **Aerobik oktatás elmélete és módszertana** – 4 eredeti jegyzetfejezet, 52 kártya, 30 tesztkérdés
- **Összesen:** 40 fejezet · **501 zsebkártya** · 177 vizsgateszt-kérdés · 118 latin–magyar szakkifejezés

## Főbb funkciók

- **Napi Zsebpakli & SM-2 időközi ismétlés**: napi 8–10 (testreszabható 8–30) kártyás pakli, 3D fordítás, érintéses húzás (swipe), billentyűparancsok (`Space`, `1` / `2` / `3`, `Ctrl+K`), büntetésmentes „Gyakorlandó” pakli.
- **Vizsgaszimulátor**: modulonkénti vagy vegyes feleletválasztós és igaz/hamis tesztek azonnali szakmai magyarázattal.
- **Anatomia Latina Aréna (5 interaktív játékmód)**:
  1. Villám-párosító (Match Arena)
  2. Anatómiai Sprint (60 mp + 2×/3×/5× Combo)
  3. Betűépítő / Helyesírási Mester (szótag-kirakó Alap / elírás-toleráns gépelés Vizsga szinten)
  4. Funkció-összekötő (*Mi a feladata?*)
  5. Rendszerező (*Anatómiai régiókba sorolás* drag-and-drop & gombos móddal)
- **Statisztika, Beállítások & PWA**: sötét/világos téma, állítható betűméret, szerkeszthető megszólítás, IndexedDB + LocalStorage mentés, JSON Export/Import, Service Worker offline működés és frissítési értesítő.

## Helyi futtatás

```bash
cd app
npm install
npm start
```

Az alkalmazás alapértelmezés szerint a `http://localhost:4200/` címen érhető el.

## Éles PWA build és tesztek

```bash
cd app
npx ng build --configuration production --base-href ./
npx ng test --watch=false
```

## GitHub Pages telepítés (automatikus CI/CD)

A `.github/workflows/deploy.yml` munkafolyamat minden `main` ágra történő push után automatikusan lefordítja az `app/` projektet (`--base-href ./`, `404.html` SPA fallback, hash routing) és publikálja GitHub Pages-re. A GitHub repó beállításaiban csak a **Settings → Pages → Source: GitHub Actions** opciót kell bekapcsolni.
