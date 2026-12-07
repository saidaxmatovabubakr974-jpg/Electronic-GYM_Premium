# POWERGYM sayti

## GitHub Pages'ga joylash
1. github.com da yangi repozitoriy oching (masalan: `powergym`), **Public** qiling.
2. Shu papkadagi barcha fayllarni (`index.html`, `manifest.json`, `sw.js`, `icon.svg`) yuklang.
   - Terminal orqali: `git init && git add . && git commit -m "POWERGYM" && git branch -M main && git remote add origin https://github.com/SIZNING_USER/powergym.git && git push -u origin main`
3. Repozitoriy → **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main**, papka: **/ (root)** → Save.
4. 1–2 daqiqadan so'ng sayt manzili: `https://SIZNING_USER.github.io/powergym/`

## Brauzerga / telefonga o'rnatish
- **Android Chrome:** menyu (⋮) → "Ilovani o'rnatish" yoki "Bosh ekranga qo'shish".
- **iPhone Safari:** Ulashish (□↑) → "Bosh ekranga qo'shish".
- **Kompyuter Chrome/Edge:** manzil satridagi o'rnatish (⊕) belgisi.

## Eslatma
GitHub Pages faqat statik sayt xizmatini beradi. Shuning uchun `server.js` (haqiqiy AI va Telegram yozilish) bu yerda ishlamaydi. Sun'iy yordamchi va yozilish oddiy rejimda ishlaydi. To'liq funksiyalar uchun `server.js` ni Render yoki Railway kabi xizmatga joylashtiring.

## Sahifalar
- `index.html` — asosiy sahifa
- `trainers.html` — murabbiylar (davlat bo'yicha filtr)
- `pricing.html` — tariflar
- `schedule.html` — haftalik jadval
- `videos.html` — mashq videolari
- `faq.html` — savol-javob
- `contact.html` — aloqa

Barcha fayllarni repozitoriy ildiziga (root) yuklang: `index.html`, `shared.css`, `shared.js`, `sw.js`, `manifest.json`, `icon.svg` va barcha `.html` sahifalar.
