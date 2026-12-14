# Soʻzdon — inglizcha soʻzlar daftari

Inglizcha soʻzlarni rasm, ovoz va yozish orqali oʻrganish uchun sayt. Interfeys oʻzbekcha, tarjimalar oʻzbekcha.

- `site/index.html` — bosh sahifa: jonli mashq, “Qanday ishlaydi”, mavzular, kundalik.
- `site/learn.html` — dars: mavzu tanlanadi, har bir soʻz va undan keyin gap yoziladi, oxirida baho.
- `site/assets/js/words.js` — 4 mavzu, 32 soʻz, gaplar va rasmlar (SVG). Yangi soʻz shu yerga qoʻshiladi.

Hech qanday server kerak emas: `site` papkasini istalgan statik hostingga (GitHub Pages, Netlify) qoʻying.
Lokal koʻrish uchun:

```bash
cd site && python3 -m http.server 8000
```

3D ruchka `site/src/pen3d.js` dan esbuild bilan yigʻiladi (`assets/js/pen3d.js`).
