// Nur für lokale Tests: legt über die echte API Test-Momente an (verteilt über ~2 Jahre).
//   node scripts/seed-test-momente.mjs http://localhost:8090 test [anzahl]
import { readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const [base = 'http://localhost:8090', password = 'test', countArg = '60'] = process.argv.slice(2);
const count = Number(countArg);
const bilder = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'bilder');
const files = (await readdir(bilder)).filter((f) => /\.(jpe?g|png)$/i.test(f)).sort();

const login = await fetch(`${base}/api/momente/login`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Origin: base },
  body: JSON.stringify({ password }),
});
if (!login.ok) throw new Error(`Login fehlgeschlagen: ${login.status}`);
const cookie = login.headers.get('set-cookie').split(';')[0];

const texts = [
  'Erste Kürbisse sind reif 🎃', 'Nebel im Tal, oben Sonne.', 'Heute Holz gespalten – der Winter kann kommen.',
  'Die Hühner haben das Beet entdeckt …', 'Tomatillos ohne Ende!', '', 'Smaragdeidechse auf dem Mulch',
  'Ciao a tutti! Bellissima giornata a Cresto.', 'Neue Fenster fürs Gewächshaus', 'Schnee bis auf 900 m',
];
const now = Date.now();
for (let i = 0; i < count; i++) {
  const t = new Date(now - i * (730 / count) * 86400000 - Math.random() * 86400000);
  const fd = new FormData();
  fd.set('id', `test-${t.getTime().toString(36)}-${i}`);
  fd.set('t', t.toISOString());
  fd.set('text', texts[i % texts.length]);
  // 0–6 Fotos pro Moment (jeder 9. nur Text)
  const n = i % 9 === 5 ? 0 : [1, 3, 1, 2, 5, 1, 4, 1, 6, 2][i % 10];
  for (let k = 0; k < n; k++) {
    const file = join(bilder, files[(i * 7 + k * 13) % files.length]);
    const img = sharp(file).rotate();
    const meta = await sharp(file).rotate().metadata();
    const swap = (meta.orientation ?? 1) >= 5;
    const w = swap ? meta.height : meta.width;
    const h = swap ? meta.width : meta.height;
    fd.set(`i${k}_w`, String(w));
    fd.set(`i${k}_h`, String(h));
    let widths = [480, 960, 1600].filter((x) => x <= w);
    if (!widths.length) widths = [320];
    for (const width of widths) {
      const buf = await img.clone().resize({ width }).webp({ quality: 80 }).toBuffer();
      fd.set(`i${k}w${width}`, new Blob([buf], { type: 'image/webp' }), `${k}-${width}.webp`);
    }
    const ph = await sharp(file).rotate().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
    fd.set(`i${k}_ph`, `data:image/webp;base64,${ph.toString('base64')}`);
  }
  const r = await fetch(`${base}/api/momente`, { method: 'POST', body: fd, headers: { Cookie: cookie, Origin: base } });
  if (!r.ok) console.log(`\nMoment ${i}: ${r.status} ${await r.text()}`);
  process.stdout.write(`\r${i + 1}/${count}`);
}
process.stdout.write('\n');
