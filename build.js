// Copies public/ to dist/ and fills in the live address, which link previews need in full.
const fs = require('fs');
const host = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || 'localhost:3000';
const site = (/^https?:/.test(host) ? host : (host.startsWith('localhost') ? 'http://' : 'https://') + host).replace(/\/+$/, '');
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('public', 'dist', { recursive: true });
fs.writeFileSync('dist/index.html', fs.readFileSync('public/index.html', 'utf8').replaceAll('__SITE__', site));
console.log('Built for ' + site);
