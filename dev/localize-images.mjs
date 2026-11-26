/**
 * دانلود تصاویر نمونه‌ی Stitch و ذخیره در assets/images
 * ------------------------------------------------------
 * اجرا (از داخل پوشه‌ی dev):   node localize-images.mjs
 * یا از ریشه‌ی پروژه:           node dev/localize-images.mjs
 *
 * این اسکریپت همه‌ی آدرس‌های تصویر گوگل داخل فایل‌های HTML را پیدا می‌کند،
 * دانلود می‌کند و آدرس‌ها را به مسیر محلی (assets/images/...) تغییر می‌دهد.
 * نیاز به Node.js نسخه ۱۸ یا بالاتر و اینترنتی که به سرور تصاویر گوگل دسترسی داشته باشد.
 * (بعداً می‌توانید هر عکس را با عکس واقعی محصول، با همان نام فایل، جایگزین کنید.)
 */
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imagesDir = path.join(root, 'assets', 'images');
const URL_RE = new RegExp(process.env.IMG_HOST_REGEX || 'https://lh3\\.googleusercontent\\.com/[^"\'\\s)]+', 'g');
const EXT = { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp', 'image/gif': 'gif', 'image/avif': 'avif' };

const files = (await readdir(root)).filter((f) => f.endsWith('.html'));
const pages = new Map();
const urls = new Set();
for (const f of files) {
  const text = await readFile(path.join(root, f), 'utf8');
  pages.set(f, text);
  for (const u of text.match(URL_RE) || []) urls.add(u);
}
console.log(`${urls.size} تصویر پیدا شد.`);
await mkdir(imagesDir, { recursive: true });

const mapping = new Map();
let n = 0;
for (const url of urls) {
  n += 1;
  const res = await fetch(url);
  if (!res.ok) { console.error(`خطا ${res.status}: ${url.slice(0, 80)}…  (رد شد)`); continue; }
  const ext = EXT[(res.headers.get('content-type') || '').split(';')[0]] || 'jpg';
  const name = `img-${String(n).padStart(2, '0')}.${ext}`;
  await writeFile(path.join(imagesDir, name), Buffer.from(await res.arrayBuffer()));
  mapping.set(url, `assets/images/${name}`);
  console.log(`✓ ${name}`);
}

for (const [f, text] of pages) {
  let out = text;
  out = out.replace(URL_RE, (u) => mapping.get(u) ?? u);
  if (out !== text) await writeFile(path.join(root, f), out);
}
console.log(`تمام شد: ${mapping.size} از ${urls.size} تصویر محلی شد.`);
if (mapping.size < urls.size) process.exitCode = 1;
