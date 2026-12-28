import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = fileURLToPath(new URL('..', import.meta.url));
const faviconSizes = [16, 32, 48];
const appIcons = [
  { file: 'apple-touch-icon', size: 180 },
  { file: 'icon-192', size: 192 },
  { file: 'icon-512', size: 512 },
];
const whole = { zoom: 1, left: 0, top: 0 };
const letterOnly = { zoom: 1.27, left: 0.19, top: 0.13 };

function icoFile(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, index) => {
    const entry = 6 + 16 * index;
    header.writeUInt8(size, entry);
    header.writeUInt8(size, entry + 1);
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(png.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

const symbol = `data:image/webp;base64,${(await readFile(`${root}src/assets/brand/app-symbol.webp`)).toString('base64')}`;
const browser = await chromium.launch();

try {
  const tab = await browser.newPage();
  const render = async (size, { zoom, left, top }) => {
    const width = size * zoom;
    await tab.setViewportSize({ width: size, height: size });
    await tab.setContent(
      `<body style="margin:0;overflow:hidden"><img src="${symbol}" style="position:absolute;width:${width}px;left:${-left * width}px;top:${-top * width}px" alt=""></body>`,
    );
    await tab.locator('img').evaluate((image) => image.decode());
    return tab.screenshot();
  };

  await mkdir(`${root}public/icons`, { recursive: true });
  for (const { file, size } of appIcons) {
    await writeFile(`${root}public/icons/${file}.png`, await render(size, whole));
    console.log(`public/icons/${file}.png`);
  }

  const images = [];
  for (const size of faviconSizes) images.push({ size, png: await render(size, letterOnly) });
  await writeFile(`${root}public/favicon.ico`, icoFile(images));
  console.log('public/favicon.ico');
} finally {
  await browser.close();
}
