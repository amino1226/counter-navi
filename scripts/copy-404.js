const fs = require('fs');
const path = require('path');

// GitHub Pages は存在しないパスへのアクセス時に 404.html を返す。
// SPA なので index.html と同じ内容を 404.html としても置いておき、
// クライアント側の Expo Router に実際のルーティングを任せる。
const distDir = path.join(__dirname, '..', 'dist');
const indexPath = path.join(distDir, 'index.html');
const notFoundPath = path.join(distDir, '404.html');

fs.copyFileSync(indexPath, notFoundPath);
console.log('Copied index.html -> 404.html');
