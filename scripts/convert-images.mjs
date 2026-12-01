// Converts the source PNGs to WebP plus the srcset widths. Run: npm run assets:convert
import { readdir, stat } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const ASSETS = new URL('../src/assets/', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');

// Icons and arrows are already tiny and need alpha precision, so they stay PNG.
const SKIP =
    /^(dark-arrow|white-arrow|next-icon|back-icon|menu-icon|play-icon|msg-icon|mail-icon|phone-icon|location-icon|logo|program-icon-\d)\.png$/;

// Extra widths emitted for images that are rendered responsively.
const RESPONSIVE_WIDTHS = {
    'hero.png': [1920, 1280, 768],
    'about.png': [800, 500],
    'program-1.png': [800, 500],
    'program-2.png': [800, 500],
    'program-3.png': [800, 500],
    'gallery-1.png': [600, 400],
    'gallery-2.png': [600, 400],
    'gallery-3.png': [600, 400],
    'gallery-4.png': [600, 400],
};

const kb = (bytes) => Math.round(bytes / 1024);

const files = (await readdir(ASSETS)).filter((f) => f.endsWith('.png') && !SKIP.test(f));

let before = 0;
let after = 0;

for (const file of files.sort()) {
    const source = join(ASSETS, file);
    const { name } = parse(file);
    const originalSize = (await stat(source)).size;
    before += originalSize;

    const full = join(ASSETS, `${name}.webp`);
    await sharp(source).webp({ quality: 80, effort: 6 }).toFile(full);
    const fullSize = (await stat(full)).size;
    after += fullSize;

    const widths = RESPONSIVE_WIDTHS[file] ?? [];
    const extra = [];
    for (const width of widths) {
        const meta = await sharp(source).metadata();
        if (meta.width <= width) continue;
        const target = join(ASSETS, `${name}-${width}w.webp`);
        await sharp(source).resize({ width }).webp({ quality: 80, effort: 6 }).toFile(target);
        extra.push(`${width}w=${kb((await stat(target)).size)}KB`);
    }

    const saved = Math.round((1 - fullSize / originalSize) * 100);
    console.log(
        `${file.padEnd(16)} ${String(kb(originalSize)).padStart(5)}KB -> ${String(kb(fullSize)).padStart(4)}KB webp (-${saved}%)` +
            (extra.length ? `  [${extra.join(' ')}]` : ''),
    );
}

console.log(
    `\nfull-size totals: ${kb(before)}KB -> ${kb(after)}KB (-${Math.round((1 - after / before) * 100)}%)`,
);
