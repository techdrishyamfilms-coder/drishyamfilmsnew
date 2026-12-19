import fs from 'node:fs/promises';
import path from 'node:path';
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import tailwind from '@tailwindcss/vite';

const root = process.cwd();
const out = path.join(root, 'standalone-home');
await fs.mkdir(out, { recursive: true });
const assets = new Map();
await fs.writeFile(path.join(root, '.home-entry.jsx'), `import React from 'react'; import {renderToStaticMarkup} from 'react-dom/server';
import Header from './src/components/SiteHeader.jsx'; import Hero from './src/sections/HeroSection.jsx';
import Story from './src/sections/OurStoriesSection.jsx'; import Catalog from './src/sections/FilmCatalog.jsx';
import Contact from './src/sections/ContactSection.jsx'; import Journal from './src/sections/JournalSection.jsx';
import Footer from './src/components/SiteFooter.jsx';
export {films,slides,sliderVideos} from './src/data/homeData.js'; export {posts} from './src/data/blogData.js';
export const html=renderToStaticMarkup(<main className="home-page"><Header currentPath="/"/><Hero activeSlide={0}/><Story/><Catalog/><Contact contactStatus=""/><Journal/><Footer/></main>);`);
await build({ configFile: false, build: { ssr: '.home-entry.jsx', outDir: 'scripts', emptyOutDir: false, rollupOptions: { output: { entryFileNames: '.home-render.mjs' } } },
  plugins: [react(), { name: 'local-assets', enforce: 'pre', async load(source) {
    if (/\.(png|jpg|webp|svg|mp4|mov)$/.test(source)) {
      const category = /\.(mp4|mov)$/.test(source) ? 'videos' : 'images';
      const relative = `assets/${category}/${path.relative(path.join(root, 'src/assets'), source).replaceAll('\\', '/')}`;
      assets.set(source, relative);
      return { code: `export default ${JSON.stringify(relative)}` };
    }
  }}],
});
const { html, films, slides, sliderVideos, posts } = await import('./.home-render.mjs');
await fs.mkdir(path.join(out, 'assets/js'), { recursive: true });
await fs.writeFile(path.join(out, 'assets/js/data.js'), 'window.homeData=' + JSON.stringify({ films, slides, sliderVideos, posts }) + ';');
for (const [source, relative] of assets) {
  await fs.mkdir(path.dirname(path.join(out, relative)), { recursive: true });
  await fs.copyFile(source, path.join(out, relative));
}
await build({ configFile: false, base: './', plugins: [react(), tailwind()], build: {
  outDir: 'standalone-home/assets', emptyOutDir: false,
  rollupOptions: { input: 'src/styles/global.css', output: { assetFileNames: asset => asset.names?.some(n => n.endsWith('.css')) ? 'css/home.css' : 'images/[name][extname]' } },
}});
await fs.copyFile('src/styles/design-system.css', path.join(out, 'assets/css/design-system.css'));
await fs.writeFile(path.join(out, 'index.html'), `<!doctype html>
<html lang="en" data-theme="dark"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#101012"><title>Drishyam Films — Stories with Soul</title>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200..800&family=Playfair+Display:ital,wght@0,400..800;1,400..800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/home.css"><link rel="stylesheet" href="assets/css/design-system.css"></head>
<body>${html}<script src="assets/js/data.js" defer></script><script src="assets/js/home.js" defer></script></body></html>`);
await fs.unlink(path.join(root, 'scripts/.home-render.mjs'));
await fs.unlink(path.join(root, '.home-entry.jsx'));
console.log(`Exported plain HTML, compiled Tailwind CSS and ${assets.size} local assets to standalone-home`);
