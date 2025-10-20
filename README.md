# Bank Radar (Astro + React + Tailwind)

Sürətli, modul və mobil‑dostu sayt. MVP-də “Depozit Müqayisəsi” tam işləkdir; digər xidmətlər tezliklə.

## Tələblər
- Node.js 18+
- npm 9+

## Quraşdırma
```
npm i
npm run dev
```

Brauzerdə açın: `http://localhost:4321`

## Build
```
npm run build
npm run preview
```

## Deploy
- Vercel və ya Netlify: build komandası `npm run build`
- Statik çıxış `dist/` qovluğundadır

## Struktur
```
/src
  /components
  /data
  /pages
  /utils
/styles
/public
```

## Texnologiyalar
- Astro (islands architecture, SEO-dostu)
- React (yalnız interaktiv hissələr üçün)
- TypeScript hər yerdə
- Tailwind CSS (ağ fon, mavi/bənövşəyi aksentlər)

## İstifadə
- Ana səhifə: xidmət kartları
- Depozit: məbləğ, müddət, valyuta və ödəniş rejimini dəyişin — nəticələr dərhal yenilənir

## Lighthouse testi (Chrome)
1. `npm run dev` ilə layihəni işə salın
2. Chrome-da `http://localhost:4321` açın
3. DevTools → Lighthouse → “Performance”, “Best Practices”, “Accessibility”, “SEO” seçin
4. “Analyze page load” düyməsinə basın (mobil profili ilə 95+ hədəf)

Qeydlər:
- Depozit hesablamaları MVP çərçivəsində sadə faiz formuludur (kapitalizasiya yoxdur).
- Bank loqoları demo SVG-lərdir.
- Girişlər `localStorage`-da yadda saxlanılır (MVP+).
